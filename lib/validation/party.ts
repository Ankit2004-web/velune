import { z } from "zod";
import { licenseMetadataSchema } from "./license";

export const partyAssetGroupSchema = z.enum([
  "balloons",
  "confetti",
  "streamers",
  "banners",
  "hats",
  "gifts",
  "flowers",
  "lights",
  "fireworks",
  "disco",
  "stickers",
  "photo-props",
]);

export const partyAssetSchema = z.object({
  id: z.string().min(1),
  group: partyAssetGroupSchema,
  name: z.string().min(1),
  options: z.array(z.string().min(1)).min(1),
  interaction: z.string().min(1),
  premium: z.boolean(),
  compatibleThemes: z.array(z.string().min(1)),
  license: licenseMetadataSchema,
});

export const musicTrackSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  artist: z.string().min(1),
  category: z.enum(["romantic", "playful", "cinematic", "kids", "office"]),
  durationSec: z.number().int().positive(),
  url: z.string().optional(),
  license: licenseMetadataSchema,
});

export const platformAssetSchema = z.object({
  id: z.string().min(1),
  type: z.enum(["illustration", "texture", "icon", "photo", "audio", "font"]),
  category: z.string().min(1),
  publicId: z.string().min(1),
  premium: z.boolean(),
  tags: z.array(z.string()),
  license: licenseMetadataSchema,
});

export type PartyAssetGroup = z.infer<typeof partyAssetGroupSchema>;
export type PartyAsset = z.infer<typeof partyAssetSchema>;
export type MusicTrack = z.infer<typeof musicTrackSchema>;
export type PlatformAsset = z.infer<typeof platformAssetSchema>;
