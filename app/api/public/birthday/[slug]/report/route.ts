import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { reportBirthday } from "@/services/moderation";

const bodySchema = z.object({
  reason: z.string().max(240).optional(),
});

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const body = bodySchema.parse(await request.json().catch(() => ({})));
    const report = await reportBirthday(slug, body.reason ?? "reported");
    return NextResponse.json({ ok: true, id: report.id });
  } catch (error) {
    return jsonError(error);
  }
}
