// 기록·설정·할 일을 JSON 파일로 내보내고, 내보낸 파일을 검증해 복원하는 백업 유틸리티.
// 앱이 쓰는 localStorage 키를 그대로 읽고, 저장된 값이 없거나 깨져 있어도 건너뛴다.

import { isSoundPreset } from "./alarm";
import { RESTORE_EVENT } from "./events";
import {
  DEFAULT_SETTINGS,
  MAX_DAILY_GOAL,
  MAX_MINUTES,
  MIN_DAILY_GOAL,
  MIN_MINUTES,
  Settings,
} from "../providers/SettingsProvider";
import { parseDateKey, StatsHistory } from "../providers/StatsProvider";
import {
  GOALS_STORAGE_KEY,
  GoalsState,
  GoalItem,
  LEGACY_GOAL_KEY,
  MAX_GOAL_ITEMS,
  MAX_GOAL_LENGTH,
  makeGoalId,
  pickActiveId,
  todayKey,
} from "./goals";

const SETTINGS_KEY = "pomodoro.settings.v1";
const STATS_KEY = "pomodoro.stats.v2";
const LEGACY_STATS_KEY = "pomodoro.stats.v1";

export type BackupPayload = {
  app: "pomodoro";
  backupVersion: 1;
  appVersion: "v2.1";
  exportedAt: string;
  settings: unknown;
  stats: unknown;
  goal: unknown;
};

export type RestoredBackup = {
  settings: Settings | null;
  history: StatsHistory | null;
  goals: GoalsState | null;
};

export type RestoreSummary = {
  settings: boolean;
  stats: boolean;
  statsDays: number;
  goals: number | null;
};

export type ParseBackupResult =
  | { ok: true; data: RestoredBackup }
  | { ok: false; error: string };

