export const limits = {
  cakeMessageChars: 48,
  letterChars: 8000,
  photoMaxMb: 8,
  voiceMaxSec: 60,
  videoMaxSec: 45,
  videoMaxMb: 25,
  balloonCount: { min: 6, max: 10 },
  particleBudget: {
    low: 24,
    medium: 64,
    high: 120,
  },
} as const;
