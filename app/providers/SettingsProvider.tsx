"use client";

import * as React from "react";
import { isSoundPreset, SoundPreset } from "../lib/alarm";

export type ModeKey = "pomodoro" | "short" | "long";

export type Durations = Record<ModeKey, number>;

export type Settings = {
  durations: Durations;
  soundOn: boolean;
  volume: number;
  notifyOn: boolean;
  // 휴식이 끝난 뒤 다음 뽀모도로(집중) 세션을 자동으로 시작할지 여부
  autoStartNext: boolean;
  // 종료 알림음 프리셋
  soundPreset: SoundPreset;
  // 하루 목표 뽀모도로 세션 수
  dailyGoal: number;
};

export const DEFAULT_SETTINGS: Settings = {
  durations: { pomodoro: 25, short: 5, long: 10 },
  soundOn: true,
  volume: 0.7,
  notifyOn: true,
  autoStartNext: false,
  soundPreset: "bell",
  dailyGoal: 4,
};

export const MIN_MINUTES = 1;
export const MAX_MINUTES = 180;
export const MIN_DAILY_GOAL = 1;
export const MAX_DAILY_GOAL = 20;

const STORAGE_KEY = "pomodoro.settings.v1";

export function clampMinutes(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_SETTINGS.durations.pomodoro;
  return Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, Math.round(value)));
}

export function clampDailyGoal(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_SETTINGS.dailyGoal;
  return Math.min(MAX_DAILY_GOAL, Math.max(MIN_DAILY_GOAL, Math.round(value)));
}

type SettingsContextValue = {
  settings: Settings;
  ready: boolean;
  setDuration: (mode: ModeKey, minutes: number) => void;
  setSoundOn: (on: boolean) => void;
  setVolume: (volume: number) => void;
  setNotifyOn: (on: boolean) => void;
  setAutoStartNext: (on: boolean) => void;
  setSoundPreset: (preset: SoundPreset) => void;
  setDailyGoal: (goal: number) => void;
  resetSettings: () => void;
};

const SettingsContext = React.createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = React.useState<Settings>(DEFAULT_SETTINGS);
  const [ready, setReady] = React.useState(false);

  // 저장된 설정은 브라우저에만 남는다. 첫 렌더에서는 읽지 않아 hydration 불일치를 피한다.
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Settings>;
        setSettings({
          ...DEFAULT_SETTINGS,
          ...parsed,
          durations: {
            pomodoro: clampMinutes(Number(parsed.durations?.pomodoro)),
            short: clampMinutes(Number(parsed.durations?.short)),
            long: clampMinutes(Number(parsed.durations?.long)),
          },
          soundOn: parsed.soundOn ?? DEFAULT_SETTINGS.soundOn,
          volume:
            typeof parsed.volume === "number"
              ? Math.min(1, Math.max(0, parsed.volume))
              : DEFAULT_SETTINGS.volume,
          notifyOn: parsed.notifyOn ?? DEFAULT_SETTINGS.notifyOn,
          autoStartNext: parsed.autoStartNext ?? DEFAULT_SETTINGS.autoStartNext,
          soundPreset: isSoundPreset(parsed.soundPreset)
            ? parsed.soundPreset
            : DEFAULT_SETTINGS.soundPreset,
          dailyGoal: clampDailyGoal(Number(parsed.dailyGoal)),
        });
      }
    } catch {
      // 저장된 값이 깨졌으면 기본값으로 시작한다.
    }
    setReady(true);
  }, []);

  React.useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // 저장 공간이 없는 브라우저(시크릿 모드 등)에서는 저장만 건너뛴다.
    }
  }, [settings, ready]);

  const setDuration = React.useCallback((mode: ModeKey, minutes: number) => {
    setSettings((prev) => ({
      ...prev,
      durations: { ...prev.durations, [mode]: clampMinutes(minutes) },
    }));
  }, []);

  const setSoundOn = React.useCallback((soundOn: boolean) => {
    setSettings((prev) => ({ ...prev, soundOn }));
  }, []);

  const setVolume = React.useCallback((volume: number) => {
    setSettings((prev) => ({
      ...prev,
      volume: Math.min(1, Math.max(0, volume)),
    }));
  }, []);

  const setNotifyOn = React.useCallback((notifyOn: boolean) => {
    setSettings((prev) => ({ ...prev, notifyOn }));
  }, []);

  const setAutoStartNext = React.useCallback((autoStartNext: boolean) => {
    setSettings((prev) => ({ ...prev, autoStartNext }));
  }, []);

  const setSoundPreset = React.useCallback((soundPreset: SoundPreset) => {
    if (!isSoundPreset(soundPreset)) return;
    setSettings((prev) => ({ ...prev, soundPreset }));
  }, []);

  const setDailyGoal = React.useCallback((dailyGoal: number) => {
    setSettings((prev) => ({ ...prev, dailyGoal: clampDailyGoal(dailyGoal) }));
  }, []);

  const resetSettings = React.useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const value = React.useMemo(
    () => ({
      settings,
      ready,
      setDuration,
      setSoundOn,
      setVolume,
      setNotifyOn,
      setAutoStartNext,
      setSoundPreset,
      setDailyGoal,
      resetSettings,
    }),
    [
      settings,
      ready,
      setDuration,
      setSoundOn,
      setVolume,
      setNotifyOn,
      setAutoStartNext,
      setSoundPreset,
      setDailyGoal,
      resetSettings,
    ],
  );

  return (
    <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const ctx = React.useContext(SettingsContext);
  if (!ctx) {
    throw new Error("useSettings는 SettingsProvider 안에서만 쓸 수 있습니다.");
  }
  return ctx;
}
