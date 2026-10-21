import type { ThemePack } from "@/lib/validation/theme";

export const pastelDream: ThemePack = {
  id: "pastel-dream",
  slug: "pastel-dream",
  name: "Pastel Dream",
  status: "ready",
  premium: false,
  version: 1,
  visualLanguage: "Soft pastel blocks and clouds",
  palette: {
    background: "#F4E9FF",
    surface: "#FFFFFF",
    primary: "#7C6BFF",
    secondary: "#E8558C",
    accent: "#F2B5D4",
    text: "#241F33",
    muted: "#6B6280",
  },
  typography: {
    display: "Fraunces",
    body: "Inter",
    letterStyle: "rounded",
  },
  backgrounds: {
    welcome: "cloud-wash",
    reveal: "candy-blocks",
    letter: "soft-card",
  },
  decorativeAssets: ["cloud-balloons", "paper-stars", "pastel-streamers"],
  cakeRecommendations: ["rainbow", "cupcake-tower", "classic-layer"],
  particles: {
    type: "confetti",
    density: "low",
    reducedMotion: "static-stars",
  },
  sceneTransitions: {
    enter: "soft-rise",
    exit: "fade",
    durationMs: 380,
  },
  envelopeStyle: "pastel-flap",
  buttons: {
    radius: "pill",
    variant: "pastel",
  },
  musicSuggestions: ["playful-ukulele", "gentle-bells"],
  reducedMotion: {
    disableParticles: true,
    useCrossfade: true,
  },
};
