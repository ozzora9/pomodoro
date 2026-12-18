"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import Checkbox from "@mui/joy/Checkbox";
import Chip from "@mui/joy/Chip";
import IconButton from "@mui/joy/IconButton";
import Input from "@mui/joy/Input";
import Stack from "@mui/joy/Stack";
import Tooltip from "@mui/joy/Tooltip";
import Typography from "@mui/joy/Typography";
import AddIcon from "@mui/icons-material/Add";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import UndoIcon from "@mui/icons-material/Undo";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import {
  GOALS_PREFS_KEY,
  GOALS_STORAGE_KEY,
  MAX_GOAL_ITEMS,
  MAX_GOAL_LENGTH,
  GoalItem,
  GoalsState,
  loadGoalsForToday,
  makeGoalId,
  todayKey,
} from "../lib/goals";
import { GOALS_EVENT, RESTORE_EVENT } from "../lib/events";

export default function GoalCard() {
  const [state, setState] = React.useState<GoalsState>(() => ({
    date: todayKey(),
    activeId: null,
    items: [],
  }));
  const [ready, setReady] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editDraft, setEditDraft] = React.useState("");
  const [hideDone, setHideDone] = React.useState(false);
  const [draggingId, setDraggingId] = React.useState<string | null>(null);
  const [dragOverId, setDragOverId] = React.useState<string | null>(null);

  // 오늘 할 일만 유효하다. 브라우저에 저장된 값이 다른 날짜면 새로 적게 한다.
  // v1.6의 한 줄 목표(pomodoro.goal.v1)는 첫 번째 할 일로 옮긴다.
  React.useEffect(() => {
    setState(loadGoalsForToday());
    try {
      const raw = window.localStorage.getItem(GOALS_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { hideDone?: unknown };
        if (typeof parsed.hideDone === "boolean") {
          setHideDone(parsed.hideDone);
        }
      }
    } catch {
      // 저장된 표시 설정이 깨졌으면 기본값(펼침)으로 시작한다.
    }
    setReady(true);

    // JSON 가져오기로 할 일 목록이 바뀌면 다시 읽어 화면에 반영한다.
    const onRestore = () => {
      setState(loadGoalsForToday());
      setEditingId(null);
      setEditDraft("");
    };
    window.addEventListener(RESTORE_EVENT, onRestore);
    return () => window.removeEventListener(RESTORE_EVENT, onRestore);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 저장할 수 없는 브라우저에서는 저장만 건너뛴다.
    }
    window.dispatchEvent(new Event(GOALS_EVENT));
  }, [state, ready]);

  const items = state.items;
  const doneCount = items.filter((item) => item.done).length;
  const activeId =
    state.activeId && items.some((item) => item.id === state.activeId && !item.done)
      ? state.activeId
      : items.find((item) => !item.done)?.id ?? null;

  const visibleItems = hideDone ? items.filter((item) => !item.done) : items;

  const toggleHideDone = (checked: boolean) => {
    setHideDone(checked);
    try {
      window.localStorage.setItem(
        GOALS_PREFS_KEY,
        JSON.stringify({ hideDone: checked }),
      );
    } catch {
      // 저장할 수 없는 브라우저에서는 이번 화면에서만 적용된다.
    }
  };

  const addGoal = () => {
    const text = draft.trim().slice(0, MAX_GOAL_LENGTH);
    if (!text || items.length >= MAX_GOAL_ITEMS) return;
    const item: GoalItem = { id: makeGoalId(), text, done: false };
    setState((prev) => {
      const currentActive = prev.items.find(
        (goal) => goal.id === prev.activeId && !goal.done,
      );
      return {
        date: todayKey(),
        items: [...prev.items, item],
        activeId: currentActive ? prev.activeId : item.id,
      };
    });
    setDraft("");
  };

  const toggleDone = (id: string) => {
    setState((prev) => {
      const nextItems = prev.items.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      );
      const changed = nextItems.find((item) => item.id === id);
      const nextActive =
        changed?.done && prev.activeId === id
          ? nextItems.find((item) => !item.done)?.id ?? prev.activeId
          : prev.activeId;
      return { ...prev, items: nextItems, activeId: nextActive };
    });
  };

  const removeGoal = (id: string) => {
    setState((prev) => {
      const nextItems = prev.items.filter((item) => item.id !== id);
      const nextActive =
        prev.activeId === id
          ? nextItems.find((item) => !item.done)?.id ?? nextItems[0]?.id ?? null
          : prev.activeId;
      return { ...prev, items: nextItems, activeId: nextActive };
    });
    if (editingId === id) {
      setEditingId(null);
      setEditDraft("");
    }
  };

  const setActiveGoal = (id: string) => {
    setState((prev) => ({ ...prev, activeId: id }));
  };

  // 끌어 놓은 할 일을 대상 할 일 자리로 옮긴다.
  const reorderByDrop = (fromId: string, toId: string) => {
    if (fromId === toId) return;
    setState((prev) => {
      const fromIndex = prev.items.findIndex((item) => item.id === fromId);
      const toIndex = prev.items.findIndex((item) => item.id === toId);
      if (fromIndex < 0 || toIndex < 0) return prev;
      const nextItems = [...prev.items];
      const [moved] = nextItems.splice(fromIndex, 1);
      const targetIndex = nextItems.findIndex((item) => item.id === toId);
      const insertAt = fromIndex < toIndex ? targetIndex + 1 : targetIndex;
      nextItems.splice(insertAt, 0, moved);
      return { ...prev, items: nextItems };
    });
  };

  // 키보드·모바일용 위/아래 이동. 지금 보이는 목록 기준으로 이웃과 자리를 바꾼다.
  const moveByDirection = (id: string, direction: -1 | 1) => {
    setState((prev) => {
      const visible = prev.items.filter((item) => !(hideDone && item.done));
      const index = visible.findIndex((item) => item.id === id);
      if (index < 0) return prev;
      const neighbor = visible[index + direction];
      if (!neighbor) return prev;
      const fromIndex = prev.items.findIndex((item) => item.id === id);
      const neighborIndex = prev.items.findIndex((item) => item.id === neighbor.id);
      if (fromIndex < 0 || neighborIndex < 0) return prev;
      const nextItems = [...prev.items];
      [nextItems[fromIndex], nextItems[neighborIndex]] = [
        nextItems[neighborIndex],
        nextItems[fromIndex],
      ];
      return { ...prev, items: nextItems };
    });
  };

  const startEdit = (item: GoalItem) => {
    setEditingId(item.id);
    setEditDraft(item.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditDraft("");
  };

  const saveEdit = () => {
    if (!editingId) return;
    const text = editDraft.trim().slice(0, MAX_GOAL_LENGTH);
    if (!text) return;
    setState((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === editingId ? { ...item, text } : item,
      ),
    }));
    cancelEdit();
  };

  const editingItem = editingId
    ? items.find((item) => item.id === editingId) ?? null
    : null;

  return (
    <Card
      variant="outlined"
      sx={{
        width: "100%",
        maxWidth: 560,
        mx: "auto",
        p: { xs: 2, sm: 2.5 },
        borderRadius: { xs: "16px", sm: "20px" },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        <Typography level="title-md">오늘 할 일</Typography>
        {items.length > 0 ? (
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography level="body-sm" sx={{ color: "text.tertiary" }}>
              완료 {doneCount} / {items.length}
            </Typography>
            <Checkbox
              size="sm"
              checked={hideDone}
              onChange={(event) => toggleHideDone(event.target.checked)}
              label="완료 숨기기"
              slotProps={{ input: { "aria-label": "완료한 할 일 숨기기" } }}
              sx={{ p: 0.25 }}
            />
          </Stack>
        ) : null}
      </Box>

      {hideDone && doneCount > 0 ? (
        <Typography level="body-xs" sx={{ color: "text.tertiary", mt: 0.5 }}>
          완료한 할 일 {doneCount}개를 숨겼어요. ‘완료 숨기기’를 끄면 다시 볼 수
          있어요.
        </Typography>
      ) : null}

      {visibleItems.length > 0 ? (
        <Stack spacing={1} sx={{ mt: 1.25 }}>
          {visibleItems.map((item) => {
            const isActive = !item.done && item.id === activeId;
            const visibleIndex = visibleItems.findIndex(
              (visible) => visible.id === item.id,
            );
            const isDragging = draggingId === item.id;
            const isDragOver = dragOverId === item.id && draggingId !== item.id;
            return (
              <Box
                key={item.id}
                onDragOver={(event) => {
                  if (!draggingId || draggingId === item.id) return;
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                  setDragOverId((prev) => (prev === item.id ? prev : item.id));
                }}
                onDragLeave={() => {
                  setDragOverId((prev) => (prev === item.id ? null : prev));
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const sourceId =
                    draggingId || event.dataTransfer.getData("text/plain");
                  if (sourceId && sourceId !== item.id) {
                    reorderByDrop(sourceId, item.id);
                  }
                  setDraggingId(null);
                  setDragOverId(null);
                }}
                sx={{
                  border: isDragOver ? "2px dashed" : "1px solid",
                  borderColor: isDragOver
                    ? "primary.500"
                    : isActive
                      ? "success.500"
                      : "divider",
                  borderRadius: "14px",
                  p: 1.25,
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "stretch", sm: "center" },
                  gap: 1,
                  opacity: isDragging ? 0.5 : 1,
                  transition:
                    "border-color 150ms ease, opacity 150ms ease, padding 150ms ease",
                }}
              >
                <Stack
                  direction="row"
                  spacing={0.5}
                  alignItems="flex-start"
                  sx={{ flex: 1, minWidth: 0 }}
                >
                  <Box
                    component="span"
                    draggable
                    aria-hidden
                    title="끌어서 순서 바꾸기"
                    onDragStart={(event) => {
                      setDraggingId(item.id);
                      event.dataTransfer.effectAllowed = "move";
                      try {
                        event.dataTransfer.setData("text/plain", item.id);
                      } catch {
                        // 일부 브라우저는 드래그 시작 시 dataTransfer 쓰기를 막을 수 있다.
                      }
                    }}
                    onDragEnd={() => {
                      setDraggingId(null);
                      setDragOverId(null);
                    }}
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      width: 40,
                      minWidth: 40,
                      minHeight: 40,
                      color: "text.tertiary",
                      cursor: "grab",
                      borderRadius: "10px",
                      "&:hover": { color: "text.secondary" },
                      "&:active": { cursor: "grabbing" },
                    }}
                  >
                    <DragIndicatorIcon sx={{ fontSize: 26 }} />
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    {isActive ? (
                      <Chip
                        size="sm"
                        variant="soft"
                        color="success"
                        sx={{ mb: 0.5, fontWeight: 600 }}
                      >
                        이번 세션 할 일
                      </Chip>
                    ) : null}
                    <Checkbox
                      checked={item.done}
                      onChange={() => toggleDone(item.id)}
                      label={
                        <Typography
                          level="body-lg"
                          sx={{
                            textDecoration: item.done ? "line-through" : "none",
                            color: item.done ? "text.tertiary" : "text.primary",
                            overflowWrap: "anywhere",
                          }}
                        >
                          {item.text}
                        </Typography>
                      }
                      sx={{ alignItems: "flex-start", p: 0.25, mr: 0 }}
                    />
                  </Box>
                </Stack>
                <Stack
                  direction="row"
                  spacing={0.75}
                  alignItems="center"
                  sx={{ flexShrink: 0, flexWrap: "wrap" }}
                >
                  {!item.done && !isActive ? (
                    <Tooltip title="이번 세션 할 일로 지정" placement="top">
                      <IconButton
                        size="sm"
                        variant="soft"
                        color="success"
                        aria-label={`${item.text} 이번 세션 할 일로 지정`}
                        onClick={() => setActiveGoal(item.id)}
                      >
                        <PlayCircleOutlineIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  ) : null}
                  <Button
                    onClick={() => toggleDone(item.id)}
                    size="md"
                    variant={item.done ? "outlined" : "solid"}
                    color={item.done ? "neutral" : "success"}
                    aria-label={
                      item.done
                        ? `${item.text} 할 일 완료 취소`
                        : `${item.text} 할 일 완료 체크`
                    }
                    startDecorator={
                      item.done ? (
                        <UndoIcon fontSize="small" />
                      ) : (
                        <CheckCircleOutlineIcon fontSize="small" />
                      )
                    }
                    sx={{
                      minHeight: 46,
                      px: 2,
                      fontSize: "0.98rem",
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      flex: { xs: 1, sm: "none" },
                    }}
                  >
                    {item.done ? "완료 취소" : "완료 체크"}
                  </Button>
                  <IconButton
                    size="sm"
                    variant="plain"
                    color="neutral"
                    disabled={visibleIndex <= 0}
                    aria-label={`${item.text} 위로 이동`}
                    title="위로 이동"
                    onClick={() => moveByDirection(item.id, -1)}
                  >
                    <ArrowUpwardIcon fontSize="small" />
                  </IconButton>
                  <IconButton
                    size="sm"
                    variant="plain"
                    color="neutral"
                    disabled={visibleIndex === visibleItems.length - 1}
                    aria-label={`${item.text} 아래로 이동`}
                    title="아래로 이동"
                    onClick={() => moveByDirection(item.id, 1)}
                  >
                    <ArrowDownwardIcon fontSize="small" />
                  </IconButton>
                  <Tooltip title="할 일 수정" placement="top">
                    <IconButton
                      size="sm"
                      variant="plain"
                      color="neutral"
                      aria-label={`${item.text} 수정`}
                      onClick={() => startEdit(item)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="할 일 삭제" placement="top">
                    <IconButton
                      size="sm"
                      variant="plain"
                      color="neutral"
                      aria-label={`${item.text} 삭제`}
                      onClick={() => removeGoal(item.id)}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Box>
            );
          })}
        </Stack>
      ) : null}

      {editingItem ? (
        <Box sx={{ mt: 1.25 }}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Input
              value={editDraft}
              size="md"
              slotProps={{ input: { maxLength: MAX_GOAL_LENGTH } }}
              onChange={(event) => setEditDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") saveEdit();
                if (event.key === "Escape") cancelEdit();
              }}
              aria-label="할 일 수정 입력"
              sx={{ flex: 1 }}
            />
            <Button
              onClick={saveEdit}
              disabled={editDraft.trim().length === 0}
              sx={{ minHeight: 40 }}
            >
              수정 저장
            </Button>
            <Button
              onClick={cancelEdit}
              variant="outlined"
              color="neutral"
              sx={{ minHeight: 40 }}
            >
              취소
            </Button>
          </Stack>
        </Box>
      ) : items.length < MAX_GOAL_ITEMS ? (
        <Box sx={{ mt: items.length > 0 ? 1.25 : 1 }}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Input
              value={draft}
              placeholder={
                items.length === 0
                  ? "예: 빅데이터 7장 요약 끝내기"
                  : "다음 할 일을 추가해 보세요"
              }
              size="lg"
              slotProps={{ input: { maxLength: MAX_GOAL_LENGTH } }}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") addGoal();
              }}
              aria-label="새 할 일 입력"
              sx={{ flex: 1 }}
            />
            <Button
              onClick={addGoal}
              size="lg"
              variant={items.length === 0 ? "solid" : "soft"}
              color={items.length === 0 ? "primary" : "neutral"}
              disabled={draft.trim().length === 0}
              startDecorator={items.length === 0 ? undefined : <AddIcon />}
              sx={{ minHeight: 48, minWidth: { sm: 110 } }}
            >
              {items.length === 0 ? "저장" : "할 일 추가"}
            </Button>
          </Stack>
          <Typography level="body-xs" sx={{ mt: 0.75, color: "text.tertiary" }}>
            한 줄에 하나씩 최대 {MAX_GOAL_ITEMS}개 · {draft.trim().length}/
            {MAX_GOAL_LENGTH}자 · 끌어서 순서를 바꿀 수 있어요
          </Typography>
        </Box>
      ) : (
        <Box sx={{ mt: 1.25 }}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Input
              value=""
              placeholder={`최대 ${MAX_GOAL_ITEMS}개까지 등록할 수 있어요`}
              size="lg"
              disabled
              aria-label={`새 할 일 입력 (최대 ${MAX_GOAL_ITEMS}개 도달로 비활성화)`}
              sx={{ flex: 1 }}
            />
            <Button
              size="lg"
              variant="soft"
              color="neutral"
              disabled
              startDecorator={<AddIcon />}
              sx={{ minHeight: 48, minWidth: { sm: 110 } }}
            >
              할 일 추가
            </Button>
          </Stack>
          <Typography
            level="body-xs"
            role="status"
            sx={{ mt: 0.75, color: "text.tertiary" }}
          >
            최대 {MAX_GOAL_ITEMS}개까지 등록할 수 있어요. 완료한 할 일을 지우거나
            숨겨 목록을 정리해 보세요.
          </Typography>
        </Box>
      )}
    </Card>
  );
}
