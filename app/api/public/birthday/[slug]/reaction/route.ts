import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { prisma } from "@/lib/db";
import { consumeRateLimit, rateLimitWindows } from "@/lib/rateLimit";
import { isDemoSlug } from "@/lib/slug";

const bodySchema = z.object({
  reaction: z.enum(["heart", "celebrate", "thanks"]),
});

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const forwarded = request.headers.get("x-forwarded-for") ?? "local";
    const limit = consumeRateLimit(`reaction:${slug}:${forwarded}`, rateLimitWindows.reactionsPerMinute);
    if (!limit.ok) {
      return NextResponse.json({ error: "Reaction limit reached" }, { status: 429 });
    }

    const body = bodySchema.parse(await request.json());
    if (isDemoSlug(slug)) {
      return NextResponse.json({ ok: true, demo: true, reaction: body.reaction });
    }

    const birthday = await prisma.birthday.findUnique({ where: { slug } });
    if (!birthday || (birthday.status !== "PUBLISHED" && birthday.status !== "DRAFT")) {
      return NextResponse.json({ error: "Birthday not found" }, { status: 404 });
    }

    const sessionIdHash = createHash("sha256").update(`${slug}:${forwarded}`).digest("hex");
    await prisma.reaction.create({
      data: {
        birthdayId: birthday.id,
        sessionIdHash,
        reaction: body.reaction,
      },
    });
    const { trackEvent } = await import("@/services/analytics");
    await trackEvent("birthday.reacted", { birthdayId: birthday.id, themeId: birthday.themeId ?? undefined });
    return NextResponse.json({ ok: true, reaction: body.reaction });
  } catch (error) {
    return jsonError(error);
  }
}
