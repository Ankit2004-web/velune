import { NextResponse } from "next/server";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { saveLocalMedia } from "@/services/media";

export async function POST(request: Request) {
  try {
    const user = await getOrCreateGuest();
    const form = await request.formData();
    const file = form.get("file");
    const birthdayId = String(form.get("birthdayId") || "") || undefined;
    const requested = String(form.get("kind") || "");
    const kind = requested === "audio" ? "audio" : requested === "video" ? "video" : "image";
    if (!(file instanceof File)) {
      throw new Error(kind === "audio" ? "Choose a voice note to upload" : kind === "video" ? "Choose a video to upload" : "Choose a photo to upload");
    }
    const media = await saveLocalMedia({ ownerId: user.id, birthdayId, file, kind });
    return NextResponse.json({ media }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
