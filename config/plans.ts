export const plans = {
  free: {
    id: "free",
    name: "Free",
    photos: 5,
    branding: true,
    premiumThemes: false,
    passcode: false,
    scheduling: false,
    voiceNotes: false,
    giftBoxes: false,
    videoMemories: false,
    collaboration: false,
    miniGames: true,
    aiAssist: true,
    templates: false,
    customBranding: false,
    videoExport: false,
    customDomain: false,
    amountPaise: 0,
    currency: "INR",
  },
  premiumBirthday: {
    id: "premium-birthday",
    name: "Premium Birthday",
    photos: 30,
    branding: false,
    premiumThemes: true,
    passcode: true,
    scheduling: true,
    voiceNotes: true,
    giftBoxes: true,
    videoMemories: true,
    collaboration: true,
    miniGames: true,
    aiAssist: true,
    templates: false,
    customBranding: false,
    videoExport: false,
    customDomain: false,
    amountPaise: 19900,
    currency: "INR",
  },
  creatorPro: {
    id: "creator-pro",
    name: "Creator Pro",
    photos: 200,
    branding: false,
    premiumThemes: true,
    passcode: true,
    scheduling: true,
    voiceNotes: true,
    giftBoxes: true,
    videoMemories: true,
    collaboration: true,
    miniGames: true,
    aiAssist: true,
    templates: true,
    customBranding: true,
    videoExport: true,
    customDomain: true,
    amountPaise: 79900,
    currency: "INR",
  },
} as const;

export const addons = {
  extraStorage: {
    id: "extra-storage",
    name: "Extra storage",
    amountPaise: 9900,
    currency: "INR",
  },
} as const;

export type PlanId = keyof typeof plans;

export function getPlan(planId: string) {
  if (planId === "premium-birthday" || planId === "premium") return plans.premiumBirthday;
  if (planId === "creator-pro") return plans.creatorPro;
  return plans.free;
}

export function formatPlanPrice(planId: string) {
  const plan = getPlan(planId);
  if (plan.amountPaise === 0) return "Free";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: plan.currency,
    maximumFractionDigits: 0,
  }).format(plan.amountPaise / 100);
}
