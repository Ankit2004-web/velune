import { NextResponse } from "next/server";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { queueVideoExport } from "@/services/jobs";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    const job = await queueVideoExport(id, user.id);
    return NextResponse.json({
      job: {
        id: job.id,
        status: job.status,
        result: job.result ? JSON.parse(job.result) : null,
        error: job.error,
      },
    });
  } catch (error) {
    return jsonError(error);
  }
}
