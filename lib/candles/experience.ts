export const CANDLE_COUNT = 5;

export const BLOW = {
  threshold: 0.045,
  holdMs: 320,
  smoothing: 0.72,
} as const;

/** Outer candles go out first. The gold center candle is last. */
export const EXTINGUISH_ORDER = [0, 4, 1, 3, 2] as const;

export const FLAME_DIE_MS = 360;
export const EXTINGUISH_START_MS = 680;
export const EXTINGUISH_STAGGER_MS = 460;
export const CELEBRATION_GAP_MS = 520;

export type CandlePhase = "idle" | "listening" | "fallback" | "blowing-out" | "celebration" | "skipped";

export type CandleState = {
  phase: CandlePhase;
  out: boolean[];
};

export type CandleAction =
  | { type: "listen" }
  | { type: "mic-unavailable" }
  | { type: "blow" }
  | { type: "extinguish"; index: number }
  | { type: "celebrate" }
  | { type: "skip" };

export function initialCandleState(): CandleState {
  return { phase: "idle", out: Array.from({ length: CANDLE_COUNT }, () => false) };
}

export function extinguishDelay(index: number) {
  const place = EXTINGUISH_ORDER.indexOf(index as (typeof EXTINGUISH_ORDER)[number]);
  return EXTINGUISH_START_MS + Math.max(0, place) * EXTINGUISH_STAGGER_MS;
}

export function flameDieDelay(index: number) {
  return Math.max(0, extinguishDelay(index) - FLAME_DIE_MS);
}

export function celebrationDelay() {
  return EXTINGUISH_START_MS + EXTINGUISH_ORDER.length * EXTINGUISH_STAGGER_MS + CELEBRATION_GAP_MS;
}

export function smoothLevel(previous: number, sample: number, smoothing: number = BLOW.smoothing) {
  return previous * smoothing + sample * (1 - smoothing);
}

export function rms(samples: ArrayLike<number>) {
  if (samples.length === 0) return 0;
  let sum = 0;
  for (let index = 0; index < samples.length; index += 1) {
    const value = samples[index] ?? 0;
    sum += value * value;
  }
  return Math.sqrt(sum / samples.length);
}

export function isSustainedBlow(level: number, heldMs: number, threshold: number = BLOW.threshold, holdMs: number = BLOW.holdMs) {
  return level >= threshold && heldMs >= holdMs;
}

const finished: CandlePhase[] = ["blowing-out", "celebration", "skipped"];

export function candleReducer(state: CandleState, action: CandleAction): CandleState {
  switch (action.type) {
    case "listen":
      if (state.phase !== "idle") return state;
      return { ...state, phase: "listening" };
    case "mic-unavailable":
      if (state.phase !== "listening") return state;
      return { ...state, phase: "fallback" };
    case "blow":
      if (finished.includes(state.phase)) return state;
      return { ...state, phase: "blowing-out" };
    case "extinguish": {
      if (state.phase !== "blowing-out") return state;
      if (action.index < 0 || action.index >= state.out.length || state.out[action.index]) return state;
      const out = state.out.slice();
      out[action.index] = true;
      return { ...state, out };
    }
    case "celebrate":
      if (state.phase !== "blowing-out") return state;
      return { ...state, phase: "celebration", out: state.out.map(() => true) };
    case "skip":
      if (state.phase === "skipped" || state.phase === "celebration") return state;
      return { ...state, phase: "skipped" };
    default:
      return state;
  }
}
