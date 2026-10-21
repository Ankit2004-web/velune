import { AdminSignIn } from "@/components/admin/admin-gate";
import { ReportsConsole } from "@/components/admin/reports-console";
import { PageShell } from "@/components/layout/page-shell";
import { requireAdmin } from "@/lib/auth";
import { listReports } from "@/services/moderation";

export const dynamic = "force-dynamic";

export default async function AdminReportsPage() {
  try {
    await requireAdmin();
  } catch {
    return <AdminSignIn />;
  }

  const reports = await listReports();

  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Moderation</h1>
      <p className="mt-2 text-sm text-[#6B6280]">
        Open reports list slug, status, and reason only. Letter text and photos are not loaded here.
      </p>
      <ReportsConsole
        initial={reports.map((item) => ({
          id: item.id,
          reason: item.reason,
          status: item.status,
          slug: item.birthday.slug,
          birthdayStatus: item.birthday.status,
        }))}
      />
    </PageShell>
  );
}
