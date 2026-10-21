import { parseThemePack, themeCssVars, type ThemePack } from "@/lib/validation/theme";
import { getThemeBySlug, listThemes } from "@/config/themes/registry";

export function resolveTheme(slug: string): ThemePack {
  const pack = getThemeBySlug(slug);
  if (!pack) {
    throw new Error(`Unknown theme: ${slug}`);
  }
  return parseThemePack(pack);
}

export function resolveThemeStyles(slug: string): Record<string, string> {
  return themeCssVars(resolveTheme(slug).palette);
}

export function listReadyThemes(): ThemePack[] {
  return listThemes().filter((theme) => theme.status === "ready");
}
