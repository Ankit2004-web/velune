import { NextResponse } from "next/server";
import { listFeatureFlags } from "@/config/feature-flags";
import { requireAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/http";

export async function GET() {
  try {
    await requireAdmin();
    return NextResponse.json({ flags: listFeatureFlags() });
  } catch (error) {
    return jsonError(error);
  }
}
