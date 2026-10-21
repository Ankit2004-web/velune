import { NextResponse } from "next/server";
import { jsonError, toBirthdayDto } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { createDraft, listOwned } from "@/services/birthday";

export async function GET() {
  try {
    const user = await getOrCreateGuest();
    const birthdays = await listOwned(user.id);
    return NextResponse.json({ birthdays: birthdays.map(toBirthdayDto) });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST() {
  try {
    const user = await getOrCreateGuest();
    const birthday = await createDraft(user.id);
    return NextResponse.json({ birthday: toBirthdayDto(birthday) }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
