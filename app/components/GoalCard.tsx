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
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import UndoIcon from "@mui/icons-material/Undo";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";

const STORAGE_KEY = "pomodoro.goals.v2";
const LEGACY_KEY = "pomodoro.goal.v1";
const MAX_LENGTH = 80;
const MAX_ITEMS = 8;

type GoalItem = {
  id: string;
  text: string;
  done: boolean;
};

type GoalsState = {
  date: string;
  activeId: string | null;
  items: GoalItem[];
};

function todayKey(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function emptyState(): GoalsState {
  return { date: todayKey(), activeId: null, items: [] };
}

function pickActiveId(items: GoalItem[], preferred: string | null): string | null {
  if (preferred && items.some((item) => item.id === preferred && !item.done)) {
    return preferred;
  }
  return items.find((item) => !item.done)?.id ?? items[0]?.id ?? null;
}

export default function GoalCard() {
  const [state, setState] = React.useState<GoalsState>(emptyState);
  const [ready, setReady] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editDraft, setEditDraft] = React.useState("");

  // 오늘 목표만 유효하다. 브라우저에 저장된 값이 다른 날짜면 새로 적게 한다.
  // v1.6의 한 줄 목표(pomodoro.goal.v1)는 첫 번째 목표로 옮긴다.
  React.useEffect(() => {
    const today = todayKey();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<GoalsState>;
        if (parsed.date === today && Array.isArray(parsed.items)) {
          const items: GoalItem[] = parsed.items
            .filter(
              (item): item is GoalItem =>
                Boolean(item) &&
                typeof item.text === "string" &&
                item.text.trim().length > 0,
            )
            .slice(0, MAX_ITEMS)
            .map((item) => ({
              id: typeof item.id === "string" ? item.id : makeId(),
              text: item.text.trim().slice(0, MAX_LENGTH),
              done: Boolean(item.done),
            }));
          const preferred =
            typeof parsed.activeId === "string" ? parsed.activeId : null;
          setState({
            date: today,
            items,
            activeId: pickActiveId(items, preferred),
          });
        }
      } else {
        const legacyRaw = window.localStorage.getItem(LEGACY_KEY);
        if (legacyRaw) {
          const legacy = JSON.parse(legacyRaw) as {
            date?: string;
            text?: string;
            done?: boolean;
          };
          if (
            legacy.date === today &&
            typeof legacy.text === "string" &&
            legacy.text.trim().length > 0
          ) {
            const item: GoalItem = {
              id: makeId(),
              text: legacy.text.trim().slice(0, MAX_LENGTH),
              done: Boolean(legacy.done),
            };
            setState({ date: today, items: [item], activeId: item.id });
          }
        }
      }
    } catch {
      // 저장된 목표가 깨졌으면 빈 목록으로 시작한다.
    }
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 저장할 수 없는 브라우저에서는 저장만 건너뛴다.
    }
  }, [state, ready]);

  const items = state.items;
  const doneCount = items.filter((item) => item.done).length;
  const activeId =
    state.activeId && items.some((item) => item.id === state.activeId && !item.done)
      ? state.activeId
      : items.find((item) => !item.done)?.id ?? null;

  const addGoal = () => {
    const text = draft.trim().slice(0, MAX_LENGTH);
    if (!text || items.length >= MAX_ITEMS) return;
    const item: GoalItem = { id: makeId(), text, done: false };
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
    const text = editDraft.trim().slice(0, MAX_LENGTH);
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
        }}
      >
        <Typography level="title-md">오늘의 목표</Typography>
        {items.length > 0 ? (
          <Typography level="body-sm" sx={{ color: "text.tertiary" }}>
            완료 {doneCount} / {items.length}
          </Typography>
        ) : null}
      </Box>

      {items.length > 0 ? (
        <Stack spacing={1} sx={{ mt: 1.25 }}>
          {items.map((item) => {
            const isActive = !item.done && item.id === activeId;
            return (
              <Box
                key={item.id}
                sx={{
                  border: "1px solid",
                  borderColor: isActive ? "success.500" : "divider",
                  borderRadius: "14px",
                  p: 1.25,
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  alignItems: { xs: "stretch", sm: "center" },
                  gap: 1,
                  bgcolor: isActive ? "success.50" : "transparent",
                }}
              >
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  {isActive ? (
                    <Chip
                      size="sm"
                      variant="soft"
                      color="success"
                      sx={{ mb: 0.5, fontWeight: 600 }}
                    >
                      이번 세션 목표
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
                <Stack
                  direction="row"
                  spacing={0.75}
                  alignItems="center"
                  sx={{ flexShrink: 0, flexWrap: "wrap" }}
                >
                  {!item.done && !isActive ? (
                    <Tooltip title="이번 세션 목표로 지정" placement="top">
                      <IconButton
                        size="sm"
                        variant="soft"
                        color="success"
                        aria-label={`${item.text} 이번 세션 목표로 지정`}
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
                        ? `${item.text} 목표 완료 취소`
                        : `${item.text} 목표 완료 체크`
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
                  <Tooltip title="목표 수정" placement="top">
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
                  <Tooltip title="목표 삭제" placement="top">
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
              slotProps={{ input: { maxLength: MAX_LENGTH } }}
              onChange={(event) => setEditDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") saveEdit();
                if (event.key === "Escape") cancelEdit();
              }}
              aria-label="목표 수정 입력"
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
      ) : items.length < MAX_ITEMS ? (
        <Box sx={{ mt: items.length > 0 ? 1.25 : 1 }}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Input
              value={draft}
              placeholder={
                items.length === 0
                  ? "예: 빅데이터 7장 요약 끝내기"
                  : "다음 목표를 추가해 보세요"
              }
              size="lg"
              slotProps={{ input: { maxLength: MAX_LENGTH } }}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") addGoal();
              }}
              aria-label="새 목표 입력"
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
              {items.length === 0 ? "저장" : "목표 추가"}
            </Button>
          </Stack>
          <Typography level="body-xs" sx={{ mt: 0.75, color: "text.tertiary" }}>
            한 줄에 하나씩 최대 {MAX_ITEMS}개 · {draft.trim().length}/{MAX_LENGTH}자
          </Typography>
        </Box>
      ) : (
        <Typography level="body-xs" sx={{ mt: 1, color: "text.tertiary" }}>
          목표는 최대 {MAX_ITEMS}개까지 둘 수 있어요. 새로 적으려면 하나를
          삭제해 주세요.
        </Typography>
      )}
    </Card>
  );
}
