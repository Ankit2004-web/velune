import { originalPlatformLicense } from "@/lib/validation/license";
import { musicTrackSchema, type MusicTrack } from "@/lib/validation/party";

const items: MusicTrack[] = [
  {
    id: "soft-piano-rose",
    title: "Soft Piano Rose",
    artist: "Velune Originals",
    category: "romantic",
    durationSec: 96,
    license: originalPlatformLicense,
  },
  {
    id: "cinematic-night",
    title: "Cinematic Night",
    artist: "Velune Originals",
    category: "cinematic",
    durationSec: 110,
    license: originalPlatformLicense,
  },
  {
    id: "playful-ukulele",
    title: "Playful Ukulele",
    artist: "Velune Originals",
    category: "playful",
    durationSec: 88,
    license: originalPlatformLicense,
  },
];

export const musicCatalog = items.map((item) => musicTrackSchema.parse(item));
