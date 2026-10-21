export const colors = {
  violet900: "#2B1559",
  violet700: "#4B2A9C",
  violet600: "#5B32C4",
  indigo600: "#4338CA",
  lavender100: "#F1ECFC",
  rose: "#E8558C",
  gold: "#D7A23B",
  mint: "#2FB08A",
  amber: "#C98A1E",
  danger: "#C23B4B",
  sky: "#2D7FD1",
  ink: "#241F33",
} as const;

export const radii = {
  sm: 6,
  md: 12,
  lg: 18,
  pill: 999,
} as const;

export const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 56, 72] as const;

export const motion = {
  enterMs: 350,
  exitMs: 220,
  celebrationMs: 1100,
  easingEnter: "cubic-bezier(0.16, 1, 0.3, 1)",
  easingExit: "cubic-bezier(0.4, 0, 1, 1)",
} as const;

export const typography = {
  display: "Fraunces",
  sans: "Inter",
  mono: "JetBrains Mono",
} as const;
