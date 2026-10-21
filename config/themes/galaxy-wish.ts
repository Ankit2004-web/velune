import type { ThemePack } from "@/lib/validation/theme";

export const galaxyWish: ThemePack = {
  id: "galaxy-wish",
  slug: "galaxy-wish",
  name: "Galaxy Wish",
  status: "ready",
  premium: false,
  version: 1,
  visualLanguage: "Midnight space, stars, nebula gradients",
  palette: {
    background: "#0B1026",
    surface: "#171E3A",
    primary: "#7C5CFF",
    secondary: "#4338CA",
    accent: "#F4C15D",
    text: "#F8F7FF",
    muted: "#C9C4E8",
  },
  typography: {
    display: "Fraunces",
    body: "Inter",
    letterStyle: "serif",
  },
  backgrounds: {
    welcome: "starfield",
    reveal: "nebula-burst",
    letter: "night-parchment",
  },
  decorativeAssets: ["star-balloons", "spark-confetti", "constellations"],
  cakeRecommendations: ["galaxy", "luxury", "classic-layer"],
  particles: {
    type: "stars",
    density: "high",
    reducedMotion: "static-stars",
  },
  sceneTransitions: {
    enter: "scale-fade",
    exit: "fade",
    durationMs: 500,
  },
  envelopeStyle: "star-seal",
  buttons: {
    radius: "lg",
    variant: "nebula",
  },
  musicSuggestions: ["cinematic-night", "soft-synth-wish"],
  reducedMotion: {
    disableParticles: true,
    useCrossfade: true,
  },
};
