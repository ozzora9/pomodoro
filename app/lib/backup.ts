// 기록·설정·목표를 JSON 파일로 내보내는 백업 유틸리티.
// 앱이 쓰는 localStorage 키를 그대로 읽어, 저장된 값이 없거나 깨져 있어도 건너뛴다.

const SETTINGS_KEY = "pomodoro.settings.v1";
const STATS_KEY = "pomodoro.stats.v2";
const LEGACY_STATS_KEY = "pomodoro.stats.v1";
const GOALS_KEY = "pomodoro.goals.v2";
const LEGACY_GOAL_KEY = "pomodoro.goal.v1";

export type BackupPayload = {
  app: "pomodoro";
  backupVersion: 1;
  appVersion: "v1.7";
  exportedAt: string;
  settings: unknown;
  stats: unknown;
  goal: unknown;
};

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

export function backupFileName(now: Date = new Date()): string {
  return `pomodoro-backup-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}.json`;
}

export function buildBackup(now: Date = new Date()): BackupPayload {
  const settings = readJson(SETTINGS_KEY);
  const statsV2 = readJson(STATS_KEY);
  const legacyStats = readJson(LEGACY_STATS_KEY);
  const goals = readJson(GOALS_KEY) ?? readJson(LEGACY_GOAL_KEY);

  return {
    app: "pomodoro",
    backupVersion: 1,
    appVersion: "v1.7",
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
