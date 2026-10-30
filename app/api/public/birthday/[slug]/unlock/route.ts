import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { prisma } from "@/lib/db";
import { consumeRateLimit, rateLimitWindows } from "@/lib/rateLimit";
import { verifyPasscode } from "@/lib/passcode";
import { sanitizePublicConfig } from "@/lib/sanitize";
import { parseConfig } from "@/services/birthday";
import { isExpired, processDueFor } from "@/services/schedule";

const bodySchema = z.object({
  passcode: z.string().min(1).max(12),
});

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const limit = consumeRateLimit(`unlock:${slug}`, rateLimitWindows.unlockAttemptsPerMinute);
    if (!limit.ok) {
      return NextResponse.json({ error: "Too many attempts. Try again shortly." }, { status: 429 });
    }

    const existing = await prisma.birthday.findUnique({ where: { slug } });
    if (!existing) {
      return NextResponse.json({ error: "Birthday not found" }, { status: 404 });
    }
    await processDueFor(existing.id);
    const birthday = await prisma.birthday.findUnique({ where: { slug } });
    if (!birthday || !birthday.passcodeHash) {
      return NextResponse.json({ error: "Birthday not found" }, { status: 404 });
    }
    if (isExpired(birthday.expiresAt)) {
      return NextResponse.json({ error: "This birthday has expired" }, { status: 410 });
    }
    if (birthday.status === "SCHEDULED") {
      return NextResponse.json({ error: "This birthday is not live yet" }, { status: 403 });
    }
    if (birthday.status !== "PUBLISHED" && birthday.status !== "DRAFT") {
      return NextResponse.json({ error: "Birthday not found" }, { status: 404 });
    }

    const body = bodySchema.parse(await request.json());
    if (!verifyPasscode(body.passcode, birthday.passcodeHash)) {
      return NextResponse.json({ error: "Incorrect passcode" }, { status: 401 });
    }

    return NextResponse.json({
      locked: false,
      slug,
      recipientName: birthday.recipientName,
      themeId: birthday.themeId,
      configuration: sanitizePublicConfig(parseConfig(birthday.configuration)),
    });
  } catch (error) {
    return jsonError(error);
  }
}
