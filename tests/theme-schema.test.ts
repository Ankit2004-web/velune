import { describe, expect, it } from "vitest";
import { cakeCatalog } from "@/config/cakes/catalog";
import { musicCatalog } from "@/config/music/catalog";
import { partyCatalog } from "@/config/party/catalog";
import { listThemes, mvpThemeSlugs } from "@/config/themes/registry";
import { birthdayConfigSchema } from "@/lib/validation/birthday-config";
import { cakeCatalogItemSchema } from "@/lib/validation/cake";
import { musicTrackSchema, partyAssetSchema } from "@/lib/validation/party";
import { themePackSchema } from "@/lib/validation/theme";

describe("theme packs", () => {
  it("validates every registered theme", () => {
    for (const theme of listThemes()) {
      expect(() => themePackSchema.parse(theme)).not.toThrow();
    }
  });

  it("marks every catalog theme as ready", () => {
    const ready = listThemes().filter((theme) => theme.status === "ready").map((theme) => theme.slug);
    expect(ready).toEqual(listThemes().map((theme) => theme.slug));
    expect(ready).toHaveLength(15);
    expect(mvpThemeSlugs.every((slug) => ready.includes(slug))).toBe(true);
  });

  it("keeps no leftover stubs", () => {
    expect(listThemes().filter((theme) => theme.status === "stub")).toHaveLength(0);
  });
});

describe("catalogs", () => {
  it("validates cakes, party assets, and music licenses", () => {
    cakeCatalog.forEach((item) => cakeCatalogItemSchema.parse(item));
    expect(cakeCatalog).toHaveLength(15);
    expect(new Set(cakeCatalog.map((item) => item.name)).size).toBe(15);
    expect(new Set(cakeCatalog.map((item) => item.description)).size).toBe(15);
    expect(cakeCatalog.every((item) => item.image.startsWith("/cakes/") && item.anime.startsWith("/cakes/anime/") && item.alt.length > 0)).toBe(true);
    partyCatalog.forEach((item) => partyAssetSchema.parse(item));
    musicCatalog.forEach((item) => musicTrackSchema.parse(item));
    expect(musicCatalog.every((track) => track.license.kind === "original")).toBe(true);
  });
});

describe("birthday configuration", () => {
  it("accepts a studio-shaped config object", () => {
    const parsed = birthdayConfigSchema.parse({
      recipient: {
        name: "Aanya",
        showAge: false,
        relationship: "friend",
      },
      themeId: "romantic-rose",
      motionIntensity: "medium",
      cake: cakeCatalog[0].defaultConfig,
      partyAssetIds: ["round-balloons"],
      memories: [],
      letter: { content: "Happy birthday", signature: "Me" },
      audio: { sfxLevel: 40, mutedByDefault: true },
      interactions: {
        balloonPop: true,
        candles: true,
        cakeCut: true,
        giftOpening: false,
        quiz: false,
        scratchReveal: false,
      },
      privacy: {
        passcodeEnabled: false,
        allowDownload: false,
        allowShare: false,
      },
      enabledScenes: ["welcome", "balloon-pop", "reveal", "cake", "candles", "cake-cut", "memories", "letter", "finale"],
    });
    expect(parsed.themeId).toBe("romantic-rose");
  });
});
