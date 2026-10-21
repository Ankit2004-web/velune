import { getPlan } from "@/config/plans";
import { getThemeBySlug } from "@/config/themes/registry";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";

export function assertEntitlements(planId: string, config: BirthdayConfig) {
  const plan = getPlan(planId);
  if (config.memories.length > plan.photos) {
    throw new Error(`Your plan allows ${plan.photos} photos. Upgrade to add more.`);
  }
  if (config.privacy.passcodeEnabled && !plan.passcode) {
    throw new Error("Passcode protection is a Premium entitlement");
  }
  if (config.schedule.enabled && !plan.scheduling) {
    throw new Error("Scheduled delivery is a Premium entitlement");
  }
  if (config.voiceNotes.length > 0 && !plan.voiceNotes) {
    throw new Error("Voice notes are a Premium entitlement");
  }
  if (config.gifts.length > 0 && !plan.giftBoxes) {
    throw new Error("Gift boxes are a Premium entitlement");
  }
  if (config.memories.some((memory) => memory.kind === "video") && !plan.videoMemories) {
    throw new Error("Video memories are a Premium entitlement");
  }
  if (config.branding.enabled && !plan.customBranding) {
    throw new Error("Custom branding is a Creator Pro entitlement");
  }
  const theme = getThemeBySlug(config.themeId);
  if (theme?.premium && !plan.premiumThemes) {
    throw new Error("That theme is Premium. Upgrade to publish it.");
  }
}
