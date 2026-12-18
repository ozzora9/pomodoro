// 설정 모달을 닫은 뒤 포커스를 타이머 시작 버튼으로 옮긴다.
// 모달을 열었던 트리거 버튼(시간 바꾸기 등)에 포커스가 남으면 Space가
// 타이머 시작 대신 그 버튼을 눌러 버리기 때문이다.

export const TIMER_PRIMARY_BUTTON_ID = "timer-primary-action";

export function focusTimerPrimaryButton(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  // MUI Modal이 닫히며 원래 트리거로 포커스를 되돌린 뒤에 옮기도록 다음 프레임에 실행한다.
  window.requestAnimationFrame(() => {
    window.setTimeout(() => {
      const button = document.getElementById(
        TIMER_PRIMARY_BUTTON_ID,
      ) as HTMLButtonElement | null;
      if (button && !button.disabled) {
        button.focus({ preventScroll: true });
      }
    }, 0);
  });
}
