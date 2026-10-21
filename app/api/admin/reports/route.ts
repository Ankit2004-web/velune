import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { jsonError } from "@/lib/http";
import { listReports, resolveReport } from "@/services/moderation";

const bodySchema = z.object({
  id: z.string().min(1),
  status: z.enum(["resolved", "dismissed"]),
});

export async function GET() {
  try {
    await requireAdmin();
    return NextResponse.json({ reports: await listReports() });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = bodySchema.parse(await request.json());
    const report = await resolveReport(body.id, body.status);
    return NextResponse.json({ report });
  } catch (error) {
    return jsonError(error);
  }
}
