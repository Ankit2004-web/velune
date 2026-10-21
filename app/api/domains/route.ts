import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { attachDomain, listDomains } from "@/services/domains";

const bodySchema = z.object({
  birthdayId: z.string().min(1),
  host: z.string().min(3).max(120),
});

export async function GET() {
  try {
    const user = await getOrCreateGuest();
    const domains = await listDomains(user.id);
    return NextResponse.json({
      domains: domains.map((item) => ({
        id: item.id,
        host: item.host,
        status: item.status,
        birthdayId: item.birthdayId,
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await getOrCreateGuest();
    const body = bodySchema.parse(await request.json());
    const domain = await attachDomain({ userId: user.id, birthdayId: body.birthdayId, host: body.host });
    return NextResponse.json({ domain }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
