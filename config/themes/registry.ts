import { themePackSchema, type ThemePack } from "@/lib/validation/theme";
import { romanticRose } from "./romantic-rose";
import { galaxyWish } from "./galaxy-wish";
import { pastelDream } from "./pastel-dream";
import { stubThemes } from "./stubs";

export const themeRegistry: ThemePack[] = [
  romanticRose,
  galaxyWish,
  pastelDream,
  ...stubThemes,
].map((theme) => themePackSchema.parse(theme));

export function listThemes(): ThemePack[] {
  return themeRegistry;
}

export function getThemeBySlug(slug: string): ThemePack | undefined {
  return themeRegistry.find((theme) => theme.slug === slug);
}

export const mvpThemeSlugs = ["romantic-rose", "galaxy-wish", "pastel-dream"] as const;
