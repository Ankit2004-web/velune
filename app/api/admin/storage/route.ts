import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/http";
import { storageOverview } from "@/services/storage";

export async function GET() {
  try {
    await requireAdmin();
    return NextResponse.json(await storageOverview());
  } catch (error) {
    return jsonError(error);
  }
}
