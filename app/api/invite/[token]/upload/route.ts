import { NextResponse } from "next/server";
import { jsonError } from "@/lib/http";
import { getInvite } from "@/services/collaboration";
import { saveLocalMedia } from "@/services/media";

export async function POST(request: Request, { params }: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await params;
    const collaborator = await getInvite(token);
    const form = await request.formData();
    const file = form.get("file");
    const kind = String(form.get("kind") || "") === "video" ? "video" : "image";
    if (!(file instanceof File)) throw new Error("Choose a file to upload");
    const media = await saveLocalMedia({
      ownerId: collaborator.birthday.ownerId,
      birthdayId: collaborator.birthdayId,
      file,
      kind,
    });
    return NextResponse.json({ media }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
