// 오늘 할 일 목록(GoalCard)의 저장 형식과 공통 규칙.
// 백업 복원(backup.ts)과 카드 컴포넌트가 같은 규칙(최대 8개 · 80자)을 쓰도록 여기 모아 둔다.

export type GoalItem = {
  id: string;
  text: string;
  done: boolean;
};

export type GoalsState = {
  date: string;
  activeId: string | null;
  items: GoalItem[];
};

export const GOALS_STORAGE_KEY = "pomodoro.goals.v2";
export const LEGACY_GOAL_KEY = "pomodoro.goal.v1";
export const GOALS_PREFS_KEY = "pomodoro.goals.prefs.v1";
export const MAX_GOAL_LENGTH = 80;
export const MAX_GOAL_ITEMS = 8;

export function todayKey(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

export function makeGoalId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function pickActiveId(
  items: GoalItem[],
  preferred: string | null,
): string | null {
  if (preferred && items.some((item) => item.id === preferred && !item.done)) {
    return preferred;
  }
  return items.find((item) => !item.done)?.id ?? items[0]?.id ?? null;
}

export function emptyGoalsState(today: string = todayKey()): GoalsState {
  return { date: today, activeId: null, items: [] };
}

// 집중 모드에 한 줄로 보여 줄 세션 할 일을 고른다.
// 지정한 할 일이 아직 남았으면 그대로, 이미 완료됐으면 목록에서 그 다음 미완료 항목을,
// 미완료 항목이 하나도 없으면 null을 돌려줘 표시를 숨긴다.
export function pickFocusTask(state: GoalsState): GoalItem | null {
  const activeIndex = state.items.findIndex(
    (item) => item.id === state.activeId,
  );
  const active = activeIndex >= 0 ? state.items[activeIndex] : null;
  if (active && !active.done) return active;
  const ordered =
    activeIndex >= 0
      ? [
          ...state.items.slice(activeIndex + 1),
          ...state.items.slice(0, activeIndex),
        ]
      : state.items;
  return ordered.find((item) => !item.done) ?? null;
}

// 브라우저에 저장된 목록을 읽을 때 쓰는 관대한 정리(잘못된 항목은 건너뛴다).
export function sanitizeGoalItems(raw: unknown[]): GoalItem[] {
  const seen = new Set<string>();
  const items: GoalItem[] = [];
  raw.forEach((value) => {
    if (!value || typeof value !== "object") return;
    const item = value as Partial<GoalItem>;
    if (typeof item.text !== "string" || item.text.trim().length === 0) return;
    let id =
      typeof item.id === "string" && item.id.length > 0 ? item.id : makeGoalId();
    if (seen.has(id)) id = makeGoalId();
    seen.add(id);
    items.push({
      id,
      text: item.text.trim().slice(0, MAX_GOAL_LENGTH),
      done: Boolean(item.done),
    });
  });
  return items.slice(0, MAX_GOAL_ITEMS);
}

// 오늘 날짜의 할 일만 유효하다. 다른 날짜면 새로 적게 한다.
// v1.6의 한 줄 목표(pomodoro.goal.v1)는 첫 번째 할 일로 옮긴다.
export function loadGoalsForToday(today: string = todayKey()): GoalsState {
  try {
    const raw = window.localStorage.getItem(GOALS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GoalsState>;
      if (parsed.date === today && Array.isArray(parsed.items)) {
        const items = sanitizeGoalItems(parsed.items);
        const preferred =
          typeof parsed.activeId === "string" ? parsed.activeId : null;
        return {
          date: today,
          items,
          activeId: pickActiveId(items, preferred),
        };
      }
      return emptyGoalsState(today);
    }
    const legacyRaw = window.localStorage.getItem(LEGACY_GOAL_KEY);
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
          id: makeGoalId(),
          text: legacy.text.trim().slice(0, MAX_GOAL_LENGTH),
          done: Boolean(legacy.done),
        };
        return { date: today, items: [item], activeId: item.id };
      }
    }
  } catch {
    // 저장된 할 일이 깨졌으면 빈 목록으로 시작한다.
  }
  return emptyGoalsState(today);
}
