import { NextResponse } from "next/server";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { deleteOwnedMedia } from "@/services/media";

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    await deleteOwnedMedia(id, user.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
