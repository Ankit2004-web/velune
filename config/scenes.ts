import type { SceneId } from "@/lib/validation/birthday-config";

export const recipientScenes: { id: SceneId; label: string; required: boolean }[] = [
  { id: "loading", label: "Loading", required: true },
  { id: "welcome", label: "Welcome", required: true },
  { id: "balloon-pop", label: "Balloon pop", required: true },
  { id: "reveal", label: "Reveal", required: true },
  { id: "cake", label: "Cake", required: true },
  { id: "candles", label: "Candles", required: true },
  { id: "cake-cut", label: "Cake cut", required: true },
  { id: "gift-box", label: "Gift box", required: false },
  { id: "memories", label: "Memories", required: true },
  { id: "video-voice", label: "Video / voice", required: false },
  { id: "letter", label: "Letter", required: true },
  { id: "mini-game", label: "Mini-game", required: false },
  { id: "finale", label: "Finale", required: true },
];
