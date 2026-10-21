import { describe, expect, it } from "vitest";
import { createDefaultConfig } from "@/lib/default-config";
import { buildExperienceFlow, persistableScenes, recipientAge, withSyncedScenes } from "@/lib/experience-flow";

describe("recipient and scene completeness", () => {
  it("computes age from a birth date", () => {
    expect(recipientAge("2000-01-01")).toBeGreaterThan(20);
    expect(recipientAge("not-a-date")).toBeNull();
  });

  it("syncs enabled scenes when gifts or games are added", () => {
    const config = withSyncedScenes(
      createDefaultConfig({
        interactions: {
          balloonPop: false,
          candles: true,
          cakeCut: true,
          giftOpening: true,
          quiz: true,
          scratchReveal: false,
        },
        gifts: [{ id: "g1", title: "Box", message: "Hi" }],
        games: {
          quiz: { enabled: true, questions: [] },
          memoryMatch: { enabled: false, tiles: ["🎂"] },
          scratchReveal: { enabled: false, message: "" },
          spinWheel: { enabled: false, slices: ["Hug"] },
        },
      }),
    );
    expect(persistableScenes(config)).toContain("gift-box");
    expect(persistableScenes(config)).toContain("mini-game");
    expect(persistableScenes(config)).not.toContain("balloon-pop");
    expect(buildExperienceFlow(config)[0]).toBe("loading");
    expect(config.enabledScenes).toEqual(persistableScenes(config));
  });
});
