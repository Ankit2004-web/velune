import { NextResponse } from "next/server";
import { jsonError, toBirthdayDto } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { useTemplate } from "@/services/templates";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    const birthday = await useTemplate(user.id, id);
    return NextResponse.json({ birthday: toBirthdayDto(birthday) }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
