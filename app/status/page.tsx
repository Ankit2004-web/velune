import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { healthPayload, readyPayload } from "@/lib/health";
import { launchSummary } from "@/services/launch";

export const dynamic = "force-dynamic";

export default async function StatusPage() {
  const [health, ready, launch] = await Promise.all([healthPayload(), readyPayload(), launchSummary()]);

  return (
    <PageShell>
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rose">Status</p>
      <h1 className="mt-2 font-display text-4xl text-violet-900">Velune is {launch.ready ? "launch-ready" : "warming up"}</h1>
      <p className="mt-3 max-w-2xl text-[#5C5670]">
        Public health, readiness, and the Section 30 launch checklist. No private letter or photo content is shown here.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-[#6B6280]">Health</p>
          <p className="font-display text-3xl">{health.ok ? "OK" : "Down"}</p>
        </Card>
        <Card>
          <p className="text-sm text-[#6B6280]">Ready</p>
          <p className="font-display text-3xl">{ready.ok ? "OK" : "Wait"}</p>
        </Card>
        <Card>
          <p className="text-sm text-[#6B6280]">Checklist</p>
          <p className="font-display text-3xl">
            {launch.passed}/{launch.total}
          </p>
        </Card>
      </div>
      <div className="mt-8 space-y-3">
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
