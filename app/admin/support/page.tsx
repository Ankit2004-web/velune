import { AdminSignIn } from "@/components/admin/admin-gate";
import { SupportLookup } from "@/components/admin/support-lookup";
import { PageShell } from "@/components/layout/page-shell";
import { requireAdmin } from "@/lib/auth";

export default async function AdminSupportPage() {
  try {
    await requireAdmin();
  } catch {
    return <AdminSignIn />;
  }

  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Support</h1>
      <p className="mt-2 text-sm text-[#6B6280]">
        Look up a birthday by slug or id, or an account by email. Letter text and photos are never returned.
      </p>
      <SupportLookup />
    </PageShell>
  );
}
