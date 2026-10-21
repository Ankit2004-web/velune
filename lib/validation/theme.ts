import { z } from "zod";

export const themeStatusSchema = z.enum(["ready", "stub"]);

export const themePaletteSchema = z.object({
  background: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
  surface: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
  primary: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
  secondary: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
  accent: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
  text: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
  muted: z.string().regex(/^#([0-9A-Fa-f]{6})$/),
});

export const themeTypographySchema = z.object({
  display: z.string().min(1),
  body: z.string().min(1),
  letterStyle: z.enum(["script", "serif", "rounded", "pixel", "clean"]),
});

export const themeParticlesSchema = z.object({
  type: z.enum(["petals", "stars", "confetti", "sparks", "hearts", "none"]),
  density: z.enum(["low", "medium", "high"]),
  reducedMotion: z.string().min(1),
});

export const themeTransitionsSchema = z.object({
  enter: z.string().min(1),
  exit: z.string().min(1),
  durationMs: z.number().int().min(150).max(2000),
});

export const themeButtonsSchema = z.object({
  radius: z.enum(["sm", "md", "lg", "pill"]),
  variant: z.string().min(1),
});

export const themeReducedMotionSchema = z.object({
  disableParticles: z.boolean(),
  useCrossfade: z.boolean(),
});

export const themePackSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  status: themeStatusSchema,
  premium: z.boolean(),
  version: z.number().int().positive(),
  visualLanguage: z.string().min(1),
  palette: themePaletteSchema,
  typography: themeTypographySchema,
  backgrounds: z.object({
    welcome: z.string().min(1),
    reveal: z.string().min(1),
    letter: z.string().min(1),
  }),
  decorativeAssets: z.array(z.string().min(1)).min(1),
  cakeRecommendations: z.array(z.string().min(1)).min(1),
  particles: themeParticlesSchema,
  sceneTransitions: themeTransitionsSchema,
  envelopeStyle: z.string().min(1),
  buttons: themeButtonsSchema,
  musicSuggestions: z.array(z.string().min(1)).min(1),
  reducedMotion: themeReducedMotionSchema,
});

export type ThemePack = z.infer<typeof themePackSchema>;
export type ThemePalette = z.infer<typeof themePaletteSchema>;

export function parseThemePack(input: unknown): ThemePack {
  return themePackSchema.parse(input);
}

export function themeCssVars(palette: ThemePalette): Record<string, string> {
  return {
    "--theme-bg": palette.background,
    "--theme-surface": palette.surface,
    "--theme-primary": palette.primary,
    "--theme-secondary": palette.secondary,
    "--theme-accent": palette.accent,
    "--theme-text": palette.text,
    "--theme-muted": palette.muted,
  };
}
