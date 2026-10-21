import { NextResponse } from "next/server";
import { shareUrl } from "@/lib/app-url";
import { jsonError } from "@/lib/http";
import { qrSvg } from "@/lib/qr";
import { getOrCreateGuest } from "@/lib/session";
import { getOwned } from "@/services/birthday";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    const birthday = await getOwned(id, user.id);
    const svg = qrSvg(shareUrl(birthday.slug));
    return new NextResponse(svg, {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return jsonError(error);
  }
}
