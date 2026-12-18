"use client";

import * as React from "react";
import { RESTORE_EVENT } from "../lib/events";

export type StatsHistory = Record<string, number>;

export type DayStat = {
  date: string;
  weekday: string;
  completed: number;
  isToday: boolean;
};

export type WeekStat = {
  /** 주 시작일(월요일) 키 */
  key: string;
  /** 월요일 날짜 키 */
  start: string;
  /** 일요일 날짜 키 (이번 주는 오늘) */
  end: string;
  completed: number;
  isCurrent: boolean;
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

export function parseDateKey(key: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!match) return null;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return null;
  // 2026-02-31처럼 보정되며 다른 날짜로 바뀌는 키는 버린다.
  if (dateKey(date) !== key) return null;
  return date;
}

export function sanitizeHistory(raw: unknown): StatsHistory {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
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

function buildLastDays(
  history: StatsHistory,
  today: string,
  count: number,
): DayStat[] {
  const base = parseDateKey(today) ?? new Date();
  const days: DayStat[] = [];
  for (let offset = count - 1; offset >= 0; offset -= 1) {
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

// 월요일 시작 ~ 일요일 종료 달력 주 기준으로 최근 count주(오래된 주 → 이번 주)를 집계한다.
// 이번 주는 월요일부터 오늘까지만 더하고, 기간도 월요일~오늘로 둔다.
function buildCalendarWeeks(
  history: StatsHistory,
  today: string,
  count: number,
): WeekStat[] {
  const base = parseDateKey(today) ?? new Date();
  const daysFromMonday = (base.getDay() + 6) % 7;
  const thisMonday = new Date(
    base.getFullYear(),
    base.getMonth(),
    base.getDate() - daysFromMonday,
  );
  const weeks: WeekStat[] = [];
  for (let back = count - 1; back >= 0; back -= 1) {
    const startDate = new Date(
      thisMonday.getFullYear(),
      thisMonday.getMonth(),
      thisMonday.getDate() - back * 7,
    );
    const isCurrent = back === 0;
    const endDate = isCurrent
      ? base
      : new Date(
          startDate.getFullYear(),
          startDate.getMonth(),
          startDate.getDate() + 6,
        );
    let completed = 0;
    for (let offset = 0; offset < 7; offset += 1) {
      const day = new Date(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate() + offset,
      );
      if (day.getTime() > endDate.getTime()) break;
      completed += history[dateKey(day)] ?? 0;
    }
    weeks.push({
      key: dateKey(startDate),
      start: dateKey(startDate),
      end: dateKey(endDate),
      completed,
      isCurrent,
    });
  }
  return weeks;
}

type StatsContextValue = {
  history: StatsHistory;
  last7Days: DayStat[];
  last30Days: DayStat[];
  last4Weeks: WeekStat[];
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

  // JSON 가져오기로 기록이 바뀌면 다시 읽어 통계에 바로 반영한다.
  React.useEffect(() => {
    const onRestore = () => {
      setToday(todayKey());
      setHistory(loadHistory());
    };
    window.addEventListener(RESTORE_EVENT, onRestore);
    return () => window.removeEventListener(RESTORE_EVENT, onRestore);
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
    () => (ready && today ? buildLastDays(history, today, 7) : []),
    [history, ready, today],
  );

  const last30Days = React.useMemo(
    () => (ready && today ? buildLastDays(history, today, 30) : []),
    [history, ready, today],
  );

  const last4Weeks = React.useMemo(
    () => (ready && today ? buildCalendarWeeks(history, today, 4) : []),
    [history, ready, today],
  );

  const value = React.useMemo<StatsContextValue>(
    () => ({
      history,
      last7Days,
      last30Days,
      last4Weeks,
      ready,
      completedToday,
      increment,
      resetToday,
    }),
    [
      history,
      last7Days,
      last30Days,
      last4Weeks,
      ready,
      completedToday,
      increment,
      resetToday,
    ],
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
