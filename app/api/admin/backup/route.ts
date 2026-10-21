import { NextResponse } from "next/server";
import { requireAdmin, writeAudit } from "@/lib/auth";
import { jsonError } from "@/lib/http";
import { enqueueJob } from "@/services/jobs";

export async function POST() {
  try {
    const admin = await requireAdmin();
    const job = await enqueueJob({ type: "backup", userId: admin.id });
    await writeAudit({
      actorId: admin.id,
      action: "backup.create",
      resource: "job",
      resourceId: job.id,
    });
    return NextResponse.json({
      job: {
        id: job.id,
        status: job.status,
        result: job.result ? JSON.parse(job.result) : null,
      },
    });
  } catch (error) {
    return jsonError(error);
  }
}
