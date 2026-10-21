import type { ThemePack } from "@/lib/validation/theme";

export const romanticRose: ThemePack = {
  id: "romantic-rose",
  slug: "romantic-rose",
  name: "Romantic Rose",
  status: "ready",
  premium: false,
  version: 1,
  visualLanguage: "Rose/pink, soft glow, elegant script accents",
  palette: {
    background: "#2B1559",
    surface: "#3D1F6E",
    primary: "#E8558C",
    secondary: "#5B32C4",
    accent: "#D7A23B",
    text: "#FFFFFF",
    muted: "#F1ECFC",
  },
  typography: {
    display: "Fraunces",
    body: "Inter",
    letterStyle: "script",
  },
  backgrounds: {
    welcome: "radial-rose-glow",
    reveal: "petal-wash",
    letter: "parchment-rose",
  },
  decorativeAssets: ["rose-petals", "hearts", "fairy-lights"],
  cakeRecommendations: ["heart", "strawberry", "floral"],
  particles: {
    type: "petals",
    density: "medium",
    reducedMotion: "static-petals",
  },
  sceneTransitions: {
    enter: "fade-up",
    exit: "fade",
    durationMs: 450,
  },
  envelopeStyle: "wax-seal-rose",
  buttons: {
    radius: "pill",
    variant: "rose-glow",
  },
  musicSuggestions: ["soft-piano-rose", "warm-strings"],
  reducedMotion: {
    disableParticles: true,
    useCrossfade: true,
  },
};
