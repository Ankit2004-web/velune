import { NextResponse } from "next/server";
import { healthPayload } from "@/lib/health";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await healthPayload());
}
