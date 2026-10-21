import { isFeatureEnabled } from "@/config/feature-flags";
import { listReadyThemes } from "@/lib/theme/resolver";
import { truncateGraphemes } from "@/lib/i18n";
import type { Relationship } from "@/lib/validation/birthday-config";

export async function draftLetter(input: {
  name: string;
  relationship: Relationship;
  memories: string[];
  tone?: "warm" | "playful" | "formal";
}) {
  if (!isFeatureEnabled("aiLetterAssistant")) {
    throw new Error("AI letter assistant is turned off");
  }
  const local = localLetter(input);
  const remote = await maybeOpenAiLetter(input);
  return {
    draft: truncateGraphemes(remote ?? local, 8000),
    source: remote ? "model" : "local",
    approved: false,
  };
}

export async function suggestTheme(input: {
  relationship: Relationship;
  vibe?: string;
}) {
  if (!isFeatureEnabled("aiThemeComposer")) {
    throw new Error("AI theme composer is turned off");
  }
  const ready = listReadyThemes();
  const vibe = (input.vibe ?? "").toLowerCase();
  const ranked = ready
    .map((theme) => {
      let score = 0;
      const hay = `${theme.slug} ${theme.name} ${theme.visualLanguage}`.toLowerCase();
      if (input.relationship === "partner" && hay.includes("rose")) score += 3;
      if (input.relationship === "friend" && (hay.includes("neon") || hay.includes("pastel"))) score += 2;
      if (input.relationship === "family" && (hay.includes("garden") || hay.includes("carnival") || hay.includes("royal"))) score += 2;
      if (input.relationship === "colleague" && hay.includes("office")) score += 4;
      if (vibe && hay.includes(vibe)) score += 4;
      return { slug: theme.slug, name: theme.name, premium: theme.premium, score, reason: theme.visualLanguage };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  return { suggestions: ranked, approved: false, source: "catalog" as const };
}

function localLetter(input: { name: string; relationship: Relationship; memories: string[]; tone?: "warm" | "playful" | "formal" }) {
  const name = input.name.trim() || "you";
  const memoryLine = input.memories.filter(Boolean).slice(0, 3).join("; ");
  const tone = input.tone ?? "warm";
  if (tone === "playful") {
    return `Happy birthday, ${name}! The cake is waiting, the balloons are judging us, and I still cannot pick a favorite memory${memoryLine ? ` — though ${memoryLine} keep coming back` : ""}. Today is for you. Blow the candles like you mean it.`;
  }
  if (tone === "formal") {
    return `Dear ${name},\n\nWishing you a birthday filled with quiet joy and the people who care for you. ${memoryLine ? `I keep returning to ${memoryLine}.` : "Thank you for the years of kindness."}\n\nWith warm regards`;
  }
  return `Happy birthday, ${name}.\n\nI wanted a private little celebration — not a public post. ${memoryLine ? `I keep thinking about ${memoryLine}.` : "You make ordinary days feel like something to keep."}\n\nI hope this surprise feels like a hug you can open in your own time.`;
}

async function maybeOpenAiLetter(input: { name: string; relationship: string; memories: string[]; tone?: string }) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "Write a short private birthday letter. No hashtags. Under 500 words. The user must approve it before use.",
          },
          {
            role: "user",
            content: `Name: ${input.name}. Relationship: ${input.relationship}. Tone: ${input.tone ?? "warm"}. Memories: ${input.memories.join("; ") || "none"}.`,
          },
        ],
      }),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  }
}
