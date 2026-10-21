import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { listFeatureFlags } from "@/config/feature-flags";
import { requireAdmin } from "@/lib/auth";

export default async function AdminFlagsPage() {
  try {
    await requireAdmin();
  } catch {
    return (
      <PageShell>
        <p>Admin access required.</p>
        <Link href="/login" className="font-semibold text-primary">Sign in</Link>
      </PageShell>
    );
  }

  const flags = listFeatureFlags();

  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Feature flags</h1>
      <p className="mt-2 text-sm text-[#6B6280]">
        Defaults live in configuration. Override with the FEATURE_FLAGS env JSON. A/B variants hash the user id.
      </p>
      <div className="mt-6 space-y-3">
        {flags.map((flag) => (
          <Card key={flag.id} className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{flag.id}</p>
              {flag.overridden ? <p className="text-sm text-[#6B6280]">Env override</p> : null}
            </div>
            <Badge tone={flag.enabled ? "ready" : "stub"}>{flag.enabled ? "on" : "off"}</Badge>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
