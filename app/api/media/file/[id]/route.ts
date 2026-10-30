import { NextResponse } from "next/server";
import { readStoredMedia } from "@/services/media";

export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const media = await readStoredMedia(id);
  if (!media) return new NextResponse("Not found", { status: 404 });
  return new NextResponse(new Uint8Array(media.body), {
    headers: {
      "Content-Type": media.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