function readJson(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function backupFileName(now: Date = new Date()): string {
  return `pomodoro-backup-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.json`;
}

export function buildBackup(now: Date = new Date()): BackupPayload {
  const settings = readJson(SETTINGS_KEY);
  const statsV2 = readJson(STATS_KEY);
  const legacyStats = readJson(LEGACY_STATS_KEY);
  const goals = readJson(GOALS_STORAGE_KEY) ?? readJson(LEGACY_GOAL_KEY);

  return {
    app: "pomodoro",
    backupVersion: 1,
    appVersion: "v2.1",
    exportedAt: now.toISOString(),
    settings,
    stats: statsV2 ?? legacyStats,
    goal: goals,
  };
}

export function downloadBackup(): string {
  const now = new Date();
  const fileName = backupFileName(now);
  const payload = buildBackup(now);
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return fileName;
}

// --- 가져오기(복원): 파일 내용을 검증한다. 잘못된 항목이 하나라도 있으면 아무것도 바꾸지 않는다. ---

function parseSettings(
  raw: unknown,
): { ok: true; value: Settings } | { ok: false; error: string } {
  if (!isPlainObject(raw)) {
    return { ok: false, error: "설정(settings) 형식이 올바르지 않아요." };
  }
  if (!isPlainObject(raw.durations)) {
    return { ok: false, error: "설정의 타이머 시간(durations)이 없어요." };
  }
  const modes: { key: "pomodoro" | "short" | "long"; label: string }[] = [
    { key: "pomodoro", label: "집중 시간" },
    { key: "short", label: "짧은 휴식" },
    { key: "long", label: "긴 휴식" },
  ];
  const durations = { ...DEFAULT_SETTINGS.durations };
  for (const { key, label } of modes) {
    const value = raw.durations[key];
    if (
      typeof value !== "number" ||
      !Number.isInteger(value) ||
      value < MIN_MINUTES ||
      value > MAX_MINUTES
    ) {
      return {
        ok: false,
        error: `설정의 ${label}(${key})은 ${MIN_MINUTES}~${MAX_MINUTES} 사이의 정수여야 해요.`,
      };
    }
    durations[key] = value;
  }

  const soundOn = raw.soundOn ?? DEFAULT_SETTINGS.soundOn;
  if (typeof soundOn !== "boolean") {
    return { ok: false, error: "설정의 알림음 켜기(soundOn)는 true/false여야 해요." };
  }
  const volume = raw.volume ?? DEFAULT_SETTINGS.volume;
  if (
    typeof volume !== "number" ||
    !Number.isFinite(volume) ||
    volume < 0 ||
    volume > 1
  ) {
    return { ok: false, error: "설정의 볼륨(volume)은 0~1 사이의 숫자여야 해요." };
  }
  const notifyOn = raw.notifyOn ?? DEFAULT_SETTINGS.notifyOn;
  if (typeof notifyOn !== "boolean") {
    return { ok: false, error: "설정의 브라우저 알림(notifyOn)은 true/false여야 해요." };
  }
  const autoStartNext = raw.autoStartNext ?? DEFAULT_SETTINGS.autoStartNext;
  if (typeof autoStartNext !== "boolean") {
    return {
      ok: false,
      error: "설정의 휴식 후 자동 시작(autoStartNext)은 true/false여야 해요.",
    };
  }
  const soundPreset = raw.soundPreset ?? DEFAULT_SETTINGS.soundPreset;
  if (!isSoundPreset(soundPreset)) {
    return {
      ok: false,
      error: "설정의 알림음 종류(soundPreset)가 지원하지 않는 값이에요.",
    };
  }
  const dailyGoal = raw.dailyGoal ?? DEFAULT_SETTINGS.dailyGoal;
  if (
    typeof dailyGoal !== "number" ||
    !Number.isInteger(dailyGoal) ||
    dailyGoal < MIN_DAILY_GOAL ||
    dailyGoal > MAX_DAILY_GOAL
  ) {
    return {
      ok: false,
      error: `설정의 세션 목표(dailyGoal)는 ${MIN_DAILY_GOAL}~${MAX_DAILY_GOAL} 사이의 정수여야 해요.`,
    };
  }

  return {
    ok: true,
    value: {
      durations,
      soundOn,
      volume,
      notifyOn,
      autoStartNext,
      soundPreset,
      dailyGoal,
    },
  };
}

function parseStats(
  raw: unknown,
): { ok: true; value: StatsHistory } | { ok: false; error: string } {
  if (!isPlainObject(raw)) {
    return { ok: false, error: "기록(stats) 형식이 올바르지 않아요." };
  }
  // v1.7 이전 한 줄 기록 형식: { date, completed }
  if (!("history" in raw) && typeof raw.date === "string" && "completed" in raw) {
    if (!parseDateKey(raw.date)) {
      return { ok: false, error: "기록의 날짜(date) 형식이 YYYY-MM-DD가 아니에요." };
    }
    const completed = raw.completed;
    if (
      typeof completed !== "number" ||
      !Number.isInteger(completed) ||
      completed < 0
    ) {
      return { ok: false, error: "기록의 완료 개수(completed)는 0 이상의 정수여야 해요." };
    }
    return {
      ok: true,
      value: completed > 0 ? { [raw.date]: completed } : {},
    };
  }
  if (!isPlainObject(raw.history)) {
    return { ok: false, error: "기록(stats.history) 형식이 올바르지 않아요." };
  }
  const history: StatsHistory = {};
  for (const [key, value] of Object.entries(raw.history)) {
    if (!parseDateKey(key)) {
      return {
        ok: false,
        error: `기록의 날짜 키 '${key.slice(0, 30)}'가 YYYY-MM-DD 형식이 아니에요.`,
      };
    }
    if (typeof value !== "number" || !Number.isInteger(value) || value < 0) {
      return {
        ok: false,
        error: `기록 ${key}의 완료 개수는 0 이상의 정수여야 해요.`,
      };
    }
    if (value > 0) history[key] = value;
  }
  return { ok: true, value: history };
}

function parseGoals(
  raw: unknown,
): { ok: true; value: GoalsState } | { ok: false; error: string } {
  if (!isPlainObject(raw)) {
    return { ok: false, error: "할 일(goal) 형식이 올바르지 않아요." };
  }
  // v1.6 이전 한 줄 할 일 형식: { date, text, done }
  if (!("items" in raw) && typeof raw.text === "string") {
    const text = raw.text.trim();
    if (!text) {
      return { ok: false, error: "할 일의 내용(text)이 비어 있어요." };
    }
    if (text.length > MAX_GOAL_LENGTH) {
      return {
        ok: false,
        error: `할 일은 한 개에 ${MAX_GOAL_LENGTH}자까지 저장할 수 있어요.`,
      };
    }
    const done = raw.done ?? false;
    if (typeof done !== "boolean") {
      return { ok: false, error: "할 일의 완료 여부(done)는 true/false여야 해요." };
    }
    const item: GoalItem = { id: makeGoalId(), text, done };
    return {
      ok: true,
      value: { date: todayKey(), items: [item], activeId: item.id },
    };
  }
  if (!Array.isArray(raw.items)) {
    return { ok: false, error: "할 일 목록(goal.items)이 배열이 아니에요." };
  }
  if (raw.items.length > MAX_GOAL_ITEMS) {
    return {
      ok: false,
      error: `할 일은 최대 ${MAX_GOAL_ITEMS}개까지 복원할 수 있어요.`,
    };
  }
  const seen = new Set<string>();
  const items: GoalItem[] = [];
  for (let index = 0; index < raw.items.length; index += 1) {
    const entry = raw.items[index];
    if (!isPlainObject(entry)) {
      return {
        ok: false,
        error: `${index + 1}번째 할 일의 형식이 올바르지 않아요.`,
      };
    }
    if (typeof entry.text !== "string" || entry.text.trim().length === 0) {
      return {
        ok: false,
        error: `${index + 1}번째 할 일에 내용(text)이 없어요.`,
      };
    }
    const text = entry.text.trim();
    if (text.length > MAX_GOAL_LENGTH) {
      return {
        ok: false,
        error: `${index + 1}번째 할 일이 ${MAX_GOAL_LENGTH}자를 넘어요.`,
      };
    }
    const done = entry.done ?? false;
    if (typeof done !== "boolean") {
      return {
        ok: false,
        error: `${index + 1}번째 할 일의 완료 여부(done)는 true/false여야 해요.`,
      };
    }
    let id =
      typeof entry.id === "string" && entry.id.length > 0
        ? entry.id
        : makeGoalId();
    if (seen.has(id)) id = makeGoalId();
    seen.add(id);
    items.push({ id, text, done });
  }
  const preferred = typeof raw.activeId === "string" ? raw.activeId : null;
  return {
    ok: true,
    value: {
      date: todayKey(),
      items,
      activeId: pickActiveId(items, preferred),
    },
  };
}

export function parseBackupFile(text: string): ParseBackupResult {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return {
      ok: false,
      error: "JSON 파일을 읽을 수 없어요. 파일이 손상되지 않았는지 확인해 주세요.",
    };
  }
  if (!isPlainObject(raw)) {
    return { ok: false, error: "백업 파일의 최상위 형식이 올바르지 않아요." };
  }
  if (raw.app !== "pomodoro") {
    return {
      ok: false,
      error: '뽀모도로 백업 파일이 아니에요. (app: "pomodoro" 필요)',
    };
  }
  if (raw.backupVersion !== 1) {
    return {
      ok: false,
      error: "지원하지 않는 백업 버전이에요. v2.1에서 내보낸 파일을 사용해 주세요.",
    };
  }

  const settingsRaw = raw.settings ?? null;
  const statsRaw = raw.stats ?? null;
  const goalRaw = raw.goal ?? null;
  if (settingsRaw === null && statsRaw === null && goalRaw === null) {
    return {
      ok: false,
      error: "복원할 설정·기록·할 일이 모두 비어 있어요.",
    };
  }

  let settings: Settings | null = null;
  if (settingsRaw !== null) {
    const parsed = parseSettings(settingsRaw);
    if ("error" in parsed) return { ok: false, error: parsed.error };
    settings = parsed.value;
  }

  let history: StatsHistory | null = null;
  if (statsRaw !== null) {
    const parsed = parseStats(statsRaw);
    if ("error" in parsed) return { ok: false, error: parsed.error };
    history = parsed.value;
  }

  let goals: GoalsState | null = null;
  if (goalRaw !== null) {
    const parsed = parseGoals(goalRaw);
    if ("error" in parsed) return { ok: false, error: parsed.error };
    goals = parsed.value;
  }

  return { ok: true, data: { settings, history, goals } };
}

