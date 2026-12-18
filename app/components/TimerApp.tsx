"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import Button from "@mui/joy/Button";
import Chip from "@mui/joy/Chip";
import LinearProgress from "@mui/joy/LinearProgress";
import Sheet from "@mui/joy/Sheet";
import Stack from "@mui/joy/Stack";
import Tooltip from "@mui/joy/Tooltip";
import Typography from "@mui/joy/Typography";
import ToggleButtonGroup from "@mui/joy/ToggleButtonGroup";
import CenterFocusStrongIcon from "@mui/icons-material/CenterFocusStrong";
import { useColorScheme } from "@mui/joy/styles";
import { useTimer } from "react-timer-hook";
import { ModeKey, useSettings } from "../providers/SettingsProvider";
import { useStats } from "../providers/StatsProvider";
import {
  playAlarmTone,
  requestNotificationPermissionOnFirstStart,
  showTimerNotification,
  unlockAudio,
} from "../lib/alarm";
import { GOALS_EVENT, RESTORE_EVENT } from "../lib/events";
import { TIMER_PRIMARY_BUTTON_ID } from "../lib/focus";
import { useFocusMode } from "../lib/focus-mode";
import { loadGoalsForToday, pickFocusTask } from "../lib/goals";
import SettingsModal from "./SettingsModal";

const CYCLE_LENGTH = 4;

const MODE_META: Record<
  ModeKey,
  { label: string; caption: string; color: "danger" | "success" | "primary" }
> = {
  pomodoro: { label: "뽀모도로", caption: "집중", color: "danger" },
  short: { label: "짧은 휴식", caption: "휴식", color: "success" },
  long: { label: "긴 휴식", caption: "휴식", color: "primary" },
};

const MODE_ORDER: ModeKey[] = ["pomodoro", "short", "long"];

// 세션 목표 달성 축하 컨페티 조각(위치·지연·색을 고정 배열로 둬 렌더마다 흔들리지 않게 한다).
const CONFETTI_COLORS = [
  "#e5484d",
  "#4c8bf5",
  "#30a46c",
  "#f5a524",
  "#8e4ec6",
  "#e93d82",
];
const CONFETTI_PIECES = Array.from({ length: 16 }, (_, index) => ({
  left: 6 + ((index * 37) % 88),
  delay: (index % 6) * 110,
  duration: 1900 + ((index * 53) % 700),
  drift: ((index % 5) - 2) * 10,
  size: index % 3 === 0 ? 9 : 7,
  round: index % 4 === 0,
  color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
}));

function pad(n: number): string {
  return String(Math.max(0, n)).padStart(2, "0");
}

function makeExpiry(minutes: number): Date {
  const time = new Date();
  time.setSeconds(time.getSeconds() + minutes * 60);
  return time;
}

