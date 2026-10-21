export const featureFlags = {
  aiLetterAssistant: true,
  aiThemeComposer: true,
  collaboration: true,
  miniGames: true,
  videoMemories: true,
  pwa: true,
  videoExport: true,
  customDomain: true,
  templates: true,
  analytics: true,
  auth: true,
  payments: true,
  scheduling: true,
  voiceNotes: true,
  giftBoxes: true,
  qrCodes: true,
  localization: true,
} as const;

export type FeatureFlag = keyof typeof featureFlags;

function envOverrides(): Partial<Record<FeatureFlag, boolean>> {
  const raw = process.env.FEATURE_FLAGS;
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const next: Partial<Record<FeatureFlag, boolean>> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (key in featureFlags && typeof value === "boolean") {
        next[key as FeatureFlag] = value;
      }
    }
    return next;
  } catch {
    return {};
  }
}

export function isFeatureEnabled(flag: FeatureFlag) {
  const overrides = envOverrides();
  return overrides[flag] ?? featureFlags[flag];
}

export function listFeatureFlags() {
  const overrides = envOverrides();
  return (Object.keys(featureFlags) as FeatureFlag[]).map((id) => ({
    id,
    enabled: overrides[id] ?? featureFlags[id],
    overridden: id in overrides,
  }));
}
