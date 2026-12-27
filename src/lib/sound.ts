/**
 * Subtle retro Web Audio synthesizer for Frillion gameplay feedback.
 * Zero external audio files required; gracefully no-ops when muted or unavailable.
 */

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationMs: number,
  type: OscillatorType = "square",
  gainPeak = 0.04,
  delayMs = 0,
): void {
  const ctx = getContext();
  if (!ctx) return;

  const start = ctx.currentTime + delayMs / 1000;
  const end = start + durationMs / 1000;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainPeak, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(end + 0.02);
}

export function playSfx(
  kind: "select" | "start" | "tick" | "correct" | "rare" | "deep-cut" | "incorrect" | "expired" | "complete",
  enabled: boolean,
): void {
  if (!enabled) return;

  switch (kind) {
    case "select":
      playTone(440, 48, "square", 0.025);
      break;
    case "start":
      playTone(330, 65, "square", 0.032, 0);
      playTone(440, 65, "square", 0.032, 65);
      playTone(660, 120, "square", 0.035, 130);
      break;
    case "tick":
      playTone(760, 32, "square", 0.014);
      break;
    case "correct":
      playTone(523.25, 70, "square", 0.03, 0);
      playTone(659.25, 110, "square", 0.032, 65);
      break;
    case "rare":
      playTone(523.25, 70, "square", 0.032, 0);
      playTone(659.25, 70, "square", 0.032, 60);
      playTone(783.99, 130, "triangle", 0.045, 120);
      break;
    case "deep-cut":
      playTone(523.25, 65, "square", 0.032, 0);
      playTone(659.25, 65, "square", 0.032, 55);
      playTone(783.99, 65, "square", 0.032, 110);
      playTone(1046.5, 220, "triangle", 0.05, 165);
      break;
    case "incorrect":
      playTone(220, 110, "sawtooth", 0.025, 0);
      playTone(165, 160, "sawtooth", 0.025, 95);
      break;
    case "expired":
      playTone(280, 90, "square", 0.024, 0);
      playTone(210, 90, "square", 0.024, 85);
      playTone(150, 180, "square", 0.024, 170);
      break;
    case "complete":
      playTone(392, 80, "square", 0.03, 0);
      playTone(523.25, 80, "square", 0.03, 80);
      playTone(659.25, 80, "square", 0.032, 160);
      playTone(783.99, 220, "triangle", 0.045, 240);
      break;
  }
}
