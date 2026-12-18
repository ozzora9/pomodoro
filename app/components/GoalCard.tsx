"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import Checkbox from "@mui/joy/Checkbox";
import IconButton from "@mui/joy/IconButton";
import Input from "@mui/joy/Input";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import UndoIcon from "@mui/icons-material/Undo";

const STORAGE_KEY = "pomodoro.goal.v1";
const MAX_LENGTH = 80;

type Goal = {
  date: string;
  text: string;
  done: boolean;
};

function todayKey(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function emptyGoal(): Goal {
  return { date: todayKey(), text: "", done: false };
}

export default function GoalCard() {
  const [goal, setGoal] = React.useState<Goal>(emptyGoal);
  const [draft, setDraft] = React.useState("");
  const [editing, setEditing] = React.useState(true);
  const [ready, setReady] = React.useState(false);

  // 오늘 목표만 유효하다. 브라우저에 저장된 값이 다른 날짜면 새로 적게 한다.
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Goal>;
        if (parsed.date === todayKey() && typeof parsed.text === "string") {
          const restored: Goal = {
            date: parsed.date,
            text: parsed.text.slice(0, MAX_LENGTH),
            done: Boolean(parsed.done),
          };
          setGoal(restored);
          setDraft(restored.text);
          setEditing(restored.text.length === 0);
        }
      }
    } catch {
      // 저장된 목표가 깨졌으면 빈 목표로 시작한다.
    }
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(goal));
    } catch {
      // 저장할 수 없는 브라우저에서는 저장만 건너뛴다.
    }
  }, [goal, ready]);

  const save = () => {
    const text = draft.trim().slice(0, MAX_LENGTH);
    if (!text) return;
    setGoal({ date: todayKey(), text, done: false });
    setEditing(false);
  };

  const clear = () => {
    setGoal(emptyGoal());
    setDraft("");
    setEditing(true);
  };

  const toggleDone = () => {
    setGoal((prev) => ({ ...prev, done: !prev.done }));
  };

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
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
        <Typography level="title-md">오늘의 목표</Typography>
        {!editing && goal.text ? (
          <Stack direction="row" spacing={0.5}>
            <IconButton
              size="sm"
              variant="plain"
              color="neutral"
              aria-label="목표 바꾸기"
              onClick={() => {
                setDraft(goal.text);
                setEditing(true);
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton
              size="sm"
              variant="plain"
              color="neutral"
              aria-label="목표 지우기"
              onClick={clear}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Stack>
        ) : null}
      </Box>

      {editing ? (
        <Box sx={{ mt: 1 }}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Input
              value={draft}
              placeholder="예: 빅데이터 7장 요약 끝내기"
              size="lg"
              slotProps={{ input: { maxLength: MAX_LENGTH } }}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") save();
              }}
              sx={{ flex: 1 }}
            />
            <Button
              onClick={save}
              size="lg"
              disabled={draft.trim().length === 0}
              sx={{ minHeight: 48, minWidth: { sm: 96 } }}
            >
              저장
            </Button>
          </Stack>
          <Typography level="body-xs" sx={{ mt: 0.75, color: "text.tertiary" }}>
            한 줄이면 충분해요. {draft.trim().length}/{MAX_LENGTH}자
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            mt: 0.5,
            display: "flex",
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            flexDirection: { xs: "column", sm: "row" },
            gap: 1,
          }}
        >
          <Checkbox
            checked={goal.done}
            onChange={(event) =>
              setGoal((prev) => ({ ...prev, done: event.target.checked }))
            }
            label={
              <Typography
                level="body-lg"
                sx={{
                  textDecoration: goal.done ? "line-through" : "none",
                  color: goal.done ? "text.tertiary" : "text.primary",
                }}
              >
                {goal.text}
              </Typography>
            }
            sx={{ alignItems: "flex-start", p: 0.5, flex: 1 }}
          />
          <Button
            onClick={toggleDone}
            size="md"
            variant={goal.done ? "outlined" : "solid"}
            color={goal.done ? "neutral" : "success"}
            aria-label={goal.done ? "목표 완료 취소" : "목표 완료 체크"}
            startDecorator={
              goal.done ? (
                <UndoIcon fontSize="small" />
              ) : (
                <CheckCircleOutlineIcon fontSize="small" />
              )
            }
            sx={{
              minHeight: 44,
              whiteSpace: "nowrap",
              alignSelf: { xs: "stretch", sm: "center" },
              flexShrink: 0,
            }}
          >
            {goal.done ? "완료 취소" : "완료 체크"}
          </Button>
        </Box>
      )}
    </Card>
  );
}
