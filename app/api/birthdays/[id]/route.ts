import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError, toBirthdayDto } from "@/lib/http";
import { AuthorizationError } from "@/lib/permissions";
import { getOrCreateGuest, getSessionUser } from "@/lib/session";
import { birthdayConfigSchema } from "@/lib/validation/birthday-config";
import { archiveOwned, getOwned, updateOwned } from "@/services/birthday";

const patchSchema = z.object({
  configuration: birthdayConfigSchema.optional(),
});

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getSessionUser();
    if (!user) throw new AuthorizationError("Sign in to open this preview");
    const birthday = await getOwned(id, user.id);
    return NextResponse.json({ birthday: toBirthdayDto(birthday) });
  } catch (error) {
    return jsonError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    const body = patchSchema.parse(await request.json());
    const birthday = await updateOwned(id, user.id, body);
    return NextResponse.json({ birthday: toBirthdayDto(birthday) });
  } catch (error) {
    return jsonError(error);
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    const birthday = await archiveOwned(id, user.id);
    return NextResponse.json({ birthday: toBirthdayDto(birthday) });
  } catch (error) {
    return jsonError(error);
  }
}
