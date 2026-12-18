"use client";

import * as React from "react";

export type StatsHistory = Record<string, number>;

export type DayStat = {
  date: string;
  weekday: string;
  completed: number;
  isToday: boolean;
};

const STORAGE_KEY = "pomodoro.stats.v2";
const LEGACY_STORAGE_KEY = "pomodoro.stats.v1";
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function dateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function todayKey(): string {
  return dateKey(new Date());
}

function parseDateKey(key: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return Number.isNaN(date.getTime()) ? null : date;
}

function sanitizeHistory(raw: unknown): StatsHistory {
  if (!raw || typeof raw !== "object") return {};
  const result: StatsHistory = {};
  Object.entries(raw as Record<string, unknown>).forEach(([key, value]) => {
    if (!parseDateKey(key)) return;
    const count = Math.floor(Number(value));
    if (Number.isFinite(count) && count > 0) {
      result[key] = count;
    }
  });
  return result;
}

function loadHistory(): StatsHistory {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { history?: unknown };
      return sanitizeHistory(parsed.history);
    }
    // v1.7 이전에는 오늘 하루 기록({ date, completed })만 저장했다. 날짜별 기록으로 옮긴다.
    const legacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy) as { date?: string; completed?: number };
      if (parsed.date && parseDateKey(parsed.date)) {
        const count = Math.floor(Number(parsed.completed));
        if (Number.isFinite(count) && count > 0) {
          return { [parsed.date]: count };
        }
      }
    }
  } catch {
    // 저장된 기록이 깨졌으면 빈 기록으로 시작한다.
  }
  return {};
}

function buildLast7Days(history: StatsHistory, today: string): DayStat[] {
  const base = parseDateKey(today) ?? new Date();
  const days: DayStat[] = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const day = new Date(base.getFullYear(), base.getMonth(), base.getDate() - offset);
    const key = dateKey(day);
    days.push({
      date: key,
      weekday: WEEKDAYS[day.getDay()],
      completed: history[key] ?? 0,
      isToday: offset === 0,
    });
  }
  return days;
}

type StatsContextValue = {
  history: StatsHistory;
  last7Days: DayStat[];
  ready: boolean;
  completedToday: number;
  increment: () => void;
  resetToday: () => void;
};

const StatsContext = React.createContext<StatsContextValue | null>(null);

export function StatsProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = React.useState<StatsHistory>({});
  const [today, setToday] = React.useState("");
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    setToday(todayKey());
    setHistory(loadHistory());
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ history }));
    } catch {
      // 저장할 수 없는 브라우저에서는 건너뛴다.
    }
  }, [history, ready]);

  const increment = React.useCallback(() => {
    const key = todayKey();
    setHistory((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
  }, []);

  const resetToday = React.useCallback(() => {
    const key = todayKey();
    setHistory((prev) => ({ ...prev, [key]: 0 }));
  }, []);

  const completedToday = history[todayKey()] ?? 0;

  const last7Days = React.useMemo(
    () => (ready && today ? buildLast7Days(history, today) : []),
    [history, ready, today],
  );

  const value = React.useMemo<StatsContextValue>(
    () => ({
      history,
      last7Days,
      ready,
      completedToday,
      increment,
      resetToday,
    }),
    [history, last7Days, ready, completedToday, increment, resetToday],
  );

  return <StatsContext.Provider value={value}>{children}</StatsContext.Provider>;
}

export function useStats(): StatsContextValue {
  const ctx = React.useContext(StatsContext);
  if (!ctx) {
    throw new Error("useStats는 StatsProvider 안에서만 쓸 수 있습니다.");
  }
  return ctx;
}
