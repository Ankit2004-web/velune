import { NextResponse } from "next/server";
import { requestAppUrl } from "@/lib/app-url";
import { jsonError } from "@/lib/http";
import { clearSession } from "@/lib/session";

export async function POST() {
  try {
    await clearSession();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}

export async function GET(request: Request) {
  await clearSession();
  return NextResponse.redirect(`${requestAppUrl(request)}/`);
}
