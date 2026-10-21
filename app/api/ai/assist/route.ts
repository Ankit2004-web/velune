import { NextResponse } from "next/server";
import { z } from "zod";
import { isFeatureEnabled } from "@/config/feature-flags";
import { jsonError } from "@/lib/http";
import { consumeRateLimit, rateLimitWindows } from "@/lib/rateLimit";
import { getOrCreateGuest } from "@/lib/session";
import { draftLetter, suggestTheme } from "@/services/ai";

const letterSchema = z.object({
  name: z.string().max(60),
  relationship: z.enum(["partner", "friend", "family", "colleague", "other"]),
  memories: z.array(z.string().max(240)).default([]),
  tone: z.enum(["warm", "playful", "formal"]).optional(),
});

const themeSchema = z.object({
  relationship: z.enum(["partner", "friend", "family", "colleague", "other"]),
  vibe: z.string().max(80).optional(),
});

export async function POST(request: Request) {
  try {
    const user = await getOrCreateGuest();
    const limit = consumeRateLimit(`ai:${user.id}`, rateLimitWindows.aiPerMinute);
    if (!limit.ok) {
      return NextResponse.json({ error: "Too many assistant requests. Try shortly." }, { status: 429 });
    }
    const url = new URL(request.url);
    const kind = url.searchParams.get("kind") ?? "letter";
    const body = await request.json();
    if (kind === "theme") {
      if (!isFeatureEnabled("aiThemeComposer")) {
        return NextResponse.json({ error: "Theme composer is turned off" }, { status: 403 });
      }
      const input = themeSchema.parse(body);
      return NextResponse.json(await suggestTheme(input));
    }
    if (!isFeatureEnabled("aiLetterAssistant")) {
      return NextResponse.json({ error: "Letter assistant is turned off" }, { status: 403 });
    }
    const input = letterSchema.parse(body);
    return NextResponse.json(await draftLetter(input));
  } catch (error) {
    return jsonError(error);
  }
}