export default function TimerApp() {
  const { settings, ready } = useSettings();
  const { completedToday, increment } = useStats();
  const { mode: colorMode } = useColorScheme();
  const isDark = colorMode === "dark";
  const { focusMode, setFocusMode } = useFocusMode();
  const [mode, setMode] = React.useState<ModeKey>("pomodoro");

  // 집중 모드에서는 타이머 카드 안에 미완료 세션 할 일을 한 줄만 보여 준다.
  // 지정한 할 일이 이미 완료됐으면 다음 미완료 항목을, 모두 완료됐으면 숨긴다.
  const [sessionTask, setSessionTask] = React.useState<{
    text: string;
  } | null>(null);

  React.useEffect(() => {
    const sync = () => {
      const state = loadGoalsForToday();
      const next = pickFocusTask(state);
      setSessionTask(next ? { text: next.text } : null);
    };
    sync();
    window.addEventListener(RESTORE_EVENT, sync);
    window.addEventListener(GOALS_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(RESTORE_EVENT, sync);
      window.removeEventListener(GOALS_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, [focusMode]);
  const [hasStarted, setHasStarted] = React.useState(false);
  const [expiryTimestamp, setExpiryTimestamp] = React.useState<Date>(() =>
    makeExpiry(25),
  );

  const minutes = settings.durations[mode];
  const plannedSeconds = minutes * 60;

  const onExpireRef = React.useRef<() => void>(() => {});
  const timer = useTimer({
    expiryTimestamp,
    autoStart: false,
    interval: 200,
    onExpire: () => onExpireRef.current(),
  });

  const { totalSeconds: remaining, isRunning, pause, resume, restart } = timer;
  const remainingSafe = Math.max(0, remaining);

  const hasStartedRef = React.useRef(false);
  const isRunningRef = React.useRef(false);
  const readyAppliedRef = React.useRef(false);
  hasStartedRef.current = hasStarted;
  isRunningRef.current = isRunning;

  // 하루 세션 목표를 채운 순간에만 잠깐 축하 배지·컨페티를 보여 준다.
  const [celebrate, setCelebrate] = React.useState(false);
  const [celebrateAnimate, setCelebrateAnimate] = React.useState(false);
  const celebrateTimerRef = React.useRef<number | null>(null);

  React.useEffect(
    () => () => {
      if (celebrateTimerRef.current !== null) {
        window.clearTimeout(celebrateTimerRef.current);
      }
    },
    [],
  );

  const triggerCelebration = () => {
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCelebrate(true);
    setCelebrateAnimate(!reduced);
    if (celebrateTimerRef.current !== null) {
      window.clearTimeout(celebrateTimerRef.current);
    }
    celebrateTimerRef.current = window.setTimeout(() => {
      setCelebrate(false);
      setCelebrateAnimate(false);
      celebrateTimerRef.current = null;
    }, 4200);
  };

  const resetTo = React.useCallback(
    (nextMode: ModeKey, autoStart = false) => {
      const next = makeExpiry(settings.durations[nextMode]);
      setExpiryTimestamp(next);
      restart(next, autoStart);
      setHasStarted(autoStart);
    },
    [restart, settings.durations],
  );

  // 저장된 설정을 읽은 뒤, 그리고 타이머 길이가 바뀔 때 현재 모드 길이로 맞춘다.
  React.useEffect(() => {
    if (!ready) return;
    if (!readyAppliedRef.current) {
      readyAppliedRef.current = true;
      // 설정을 읽기 전에 이미 시작한 타이머는 설정 로딩으로 리셋하지 않는다.
      if (hasStartedRef.current) return;
    }
    // 실행 중인 타이머는 설정 변경으로 중간에 리셋하지 않는다.
    if (isRunningRef.current) return;
    resetTo(mode, false);
    // mode는 사용자가 바꿀 때 selectMode에서 직접 처리한다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, minutes]);

  // 브라우저 탭 제목에 남은 시간·상태를 표시해 다른 탭에 있어도 확인할 수 있게 한다.
  React.useEffect(() => {
    const base = "뽀모도로 타이머";
    if (hasStarted && remainingSafe > 0) {
      const time = `${pad(Math.floor(remainingSafe / 60))}:${pad(remainingSafe % 60)}`;
      const state = isRunning
        ? mode === "pomodoro"
          ? "집중 중"
          : "휴식 중"
        : "일시정지";
      document.title = `${time} ${state} · ${base}`;
    } else {
      document.title = base;
    }
    return () => {
      document.title = base;
    };
  }, [hasStarted, isRunning, remainingSafe, mode]);

  onExpireRef.current = () => {
    setHasStarted(false);

    // 뽀모도로(집중) 세션을 끝냈을 때만 오늘 기록을 올린다.
    if (mode === "pomodoro") {
      if (completedToday < dailyGoal && completedToday + 1 >= dailyGoal) {
        triggerCelebration();
      }
      increment();
    }

    if (settings.soundOn) {
      void playAlarmTone(settings.volume, settings.soundPreset);
    }

    if (settings.notifyOn) {
      const isFocus = mode === "pomodoro";
      showTimerNotification(
        isFocus ? "집중 시간이 끝났어요" : "휴식 시간이 끝났어요",
        isFocus
          ? `${minutes}분 집중을 마쳤어요. 잠깐 쉬어가세요.`
          : `${minutes}분 휴식이 끝났어요. 다시 시작해 볼까요?`,
      );
    }

    // 휴식이 끝난 뒤 다음 뽀모도로를 자동으로 시작하는 설정(기본 꺼짐).
    // onExpire 직후 react-timer-hook이 isRunning을 false로 되돌리므로,
    // 다음 틱에서 모드 전환과 자동 시작을 함께 적용한다.
    if (mode !== "pomodoro" && settings.autoStartNext) {
      window.setTimeout(() => {
        setMode("pomodoro");
        resetTo("pomodoro", true);
      }, 50);
    }
  };

  const selectMode = (nextMode: ModeKey | null) => {
    if (!nextMode || nextMode === mode) return;
    setMode(nextMode);
    resetTo(nextMode, false);
  };

  const primaryAction = () => {
    if (isRunning) {
      pause();
      return;
    }
    // 브라우저는 사용자 클릭 안에서만 소리를 허용하므로 시작할 때 오디오를 미리 열어 둔다.
    void unlockAudio();
    // 첫 시작 클릭(사용자 제스처) 안에서 브라우저 알림 권한을 한 번만 자연스럽게 묻는다.
    requestNotificationPermissionOnFirstStart();
    if (hasStarted && remainingSafe > 0) {
      resume();
      return;
    }
    resetTo(mode, true);
  };

  const primaryLabel = isRunning
    ? "일시정지"
    : hasStarted && remainingSafe > 0
      ? "계속"
      : "시작";

  const statusText = isRunning
    ? mode === "pomodoro"
      ? "집중하는 중"
      : "쉬는 중"
    : remainingSafe === 0
      ? "한 세션을 마쳤어요"
      : hasStarted
        ? "일시정지됨"
        : "준비됨";

  const elapsed = plannedSeconds > 0 ? plannedSeconds - remainingSafe : 0;
  const progress = plannedSeconds > 0 ? (elapsed / plannedSeconds) * 100 : 0;

  // 4세션 사이클 중 현재(또는 방금 끝낸) 세션 번호 (1~4)
  const cycleCompleted = completedToday % CYCLE_LENGTH;
  const cycleFilledAll = completedToday > 0 && cycleCompleted === 0;
  const cyclePosition =
    mode === "pomodoro"
      ? cycleCompleted + 1
      : completedToday === 0
        ? 1
        : ((completedToday - 1) % CYCLE_LENGTH) + 1;
  const longBreakDue = cycleFilledAll && mode === "pomodoro";

  const dailyGoal = Math.max(1, settings.dailyGoal);
  const goalPercent = Math.min(100, Math.round((completedToday / dailyGoal) * 100));
  const goalReached = completedToday >= dailyGoal;

  // 키보드 단축키: 글자를 입력하는 중이거나 조합키를 누른 경우는 건너뛴다.
  const shortcuts = React.useRef({
    primaryAction,
    resetTo,
    selectMode,
    mode,
    focusMode,
    setFocusMode,
  });
  shortcuts.current = {
    primaryAction,
    resetTo,
    selectMode,
    mode,
    focusMode,
    setFocusMode,
  };

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.ctrlKey || event.altKey || event.metaKey) return;

      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName.toLowerCase();
        if (
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          tag === "button" ||
          tag === "a" ||
          target.isContentEditable
        ) {
          return;
        }
      }

      const handlers = shortcuts.current;

      if (event.code === "Space") {
        event.preventDefault();
        handlers.primaryAction();
        return;
      }

      const key = event.key.toLowerCase();
      if (key === "r") {
        event.preventDefault();
        handlers.resetTo(handlers.mode, false);
        return;
      }
      if (key === "1") {
        handlers.selectMode("pomodoro");
        return;
      }
      if (key === "2") {
        handlers.selectMode("short");
        return;
      }
      if (key === "3") {
        handlers.selectMode("long");
        return;
      }
      if (key === "f") {
        event.preventDefault();
        handlers.setFocusMode(!handlers.focusMode);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Sheet
      variant="outlined"
      sx={{
        width: "100%",
        maxWidth: 560,
        mx: "auto",
        p: { xs: 2.5, sm: 4 },
        borderRadius: { xs: "20px", sm: "24px" },
        boxShadow: "sm",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {celebrate && celebrateAnimate ? (
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
            zIndex: 2,
          }}
        >
          {CONFETTI_PIECES.map((piece, index) => (
            <Box
              key={index}
              className="goal-confetti-piece"
              sx={{
                position: "absolute",
                top: -12,
                left: `${piece.left}%`,
                width: piece.size,
                height: piece.round ? piece.size : Math.round(piece.size * 0.5),
                borderRadius: piece.round ? "50%" : "2px",
                bgcolor: piece.color,
                animationName: "goal-confetti-fall",
                animationFillMode: "forwards",
                animationTimingFunction: "cubic-bezier(0.25, 0.6, 0.4, 1)",
                animationDelay: `${piece.delay}ms`,
                animationDuration: `${piece.duration}ms`,
              }}
              style={
                { "--confetti-drift": `${piece.drift}px` } as React.CSSProperties
              }
            />
          ))}
        </Box>
      ) : null}
      <Stack spacing={{ xs: 2.5, sm: 3 }}>
        <Stack spacing={1}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
              minHeight: 24,
              flexWrap: "wrap",
            }}
          >
            {focusMode ? (
              <Typography
                level="body-xs"
                role="status"
                sx={{ color: "text.tertiary", fontWeight: 600 }}
              >
                집중 모드 켜짐 · F 키 또는 상단 버튼으로 해제
              </Typography>
            ) : (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, minWidth: 0 }}>
                <Typography
                  level="body-sm"
                  sx={{ color: "text.tertiary", fontWeight: 600 }}
                  aria-label={`세션 사이클 ${cyclePosition} / ${CYCLE_LENGTH}`}
                >
                  세션 {cyclePosition} / {CYCLE_LENGTH}
                </Typography>
                <Box
                  sx={{ display: "flex", alignItems: "center", gap: 0.75 }}
                  aria-hidden
                >
                  {Array.from({ length: CYCLE_LENGTH }, (_, index) => {
                    const filled = cycleFilledAll ? true : index < cycleCompleted;
                    const isLongBreakSlot = index === CYCLE_LENGTH - 1;
                    const isCurrent =
                      mode === "pomodoro" && index === cycleCompleted;
                    return (
                      <Box
                        key={index}
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          bgcolor: filled
                            ? isLongBreakSlot
                              ? "primary.500"
                              : "danger.500"
                            : "neutral.300",
                          opacity: filled ? 1 : 0.55,
                          outline: isCurrent ? "2px solid" : "none",
                          outlineColor: isCurrent ? "primary.500" : "transparent",
                          outlineOffset: 1.5,
                        }}
                      />
                    );
                  })}
                </Box>
              </Box>
            )}
            <Tooltip
              title={
                focusMode
                  ? "집중 모드 끄기 · 단축키 F"
                  : "집중 모드 켜기 · 타이머와 이번 세션 할 일만 남깁니다 (단축키 F)"
              }
              placement="top"
              arrow
            >
              <Button
                size="sm"
                variant={focusMode ? "solid" : "outlined"}
                color={focusMode ? "primary" : "neutral"}
                onClick={() => setFocusMode(!focusMode)}
                aria-pressed={focusMode}
                aria-label={focusMode ? "집중 모드 끄기" : "집중 모드 켜기"}
                startDecorator={<CenterFocusStrongIcon fontSize="small" />}
                sx={{
                  minHeight: { xs: 40, sm: 36 },
                  px: 1.5,
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                집중 모드
              </Button>
            </Tooltip>
          </Box>

          {!focusMode ? (
            <Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                  mb: 0.5,
                }}
              >
                <Typography
                  level="body-xs"
                  sx={{ color: "text.tertiary", fontWeight: 600 }}
                >
                  {goalReached
                    ? `오늘 완료 · 세션 목표 ${dailyGoal}개 달성! 🎉`
                    : `오늘 완료 · 세션 목표 ${completedToday} / ${dailyGoal}개`}
                </Typography>
                <Typography level="body-xs" sx={{ color: "text.tertiary" }}>
                  {longBreakDue ? "긴 휴식 차례예요" : `${goalPercent}%`}
                </Typography>
              </Box>
              <LinearProgress
                determinate
                value={goalPercent}
                thickness={8}
                aria-label={`세션 목표 진행률 ${goalPercent}%`}
                sx={{
                  borderRadius: 4,
                  // 다크 모드에서도 트랙과 채움 막대가 또렷이 구분되도록 모드별 색상을 지정한다.
                  bgcolor: isDark
                    ? "rgba(255, 255, 255, 0.28)"
                    : "rgba(15, 23, 42, 0.14)",
                  "&::before": {
                    bgcolor: goalReached
                      ? isDark
                        ? "#5fd68a"
                        : "#1b7f46"
                      : isDark
                        ? "#74b3ff"
                        : "#1a5fd0",
                  },
                }}
              />
            </Box>
          ) : null}

          {focusMode && sessionTask ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.5,
                minWidth: 0,
                px: 1,
                py: 0.5,
                borderRadius: "8px",
                bgcolor: "background.level1",
              }}
            >
              <Typography
                level="body-sm"
                title={sessionTask.text}
                sx={{
                  color: "text.secondary",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                📌 이번 세션 할 일 · {sessionTask.text}
              </Typography>
            </Box>
          ) : null}

          {celebrate && !focusMode ? (
            <Box
              role="status"
              className="goal-celebrate-badge"
              sx={{
                display: "flex",
                justifyContent: "center",
                animation: celebrateAnimate
                  ? "goal-pop 480ms ease-out"
                  : "none",
              }}
            >
              <Chip
                size="md"
                variant="soft"
                color="success"
                sx={{
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  maxWidth: "100%",
                  whiteSpace: "normal",
                  textAlign: "center",
                }}
              >
                🎉 세션 목표 달성! 오늘 {completedToday} / {dailyGoal}개 완료
              </Chip>
            </Box>
          ) : null}
        </Stack>

        <ToggleButtonGroup
          value={mode}
          onChange={(_event, value) => selectMode(value as ModeKey | null)}
          size="lg"
          spacing={1}
          sx={{ width: "100%" }}
        >
          {MODE_ORDER.map((key) => (
            <Button
              key={key}
              value={key}
              variant={mode === key ? "solid" : "plain"}
              color={mode === key ? MODE_META[key].color : "neutral"}
              sx={{
                flex: 1,
                minHeight: 48,
                flexDirection: "column",
                gap: 0.25,
                py: 1,
              }}
            >
              <Typography level="title-sm" textColor="inherit">
                {MODE_META[key].label}
              </Typography>
              <Typography level="body-xs" textColor="inherit" sx={{ opacity: 0.75 }}>
                {settings.durations[key]}분
              </Typography>
            </Button>
          ))}
        </ToggleButtonGroup>

        <Box sx={{ textAlign: "center" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 0.5,
              mb: 0.5,
            }}
          >
            <Typography level="body-sm" sx={{ color: "text.tertiary" }}>
              {MODE_META[mode].label} · {minutes}분
            </Typography>
            {!focusMode ? <SettingsModal trigger="text" /> : null}
          </Box>
          <Typography
            level="h1"
            aria-live="polite"
            sx={{
              fontSize: { xs: "4.5rem", sm: "6rem" },
              lineHeight: 1,
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              letterSpacing: "-0.02em",
            }}
          >
            {pad(Math.floor(remainingSafe / 60))}:{pad(remainingSafe % 60)}
          </Typography>
          <Typography
            level="body-md"
            sx={{ mt: 1, color: "text.secondary", minHeight: "1.5em" }}
          >
            {statusText}
          </Typography>
        </Box>

        <LinearProgress
          determinate
          value={progress}
          color={MODE_META[mode].color}
          thickness={8}
          sx={{
            borderRadius: 4,
            bgcolor: isDark
              ? "rgba(255, 255, 255, 0.28)"
              : "rgba(15, 23, 42, 0.14)",
          }}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ width: "100%" }}
        >
          <Button
            id={TIMER_PRIMARY_BUTTON_ID}
            onClick={primaryAction}
            size="lg"
            color={isRunning ? "neutral" : MODE_META[mode].color}
            sx={{ minHeight: 52, fontSize: "1.05rem", flex: 1 }}
          >
            {primaryLabel}
          </Button>
          {!focusMode ? (
            <Button
              onClick={() => resetTo(mode, false)}
              size="lg"
              variant="outlined"
              color="neutral"
              sx={{ minHeight: 52, fontSize: "1.05rem", flex: { sm: 0.5 } }}
            >
              초기화
            </Button>
          ) : null}
        </Stack>
      </Stack>
    </Sheet>
  );
}
