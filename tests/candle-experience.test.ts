import { describe, expect, it } from "vitest";
import { createBlowListener } from "@/lib/candles/blow-listener";
import {
  BLOW,
  CANDLE_COUNT,
  candleReducer,
  celebrationDelay,
  extinguishDelay,
  flameDieDelay,
  initialCandleState,
  isSustainedBlow,
  rms,
  smoothLevel,
} from "@/lib/candles/experience";

describe("candle experience", () => {
  it("starts idle with five lit candles", () => {
    const state = initialCandleState();
    expect(state.phase).toBe("idle");
    expect(state.out).toEqual([false, false, false, false, false]);
    expect(CANDLE_COUNT).toBe(5);
  });

  it("listens, then blows out each candle once and celebrates once", () => {
    let state = candleReducer(initialCandleState(), { type: "listen" });
    expect(state.phase).toBe("listening");
    state = candleReducer(state, { type: "listen" });
    expect(state.phase).toBe("listening");

    state = candleReducer(state, { type: "blow" });
    expect(state.phase).toBe("blowing-out");
    state = candleReducer(state, { type: "blow" });
    expect(state.phase).toBe("blowing-out");

    for (let index = 0; index < CANDLE_COUNT; index += 1) {
      state = candleReducer(state, { type: "extinguish", index });
    }
    state = candleReducer(state, { type: "extinguish", index: 0 });
    expect(state.out.filter(Boolean)).toHaveLength(5);

    state = candleReducer(state, { type: "celebrate" });
    expect(state.phase).toBe("celebration");
    state = candleReducer(state, { type: "celebrate" });
    expect(state.phase).toBe("celebration");
    state = candleReducer(state, { type: "blow" });
    expect(state.phase).toBe("celebration");
  });

  it("ignores a late blow after skip", () => {
    let state = candleReducer(initialCandleState(), { type: "listen" });
    state = candleReducer(state, { type: "skip" });
    expect(state.phase).toBe("skipped");
    state = candleReducer(state, { type: "blow" });
    expect(state.phase).toBe("skipped");
    state = candleReducer(state, { type: "extinguish", index: 2 });
    expect(state.out[2]).toBe(false);
    state = candleReducer(state, { type: "celebrate" });
    expect(state.phase).toBe("skipped");
  });

  it("moves from listening to a tap fallback without starting the blow", () => {
    const state = candleReducer(candleReducer(initialCandleState(), { type: "listen" }), { type: "mic-unavailable" });
    expect(state.phase).toBe("fallback");
    expect(state.out.every((lit) => lit === false)).toBe(true);
    expect(candleReducer(state, { type: "mic-unavailable" }).phase).toBe("fallback");
  });

  it("keeps a blow below the threshold from counting", () => {
    expect(isSustainedBlow(BLOW.threshold - 0.01, 1000)).toBe(false);
    expect(isSustainedBlow(BLOW.threshold, BLOW.holdMs - 1)).toBe(false);
    expect(isSustainedBlow(0.2, BLOW.holdMs)).toBe(true);
    expect(smoothLevel(0, 1, 0.5)).toBe(0.5);
    expect(rms([0.3, -0.3])).toBeCloseTo(0.3);
    expect(extinguishDelay(2)).toBeGreaterThan(extinguishDelay(0));
    expect(celebrationDelay()).toBeGreaterThan(extinguishDelay(2));
    expect(flameDieDelay(0)).toBeLessThan(extinguishDelay(0));
    expect(flameDieDelay(2)).toBeGreaterThan(extinguishDelay(0));
  });
});

describe("blow listener", () => {
  function harness(samples: number) {
    const frames: FrameRequestCallback[] = [];
    const stops: string[] = [];
    let blows = 0;
    let unavailable = 0;
    const listener = createBlowListener(
      {
        onBlow: () => {
          blows += 1;
        },
        onUnavailable: () => {
          unavailable += 1;
        },
      },
      {
        getUserMedia: async () =>
          ({
            getTracks: () => [{ stop: () => stops.push("track") }],
          }) as unknown as MediaStream,
        AudioContext: class {
          state = "running" as AudioContextState;
          resume() {
            return Promise.resolve();
          }
          close() {
            stops.push("context");
            return Promise.resolve();
          }
          createMediaStreamSource() {
            return { connect() {} };
          }
          createAnalyser() {
            return {
              fftSize: 32,
              getFloatTimeDomainData(buffer: Float32Array) {
                buffer.fill(samples);
              },
              connect() {},
            };
          }
        } as unknown as new () => AudioContext,
        requestAnimationFrame(callback) {
          frames.push(callback);
          return frames.length;
        },
        cancelAnimationFrame() {
          stops.push("frame");
        },
      },
    );
    return {
      listener,
      frames,
      stops,
      blows: () => blows,
      unavailable: () => unavailable,
    };
  }

  it("detects one sustained blow and then ignores later samples", async () => {
    const rig = harness(0.5);
    await rig.listener.start();
    rig.frames.shift()?.(1_000);
    expect(rig.blows()).toBe(0);
    rig.frames.shift()?.(1_000 + BLOW.holdMs);
    expect(rig.blows()).toBe(1);
    rig.frames.shift()?.(2_000);
    expect(rig.blows()).toBe(1);
    expect(rig.stops).toContain("track");
  });

  it("reports an unavailable microphone and can be stopped before it starts", async () => {
    let unavailable = 0;
    const denied = createBlowListener(
      { onBlow() {}, onUnavailable: () => { unavailable += 1; } },
      {
        getUserMedia: async () => {
          throw new Error("denied");
        },
        AudioContext: class {} as unknown as new () => AudioContext,
        requestAnimationFrame: () => 1,
        cancelAnimationFrame() {},
      },
    );
    await denied.start();
    expect(unavailable).toBe(1);

    let resolveStream: (stream: MediaStream) => void = () => {};
    const stops: string[] = [];
    let blows = 0;
    const pending = createBlowListener(
      { onBlow: () => { blows += 1; }, onUnavailable() {} },
      {
        getUserMedia: () => new Promise((resolve) => { resolveStream = resolve; }),
        AudioContext: class {} as unknown as new () => AudioContext,
        requestAnimationFrame: () => 1,
        cancelAnimationFrame() {},
      },
    );
    const starting = pending.start();
    pending.stop();
    resolveStream({
      getTracks: () => [{ stop: () => stops.push("track") }],
    } as unknown as MediaStream);
    await starting;
    expect(blows).toBe(0);
    expect(stops).toContain("track");
  });
});
