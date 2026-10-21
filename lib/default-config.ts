import { cakeCatalog } from "@/config/cakes/catalog";
import {
  birthdayConfigSchema,
  type BirthdayConfig,
} from "@/lib/validation/birthday-config";

export const requiredScenes = [
  "welcome",
  "balloon-pop",
  "reveal",
  "cake",
  "candles",
  "cake-cut",
  "memories",
  "letter",
  "finale",
] as const;

export function createDefaultConfig(overrides: Partial<BirthdayConfig> = {}): BirthdayConfig {
  const cake = cakeCatalog[0];
  if (!cake) {
    throw new Error("Cake catalog is empty");
  }

  return birthdayConfigSchema.parse({
    recipient: {
      name: "",
      showAge: false,
      relationship: "friend",
    },
    themeId: "romantic-rose",
    motionIntensity: "medium",
    cake: cake.defaultConfig,
    balloonCount: 8,
    partyAssetIds: ["round-balloons", "paper-confetti", "name-banner"],
    memories: [],
    gifts: [],
    voiceNotes: [],
    locale: "en",
    letter: { content: "", signature: "" },
    audio: {
      trackId: "soft-piano-rose",
      sfxLevel: 40,
      mutedByDefault: false,
    },
    interactions: {
      balloonPop: true,
      candles: true,
      cakeCut: true,
      giftOpening: false,
      quiz: false,
      scratchReveal: false,
    },
    games: {
      quiz: { enabled: false, questions: [] },
      memoryMatch: { enabled: false, tiles: ["🎂", "🎈", "💌", "⭐"] },
      scratchReveal: { enabled: false, message: "" },
      spinWheel: { enabled: false, slices: ["Hug", "Cake", "Dance", "Wish"] },
    },
    privacy: {
      passcodeEnabled: false,
      allowDownload: false,
      allowShare: true,
    },
    accessibility: {
      reducedMotion: false,
      lowEffects: false,
      textSize: "m",
      highContrast: false,
    },
    performanceMode: "auto",
    schedule: {
      enabled: false,
      timezone: "Asia/Kolkata",
    },
    branding: {
      enabled: false,
      hidePlatformMark: false,
    },
    enabledScenes: [...requiredScenes],
    ...overrides,
  });
}
