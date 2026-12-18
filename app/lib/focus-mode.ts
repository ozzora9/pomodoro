"use client";

import * as React from "react";

// 집중 모드(타이머 카드만 남기고 보조 카드 숨김) 상태를 localStorage에 저장하고,
// 타이머 카드의 토글과 페이지의 카드 표시가 같은 값을 보도록 이벤트로 동기화한다.
const STORAGE_KEY = "pomodoro.focusMode.v1";
const CHANGE_EVENT = "pomodoro:focusmode";

function readFocusMode(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function useFocusMode() {
  const [focusMode, setFocusModeState] = React.useState(false);

  React.useEffect(() => {
    setFocusModeState(readFocusMode());
    const sync = () => setFocusModeState(readFocusMode());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setFocusMode = React.useCallback((next: boolean) => {
    setFocusModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    } catch {
      // 저장할 수 없는 브라우저에서는 이번 화면에서만 적용된다.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { focusMode, setFocusMode };
}
