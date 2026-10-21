import { NextResponse } from "next/server";
import { jsonError } from "@/lib/http";
import { loadPublicBirthday } from "@/services/public-birthday";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    const payload = await loadPublicBirthday(slug);
    if (!payload) {
      return NextResponse.json({ error: "Birthday not found" }, { status: 404 });
    }
    if (payload.expired) {
      return NextResponse.json({ error: "This birthday has expired", ...payload }, { status: 410 });
    }
    return NextResponse.json(payload);
  } catch (error) {
    return jsonError(error);
  }
}
