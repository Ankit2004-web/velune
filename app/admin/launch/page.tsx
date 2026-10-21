import { AdminSignIn } from "@/components/admin/admin-gate";
import { BackupButton } from "@/components/admin/backup-button";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { launchSummary } from "@/services/launch";

export const dynamic = "force-dynamic";

export default async function AdminLaunchPage() {
  try {
    await requireAdmin();
  } catch {
    return <AdminSignIn />;
  }

  const launch = await launchSummary();

  return (
    <PageShell>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl text-violet-900">Launch checklist</h1>
          <p className="mt-2 text-sm text-[#6B6280]">
            Section 30: empty/error/expired pages, CSP, health, backups, alerts, and privacy-safe analytics.
          </p>
        </div>
        <BackupButton />
      </div>
      <p className="mt-6 font-display text-3xl text-violet-900">
        {launch.passed}/{launch.total} required checks {launch.ready ? "passed" : "still open"}
      </p>
      <div className="mt-6 space-y-3">
        {launch.checks.map((check) => (
          <Card key={check.id} className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold">{check.label}</p>
              {check.detail ? <p className="text-sm text-[#6B6280]">{check.detail}</p> : null}
            </div>
            <Badge tone={check.ok ? "ready" : "stub"}>{check.ok ? "pass" : "todo"}</Badge>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
