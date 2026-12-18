"use client";

import * as React from "react";

// 보조 카드(통계·종료 알림·사용 팁)의 접힘 상태를 하나의 localStorage 맵에 저장한다.
const STORAGE_KEY = "pomodoro.collapsed.v1";

function readCollapsedMap(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, boolean> = {};
    Object.entries(parsed as Record<string, unknown>).forEach(([key, value]) => {
      if (typeof value === "boolean") result[key] = value;
    });
    return result;
  } catch {
    return {};
  }
}

export function useCollapsed(id: string, defaultCollapsed = false) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);

  React.useEffect(() => {
    const map = readCollapsedMap();
    if (typeof map[id] === "boolean") {
      setCollapsed(map[id]);
    }
    // id는 카드마다 고정된 값이다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persist = React.useCallback(
    (next: boolean) => {
      try {
        const map = readCollapsedMap();
        map[id] = next;
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
      } catch {
        // 저장할 수 없는 브라우저에서는 이번 화면에서만 적용된다.
      }
    },
    [id],
  );

  const toggle = React.useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      persist(next);
      return next;
    });
  }, [persist]);

  return { collapsed, toggle };
}
