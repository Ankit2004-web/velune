import { hasMiniGames, type BirthdayConfig, type SceneId } from "@/lib/validation/birthday-config";

export function buildExperienceFlow(config?: BirthdayConfig): SceneId[] {
  const scenes: SceneId[] = ["loading", "welcome"];
  if (config?.interactions.balloonPop !== false) scenes.push("balloon-pop");
  scenes.push("reveal", "cake");
  if (config?.interactions.candles !== false) scenes.push("candles");
  if (config?.interactions.cakeCut !== false) scenes.push("cake-cut");
  if ((config?.gifts.length ?? 0) > 0 || config?.interactions.giftOpening) scenes.push("gift-box");
  scenes.push("memories");
  if ((config?.voiceNotes.length ?? 0) > 0) scenes.push("video-voice");
  if (config && hasMiniGames(config)) scenes.push("mini-game");
  scenes.push("letter", "finale");
  return scenes;
}

export function persistableScenes(config: BirthdayConfig): SceneId[] {
  return buildExperienceFlow(config).filter((scene) => scene !== "loading");
}

export function withSyncedScenes(config: BirthdayConfig): BirthdayConfig {
  return { ...config, enabledScenes: persistableScenes(config) };
}

export function recipientAge(birthDate?: string) {
  if (!birthDate) return null;
  const born = new Date(birthDate);
  if (Number.isNaN(born.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - born.getFullYear();
  const month = now.getMonth() - born.getMonth();
  if (month < 0 || (month === 0 && now.getDate() < born.getDate())) age -= 1;
  return age >= 0 && age < 130 ? age : null;
}
