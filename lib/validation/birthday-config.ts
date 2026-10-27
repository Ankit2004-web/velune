import { z } from "zod";
import { cakeConfigSchema } from "./cake";

export const relationshipSchema = z.enum([
  "partner",
  "friend",
  "family",
  "colleague",
  "other",
]);

export const sceneIdSchema = z.enum([
  "loading",
  "welcome",
  "balloon-pop",
  "reveal",
  "cake",
  "candles",
  "cake-cut",
  "gift-box",
  "memories",
  "video-voice",
  "letter",
  "mini-game",
  "finale",
]);

export const giftSchema = z.object({
  id: z.string(),
  title: z.string().max(80),
  message: z.string().max(400),
  url: z.string().optional(),
});

export const voiceNoteSchema = z.object({
  id: z.string(),
  title: z.string().max(80),
  url: z.string(),
  transcript: z.string().max(2000).optional(),
});

export const accessibilitySchema = z.object({
  reducedMotion: z.boolean().default(false),
  lowEffects: z.boolean().default(false),
  textSize: z.enum(["s", "m", "l"]).default("m"),
  highContrast: z.boolean().default(false),
});

export const scheduleSchema = z.object({
  enabled: z.boolean().default(false),
  scheduledAt: z.string().optional(),
  timezone: z.string().default("Asia/Kolkata"),
});

export const quizQuestionSchema = z.object({
  id: z.string(),
  prompt: z.string().max(160),
  options: z.array(z.string().max(80)).min(2).max(4),
  answerIndex: z.number().int().min(0).max(3),
});

export const gamesSchema = z.object({
  quiz: z
    .object({
      enabled: z.boolean().default(false),
      questions: z.array(quizQuestionSchema).default([]),
    })
    .default({ enabled: false, questions: [] }),
  memoryMatch: z
    .object({
      enabled: z.boolean().default(false),
      tiles: z.array(z.string().max(24)).default(["🎂", "🎈", "💌", "⭐"]),
    })
    .default({ enabled: false, tiles: ["🎂", "🎈", "💌", "⭐"] }),
  scratchReveal: z
    .object({
      enabled: z.boolean().default(false),
      message: z.string().max(120).default(""),
    })
    .default({ enabled: false, message: "" }),
  spinWheel: z
    .object({
      enabled: z.boolean().default(false),
      slices: z.array(z.string().max(40)).default(["Hug", "Cake", "Dance", "Wish"]),
    })
    .default({ enabled: false, slices: ["Hug", "Cake", "Dance", "Wish"] }),
});

export const birthdayConfigSchema = z.object({
  recipient: z.object({
    name: z.string().max(60),
    nickname: z.string().max(40).optional(),
    birthDate: z.string().optional(),
    showAge: z.boolean(),
    pronouns: z.string().max(20).optional(),
    relationship: relationshipSchema,
  }),
  themeId: z.string().min(1),
  locale: z.enum(["en", "hi"]).default("en"),
  motionIntensity: z.enum(["low", "medium", "high"]),
  cake: cakeConfigSchema,
  partyAssetIds: z.array(z.string()),
  balloonCount: z.number().int().min(6).max(10).default(8),
  memories: z.array(
    z.object({
      id: z.string(),
      title: z.string().max(80),
      caption: z.string().max(240),
      date: z.string().optional(),
      mediaId: z.string().optional(),
      url: z.string().optional(),
      kind: z.enum(["photo", "video"]).default("photo"),
      posterUrl: z.string().optional(),
    }),
  ),
  gifts: z.array(giftSchema).default([]),
  voiceNotes: z.array(voiceNoteSchema).default([]),
  letter: z.object({
    content: z.string().max(8000),
    signature: z.string().max(80),
  }),
  candleLook: z.string().max(40).optional(),
  audio: z.object({
    trackId: z.string().optional(),
    songTitle: z.string().max(160).optional(),
    songArtist: z.string().max(160).optional(),
    songArt: z.string().max(500).optional(),
    songPreview: z.string().max(500).optional(),
    sfxLevel: z.number().min(0).max(100),
    mutedByDefault: z.boolean(),
  }),
  interactions: z.object({
    balloonPop: z.boolean(),
    candles: z.boolean(),
    cakeCut: z.boolean(),
    giftOpening: z.boolean(),
    quiz: z.boolean(),
    scratchReveal: z.boolean(),
  }),
  games: gamesSchema.default({
    quiz: { enabled: false, questions: [] },
    memoryMatch: { enabled: false, tiles: ["🎂", "🎈", "💌", "⭐"] },
    scratchReveal: { enabled: false, message: "" },
    spinWheel: { enabled: false, slices: ["Hug", "Cake", "Dance", "Wish"] },
  }),
  privacy: z.object({
    passcodeEnabled: z.boolean(),
    expiry: z.string().optional(),
    allowDownload: z.boolean(),
    allowShare: z.boolean(),
  }),
  accessibility: accessibilitySchema.default({
    reducedMotion: false,
    lowEffects: false,
    textSize: "m",
    highContrast: false,
  }),
  performanceMode: z.enum(["auto", "high", "low"]).default("auto"),
  schedule: scheduleSchema.default({
    enabled: false,
    timezone: "Asia/Kolkata",
  }),
  branding: z
    .object({
      enabled: z.boolean().default(false),
      studioName: z.string().max(60).optional(),
      logoUrl: z.string().optional(),
      primaryColor: z.string().regex(/^#([0-9A-Fa-f]{6})$/).optional(),
      accentColor: z.string().regex(/^#([0-9A-Fa-f]{6})$/).optional(),
      hidePlatformMark: z.boolean().default(false),
    })
    .default({
      enabled: false,
      hidePlatformMark: false,
    }),
  enabledScenes: z.array(sceneIdSchema),
});

export type BirthdayConfig = z.infer<typeof birthdayConfigSchema>;
export type SceneId = z.infer<typeof sceneIdSchema>;
export type Relationship = z.infer<typeof relationshipSchema>;
export type GiftBox = z.infer<typeof giftSchema>;
export type VoiceNote = z.infer<typeof voiceNoteSchema>;

export function hasMiniGames(config: BirthdayConfig) {
  return (
    config.games.quiz.enabled ||
    config.games.memoryMatch.enabled ||
    config.games.scratchReveal.enabled ||
    config.games.spinWheel.enabled ||
    config.interactions.quiz ||
    config.interactions.scratchReveal
  );
}
