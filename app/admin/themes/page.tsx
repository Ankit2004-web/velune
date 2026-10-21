import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { listThemes } from "@/config/themes/registry";
import { requireAdmin } from "@/lib/auth";
import Link from "next/link";

export default async function AdminThemesPage() {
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

  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Theme catalog</h1>
      <div className="mt-6 space-y-3">
        {listThemes().map((theme) => (
          <Card key={theme.id} className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">{theme.name}</h2>
              <p className="text-sm text-[#6B6280]">
                v{theme.version} · {theme.slug} · {theme.premium ? "Premium" : "Free"}
              </p>
            </div>
            <Badge tone={theme.status === "ready" ? "ready" : "stub"}>{theme.status}</Badge>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
