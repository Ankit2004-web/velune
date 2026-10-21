import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { jsonError } from "@/lib/http";
import { processDueJobs, processJob } from "@/services/jobs";

const bodySchema = z.object({
  action: z.enum(["process", "retry"]),
  jobId: z.string().optional(),
});

export async function GET() {
  try {
    await requireAdmin();
    const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 50 });
    return NextResponse.json({ jobs });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const body = bodySchema.parse(await request.json().catch(() => ({ action: "process" })));
    if (body.action === "retry" && body.jobId) {
      await prisma.job.update({ where: { id: body.jobId }, data: { status: "queued", error: null } });
      const job = await processJob(body.jobId);
      return NextResponse.json({ job });
    }
    const processed = await processDueJobs();
    return NextResponse.json({ processed });
  } catch (error) {
    return jsonError(error);
  }
}
