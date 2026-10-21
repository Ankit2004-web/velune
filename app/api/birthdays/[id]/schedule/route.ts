import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError, toBirthdayDto } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { getOwned } from "@/services/birthday";
import { scheduleOwned } from "@/services/schedule";

const bodySchema = z.object({
  scheduledAt: z.string().min(1),
  timezone: z.string().optional(),
});

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    const body = bodySchema.parse(await request.json());
    await scheduleOwned(id, user.id, body);
    const birthday = await getOwned(id, user.id);
    return NextResponse.json({ birthday: toBirthdayDto(birthday) });
  } catch (error) {
    return jsonError(error);
  }
}
