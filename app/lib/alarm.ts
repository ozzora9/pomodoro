// 세션 종료 알림(소리·브라우저 알림) 유틸리티.
// 정적 export 앱이라 서버·서비스워커 없이 Web Audio API와 Notification API만 사용한다.

type NotificationPermissionState = "unsupported" | "default" | "granted" | "denied";

export type SoundPreset = "bell" | "chime" | "wood" | "beep";

export const SOUND_PRESETS: {
  id: SoundPreset;
  label: string;
  description: string;
}[] = [
  { id: "bell", label: "맑은 벨", description: "밝고 또렷한 두 번의 벨 소리" },
  { id: "chime", label: "잔잔한 차임", description: "부드럽게 올라가는 세 음의 차임" },
  { id: "wood", label: "부드러운 우드톤", description: "낮고 둥근 나무 두드리는 소리" },
  { id: "beep", label: "기본 비프", description: "v1.6까지 쓰던 880Hz 비프음" },
];

export function isSoundPreset(value: unknown): value is SoundPreset {
  return SOUND_PRESETS.some((preset) => preset.id === value);
}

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

type PartialTone = {
  type: OscillatorType;
  frequency: number;
  offset: number;
  duration: number;
  peak: number;
  attack?: number;
};

function scheduleTone(ctx: AudioContext, start: number, tone: PartialTone) {
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  const begin = start + tone.offset;
  const attack = tone.attack ?? 0.02;
  oscillator.type = tone.type;
  oscillator.frequency.setValueAtTime(tone.frequency, begin);
  gain.gain.setValueAtTime(0.0001, begin);
  gain.gain.exponentialRampToValueAtTime(
    Math.max(0.0002, tone.peak),
    begin + attack,
  );
  gain.gain.exponentialRampToValueAtTime(0.0001, begin + tone.duration);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(begin);
  oscillator.stop(begin + tone.duration + 0.02);
}

function schedulePreset(
  ctx: AudioContext,
  start: number,
  preset: SoundPreset,
  v: number,
) {
  if (preset === "beep") {
    // v1.6까지의 기본 비프음 (880Hz × 3회)
    [0, 0.36, 0.72].forEach((offset) => {
      scheduleTone(ctx, start, {
        type: "sine",
        frequency: 880,
        offset,
        duration: 0.26,
        peak: v * 0.5,
      });
    });
    return;
  }

  if (preset === "bell") {
    // 맑은 벨: 배음을 더한 E6 벨을 두 번 울린다.
    [0, 0.3].forEach((offset) => {
      scheduleTone(ctx, start, {
        type: "sine",
        frequency: 1318.51,
        offset,
        duration: 1.1,
        peak: v * 0.34,
      });
      scheduleTone(ctx, start, {
        type: "sine",
        frequency: 1975.53,
        offset,
        duration: 0.8,
        peak: v * 0.14,
      });
      scheduleTone(ctx, start, {
        type: "sine",
        frequency: 2637.02,
        offset,
        duration: 0.45,
        peak: v * 0.07,
      });
    });
    return;
  }

  if (preset === "chime") {
    // 잔잔한 차임: C5 → E5 → G5로 천천히 올라가는 세 음.
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      scheduleTone(ctx, start, {
        type: "sine",
        frequency,
        offset: index * 0.2,
        duration: 1.3,
        peak: v * 0.28,
        attack: 0.03,
      });
      scheduleTone(ctx, start, {
        type: "triangle",
        frequency: frequency * 2,
        offset: index * 0.2,
        duration: 0.5,
        peak: v * 0.05,
        attack: 0.03,
      });
    });
    return;
  }

  // 부드러운 우드톤: 낮은 사인 + 짧은 트라이앵글 두 번의 둥근 노크.
  [0, 0.24].forEach((offset, index) => {
    const base = index === 0 ? 392 : 349.23;
    scheduleTone(ctx, start, {
      type: "sine",
      frequency: base,
      offset,
      duration: 0.24,
      peak: v * 0.4,
      attack: 0.008,
    });
    scheduleTone(ctx, start, {
      type: "triangle",
      frequency: base * 1.5,
      offset,
      duration: 0.12,
      peak: v * 0.12,
      attack: 0.005,
    });
    scheduleTone(ctx, start, {
      type: "sine",
      frequency: base / 2,
      offset,
      duration: 0.18,
      peak: v * 0.16,
      attack: 0.008,
    });
  });
}

export async function playAlarmTone(
  volume: number,
  preset: SoundPreset = "bell",
): Promise<void> {
  const ctx = getAudioContext();
  if (!ctx) return;
  await unlockAudio();

  const safeVolume = Math.min(1, Math.max(0, volume));
  const start = ctx.currentTime + 0.02;
  schedulePreset(ctx, start, isSoundPreset(preset) ? preset : "bell", safeVolume);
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

// 첫 타이머 시작 때 브라우저 알림 권한을 한 번만 자연스럽게 묻기 위한 저장 키.
// 한 번 물었으면 이후에는 사용자가 종료 알림 카드에서 직접 허용 버튼을 누를 때만 묻는다.
export const NOTIFICATION_PROMPT_KEY = "pomodoro.notifyPrompt.v1";

// 사용자가 시작 버튼을 누른(사용자 제스처) 컨텍스트 안에서 호출한다.
// 권한이 아직 결정되지 않았고(default) 이 브라우저에서 한 번도 묻지 않았을 때만 요청한다.
export function requestNotificationPermissionOnFirstStart(): boolean {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return false;
  }
  if (Notification.permission !== "default") return false;
  let alreadyAsked = false;
  try {
    alreadyAsked = window.localStorage.getItem(NOTIFICATION_PROMPT_KEY) === "1";
  } catch {
    alreadyAsked = false;
  }
  if (alreadyAsked) return false;
  try {
    // 요청을 보내기 전에 플래그를 남겨 빠른 연속 클릭에도 한 번만 요청한다.
    window.localStorage.setItem(NOTIFICATION_PROMPT_KEY, "1");
  } catch {
    // 저장할 수 없는 브라우저에서는 이번 클릭에서만 요청한다.
  }
  void requestNotificationPermission();
  return true;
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
