import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { analyticsSummary, assertNoPrivateAnalytics, trackEvent } from "@/services/analytics";

const bodySchema = z.object({
  name: z.string().min(1).max(80),
  birthdayId: z.string().optional(),
  themeId: z.string().optional(),
  plan: z.string().optional(),
});

export async function GET() {
  try {
    const user = await getOrCreateGuest();
    const summary = await analyticsSummary(isAdmin(user) ? undefined : user.id);
    return NextResponse.json({ analytics: summary });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    const raw = (await request.json()) as Record<string, unknown>;
    assertNoPrivateAnalytics(raw);
    const body = bodySchema.parse(raw);
    await trackEvent(body.name, {
      birthdayId: body.birthdayId,
      themeId: body.themeId,
      plan: body.plan,
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
