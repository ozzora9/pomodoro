"use client";

import * as React from "react";

export type DailyStats = {
  date: string;
  completed: number;
};

function todayKey(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

const STORAGE_KEY = "pomodoro.stats.v1";

type StatsContextValue = {
  stats: DailyStats;
  ready: boolean;
  completedToday: number;
  increment: () => void;
  resetToday: () => void;
};

const StatsContext = React.createContext<StatsContextValue | null>(null);

export function StatsProvider({ children }: { children: React.ReactNode }) {
  const [stats, setStats] = React.useState<DailyStats>({
    date: todayKey(),
    completed: 0,
  });
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DailyStats>;
        if (parsed.date === todayKey()) {
          setStats({
            date: parsed.date,
            completed: Math.max(0, Math.floor(Number(parsed.completed) || 0)),
          });
        }
      }
    } catch {
      // 저장된 기록이 깨졌으면 0부터 시작한다.
    }
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // 저장할 수 없는 브라우저에서는 건너뛴다.
    }
  }, [stats, ready]);

  const increment = React.useCallback(() => {
    setStats((prev) => ({
      date: todayKey(),
      completed: (prev.date === todayKey() ? prev.completed : 0) + 1,
    }));
  }, []);

  const resetToday = React.useCallback(() => {
    setStats({ date: todayKey(), completed: 0 });
  }, []);

  const value = React.useMemo<StatsContextValue>(
    () => ({
      stats,
      ready,
      completedToday: stats.date === todayKey() ? stats.completed : 0,
      increment,
      resetToday,
    }),
    [stats, ready, increment, resetToday],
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
