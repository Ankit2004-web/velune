import { NextResponse } from "next/server";
import { readyPayload } from "@/lib/health";

export const dynamic = "force-dynamic";

export async function GET() {
  const payload = await readyPayload();
  return NextResponse.json(payload, { status: payload.ok ? 200 : 503 });
}
