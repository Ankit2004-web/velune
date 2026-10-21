import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/http";
import { lookupSupport } from "@/services/support";

export async function GET(request: Request) {
  try {
    await requireAdmin();
    const query = new URL(request.url).searchParams.get("q") ?? "";
    const result = await lookupSupport(query);
    return NextResponse.json({ result });
  } catch (error) {
    return jsonError(error);
  }
}
