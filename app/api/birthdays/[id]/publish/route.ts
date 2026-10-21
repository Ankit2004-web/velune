import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError, toBirthdayDto } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { publishOwned } from "@/services/publishing";

const bodySchema = z.object({
  passcode: z.string().min(4).max(12).optional(),
});

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    const body = bodySchema.parse(await request.json().catch(() => ({})));
    const birthday = await publishOwned(id, user.id, body);
    return NextResponse.json({ birthday: toBirthdayDto(birthday) });
  } catch (error) {
    return jsonError(error);
  }
}
