import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/http";
import { launchSummary } from "@/services/launch";

export async function GET() {
  try {
    await requireAdmin();
    return NextResponse.json(await launchSummary());
  } catch (error) {
    return jsonError(error);
  }
}
