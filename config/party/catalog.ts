import { originalPlatformLicense } from "@/lib/validation/license";
import { partyAssetSchema, type PartyAsset } from "@/lib/validation/party";

const items: PartyAsset[] = [
  {
    id: "round-balloons",
    group: "balloons",
    name: "Round balloons",
    options: ["round", "heart", "star", "metallic", "pastel"],
    interaction: "Float, sway, tap-pop, particle burst",
    premium: false,
    compatibleThemes: ["romantic-rose", "galaxy-wish", "pastel-dream"],
    license: originalPlatformLicense,
  },
  {
    id: "paper-confetti",
    group: "confetti",
    name: "Party paper",
    options: ["rectangles", "circles", "hearts", "stars", "petals"],
    interaction: "Burst, fall, swirl; density adapts to device",
    premium: false,
    compatibleThemes: ["romantic-rose", "galaxy-wish", "pastel-dream"],
    license: originalPlatformLicense,
  },
  {
    id: "name-banner",
    group: "banners",
    name: "Name banner",
    options: ["Happy Birthday", "custom name", "pennant flags"],
    interaction: "Slide/fade entrance",
    premium: false,
    compatibleThemes: ["romantic-rose", "galaxy-wish", "pastel-dream"],
    license: originalPlatformLicense,
  },
  {
    id: "gift-box",
    group: "gifts",
    name: "Gift box",
    options: ["box", "bag", "envelope"],
    interaction: "Tap to open and reveal a message or photo",
    premium: false,
    compatibleThemes: ["romantic-rose", "pastel-dream"],
    license: originalPlatformLicense,
  },
  {
    id: "fairy-lights",
    group: "lights",
    name: "Fairy lights",
    options: ["fairy lights", "bulbs", "neon sign"],
    interaction: "Glow/pulse with reduced-motion fallback",
    premium: false,
    compatibleThemes: ["romantic-rose", "galaxy-wish"],
    license: originalPlatformLicense,
  },
];

export const partyCatalog = items.map((item) => partyAssetSchema.parse(item));