// 검증을 통과한 백업을 브라우저 저장소에 쓰고, 각 상태(설정·통계·할 일)에 다시 읽으라고 알린다.
export function applyRestore(data: RestoredBackup): RestoreSummary {
  if (data.settings) {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(data.settings));
  }
  if (data.history) {
    window.localStorage.setItem(
      STATS_KEY,
      JSON.stringify({ history: data.history }),
    );
  }
  if (data.goals) {
    window.localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(data.goals));
  }
  window.dispatchEvent(new Event(RESTORE_EVENT));
  return {
    settings: Boolean(data.settings),
    stats: data.history !== null,
    statsDays: data.history ? Object.keys(data.history).length : 0,
    goals: data.goals ? data.goals.items.length : null,
  };
}

export function describeRestore(summary: RestoreSummary): string {
  const parts: string[] = [];
  if (summary.settings) parts.push("설정");
  if (summary.stats) {
    parts.push(
      summary.statsDays > 0 ? `기록 ${summary.statsDays}일` : "기록(비어 있음)",
    );
  }
  if (summary.goals !== null) {
    parts.push(summary.goals > 0 ? `할 일 ${summary.goals}개` : "할 일(비어 있음)");
  }
  return `백업을 복원했어요 — ${parts.join(" · ")}`;
}
