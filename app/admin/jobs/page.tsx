import { AdminSignIn } from "@/components/admin/admin-gate";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminJobsPage() {
  try {
    await requireAdmin();
  } catch {
    return <AdminSignIn />;
  }

  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40 });

  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Jobs</h1>
      <p className="mt-2 text-sm text-[#6B6280]">Video export and backup jobs. Local environments process the queue immediately.</p>
      <div className="mt-6 space-y-3">
        {jobs.map((job) => (
          <Card key={job.id} className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold">{job.type}</p>
              <p className="text-sm text-[#6B6280]">{job.id}</p>
              {job.error ? <p className="text-sm text-danger">{job.error}</p> : null}
            </div>
            <Badge tone={job.status === "completed" ? "ready" : "stub"}>{job.status}</Badge>
          </Card>
        ))}
        {jobs.length === 0 ? <Card>No jobs yet.</Card> : null}
      </div>
    </PageShell>
  );
}
