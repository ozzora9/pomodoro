// 세션 종료 알림(소리·브라우저 알림) 유틸리티.
// 정적 export 앱이라 서버·서비스워커 없이 Web Audio API와 Notification API만 사용한다.

type NotificationPermissionState = "unsupported" | "default" | "granted" | "denied";

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;
  if (!audioContext) {
    audioContext = new Ctor();
  }
  return audioContext;
}

// 사용자의 클릭(시작 버튼) 안에서 호출해야 브라우저가 소리를 허용한다.
export async function unlockAudio(): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      // 자동재생 정책으로 막히면 다음 클릭에서 다시 시도한다.
    }
  }
}

export async function playAlarmTone(volume: number): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) return;
  await unlockAudio();

  const safeVolume = Math.min(1, Math.max(0, volume));
  const start = ctx.currentTime + 0.02;
  const beeps = [0, 0.36, 0.72];

  beeps.forEach((offset) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, start + offset);
    gain.gain.setValueAtTime(0.0001, start + offset);
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, safeVolume * 0.5),
      start + offset + 0.02,
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, start + offset + 0.26);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start + offset);
    oscillator.stop(start + offset + 0.28);
  });
}

export function getNotificationPermission(): NotificationPermissionState {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  return Notification.permission as NotificationPermissionState;
}

export async function requestNotificationPermission(): Promise<NotificationPermissionState> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  try {
    const permission = await Notification.requestPermission();
    return permission as NotificationPermissionState;
  } catch {
    return getNotificationPermission();
  }
}

export function showTimerNotification(title: string, body: string): boolean {
  if (typeof window === "undefined" || !("Notification" in window)) return false;
  if (Notification.permission !== "granted") return false;
  try {
    new Notification(title, {
      body,
      icon: "/favicon.ico",
      tag: "pomodoro-session",
    });
    return true;
  } catch {
    return false;
  }
}
