import { NextResponse } from "next/server";
import { getOrCreateGuest } from "@/lib/session";

export async function POST() {
  await getOrCreateGuest();
  return NextResponse.json({
    mode: process.env.CLOUDINARY_CLOUD_NAME ? "cloudinary" : "local",
    uploadUrl: "/api/media/upload",
  });
}
