"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import FormControl from "@mui/joy/FormControl";
import FormLabel from "@mui/joy/FormLabel";
import FormHelperText from "@mui/joy/FormHelperText";
import IconButton from "@mui/joy/IconButton";
import Input from "@mui/joy/Input";
import Modal from "@mui/joy/Modal";
import ModalClose from "@mui/joy/ModalClose";
import ModalDialog from "@mui/joy/ModalDialog";
import Stack from "@mui/joy/Stack";
import Switch from "@mui/joy/Switch";
import Typography from "@mui/joy/Typography";
import SettingsIcon from "@mui/icons-material/Settings";
import {
  ModeKey,
  MAX_DAILY_GOAL,
  MIN_DAILY_GOAL,
  useSettings,
} from "../providers/SettingsProvider";
import { focusTimerPrimaryButton } from "../lib/focus";

const FIELDS: {
  key: ModeKey;
  label: string;
  hint: string;
  color: "danger" | "success" | "primary";
  presets: number[];
}[] = [
  {
    key: "pomodoro",
    label: "집중 시간",
    hint: "기본 25분 · 50분처럼 길게도 설정할 수 있어요",
    color: "danger",
    presets: [25, 45, 50, 90],
  },
  {
    key: "short",
    label: "짧은 휴식",
    hint: "기본 5분",
    color: "success",
    presets: [5, 10, 15],
  },
  {
    key: "long",
    label: "긴 휴식",
    hint: "기본 10분",
    color: "primary",
    presets: [10, 15, 20, 30],
  },
];

const GOAL_PRESETS = [4, 6, 8];

