import { createHash } from "crypto";

export type ExperimentVariant = "a" | "b";

export function experimentVariant(experiment: string, userId: string): ExperimentVariant {
  const digest = createHash("sha256").update(`${experiment}:${userId}`).digest();
  return digest[0]! % 2 === 0 ? "a" : "b";
}

export function letterAssistantCta(variant: ExperimentVariant) {
  return variant === "b" ? "Draft a warmer letter" : "Suggest a letter";
}
