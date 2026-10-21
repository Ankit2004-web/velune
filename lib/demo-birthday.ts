import { createDefaultConfig } from "@/lib/default-config";
import { listReadyThemes } from "@/lib/theme/resolver";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";

export function getDemoConfig(slug: string): BirthdayConfig | null {
  const themeSlug = slug.replace(/^demo-/, "");
  const theme = listReadyThemes().find((item) => item.slug === themeSlug);
  if (!theme) return null;

  return createDefaultConfig({
    recipient: {
      name: "Aanya",
      nickname: "Aan",
      showAge: false,
      relationship: "friend",
    },
    themeId: theme.slug,
    letter: {
      content: "Happy birthday. This demo uses a ready theme pack and never stores personal photos.",
      signature: "Velune",
    },
    interactions: {
      balloonPop: true,
      candles: true,
      cakeCut: true,
      giftOpening: true,
      quiz: false,
      scratchReveal: false,
    },
    gifts: [
      { id: "demo-gift-1", title: "A wish", message: "May this year be kinder than the last." },
      { id: "demo-gift-2", title: "A plan", message: "Coffee on Sunday. My treat." },
    ],
    memories: [
      {
        id: "demo-1",
        title: "The picnic",
        caption: "Still thinking about that sunset.",
        date: "2024",
        kind: "photo" as const,
      },
      {
        id: "demo-2",
        title: "First trip",
        caption: "You packed snacks for everyone.",
        date: "2025",
        kind: "photo" as const,
      },
    ],
  });
}