export default function SettingsModal({
  trigger = "icon",
}: {
  trigger?: "icon" | "text";
}) {
  const { settings, setDuration, setDailyGoal, setAutoStartNext, resetSettings } =
    useSettings();
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState<Record<ModeKey, string>>({
    pomodoro: String(settings.durations.pomodoro),
    short: String(settings.durations.short),
    long: String(settings.durations.long),
  });
  const [goalDraft, setGoalDraft] = React.useState(String(settings.dailyGoal));

  const openModal = () => {
    setDraft({
      pomodoro: String(settings.durations.pomodoro),
      short: String(settings.durations.short),
      long: String(settings.durations.long),
    });
    setGoalDraft(String(settings.dailyGoal));
    setOpen(true);
  };

  // 모달을 저장하거나 닫은 뒤에는 포커스를 타이머 시작 버튼으로 옮긴다.
  // 트리거 버튼(시간 바꾸기 등)에 포커스가 남으면 Space가 설정창을 다시 열어 버린다.
  const closeModal = () => {
    setOpen(false);
    focusTimerPrimaryButton();
  };

  const save = () => {
    FIELDS.forEach(({ key }) => {
      const value = Number(draft[key]);
      if (Number.isFinite(value)) {
        setDuration(key, value);
      }
    });
    const goalValue = Number(goalDraft);
    if (Number.isFinite(goalValue)) {
      setDailyGoal(goalValue);
    }
    closeModal();
  };

  return (
    <React.Fragment>
      {trigger === "text" ? (
        <Button
          size="sm"
          variant="plain"
          color="neutral"
          aria-label="타이머 시간 설정 열기"
          onClick={openModal}
          startDecorator={<SettingsIcon fontSize="small" />}
          sx={{ minHeight: 32, px: 1 }}
        >
          시간 바꾸기
        </Button>
      ) : (
        <IconButton
          size="md"
          variant="soft"
          color="neutral"
          aria-label="설정 열기"
          onClick={openModal}
        >
          <SettingsIcon />
        </IconButton>
      )}

      <Modal open={open} onClose={closeModal}>
        <ModalDialog
          sx={{
            width: "100%",
            maxWidth: 400,
            maxHeight: "90dvh",
            overflowY: "auto",
          }}
        >
          <ModalClose />
          <Typography level="title-lg">설정</Typography>
          <Typography level="body-sm" sx={{ color: "text.secondary" }}>
            타이머 길이와 세션 목표를 바꾸면 바로 적용되고, 이 브라우저에
            저장돼요.
          </Typography>

          <Stack spacing={2} sx={{ mt: 1 }}>
            {FIELDS.map(({ key, label, hint, color, presets }) => (
              <FormControl key={key}>
                <FormLabel>{label}</FormLabel>
                <Stack
                  direction="row"
                  spacing={0.75}
                  flexWrap="wrap"
                  useFlexGap
                  sx={{ mb: 0.75 }}
                >
                  {presets.map((minute) => (
                    <Button
                      key={minute}
                      size="sm"
                      variant={
                        Number(draft[key]) === minute ? "solid" : "outlined"
                      }
                      color={Number(draft[key]) === minute ? color : "neutral"}
                      aria-label={`${label} ${minute}분으로 설정`}
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          [key]: String(minute),
                        }))
                      }
                      sx={{ minHeight: 34 }}
                    >
                      {minute}분
                    </Button>
                  ))}
                </Stack>
                <Input
                  type="number"
                  slotProps={{
                    input: { min: 1, max: 180, inputMode: "numeric" },
                  }}
                  value={draft[key]}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, [key]: event.target.value }))
                  }
                  endDecorator="분"
                  size="lg"
                />
                <FormHelperText>{hint}</FormHelperText>
              </FormControl>
            ))}

            <FormControl>
              <FormLabel>세션 목표 수 (하루)</FormLabel>
              <Stack
                direction="row"
                spacing={0.75}
                flexWrap="wrap"
                useFlexGap
                sx={{ mb: 0.75 }}
              >
                {GOAL_PRESETS.map((count) => (
                  <Button
                    key={count}
                    size="sm"
                    variant={
                      Number(goalDraft) === count ? "solid" : "outlined"
                    }
                    color={Number(goalDraft) === count ? "primary" : "neutral"}
                    aria-label={`세션 목표 ${count}개로 설정`}
                    onClick={() => setGoalDraft(String(count))}
                    sx={{ minHeight: 34 }}
                  >
                    {count}개
                  </Button>
                ))}
              </Stack>
              <Input
                type="number"
                slotProps={{
                  input: {
                    min: MIN_DAILY_GOAL,
                    max: MAX_DAILY_GOAL,
                    inputMode: "numeric",
                  },
                }}
                value={goalDraft}
                onChange={(event) => setGoalDraft(event.target.value)}
                endDecorator="개"
                size="lg"
                aria-label="하루 세션 목표 수"
              />
              <FormHelperText>
                기본 4개 · 1~20개 · 타이머 상단에 진행률을 표시해요
              </FormHelperText>
            </FormControl>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
                pt: 1.5,
                borderTop: "1px solid",
                borderColor: "divider",
              }}
            >
              <Box>
                <Typography level="body-md">
                  휴식 후 자동 시작
                </Typography>
                <Typography level="body-xs" sx={{ color: "text.tertiary" }}>
                  휴식이 끝나면 다음 뽀모도로를 바로 시작해요.
                </Typography>
              </Box>
              <Switch
                checked={settings.autoStartNext}
                onChange={(event) => setAutoStartNext(event.target.checked)}
                slotProps={{
                  input: {
                    "aria-label": "휴식 후 다음 뽀모도로 자동 시작",
                  },
                }}
              />
            </Box>
          </Stack>

          <Typography level="body-xs" sx={{ color: "text.tertiary" }}>
            알림음 종류와 볼륨은 아래 ‘종료 알림’ 카드에서 바꿀 수 있어요. 설정과
            기록은 이 브라우저에만 저장되고, 브라우저 데이터·캐시를 지우면
            할 일·설정·기록이 사라집니다.
          </Typography>

          <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
            <Button onClick={save} size="lg" sx={{ flex: 1, minHeight: 48 }}>
              저장
            </Button>
            <Button
              onClick={() => {
                resetSettings();
                closeModal();
              }}
              size="lg"
              variant="outlined"
              color="neutral"
              sx={{ minHeight: 48 }}
            >
              기본값
            </Button>
          </Stack>
        </ModalDialog>
      </Modal>
    </React.Fragment>
  );
}
