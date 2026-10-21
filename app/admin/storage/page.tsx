import { AdminSignIn } from "@/components/admin/admin-gate";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { storageOverview } from "@/services/storage";

export const dynamic = "force-dynamic";

export default async function AdminStoragePage() {
  try {
    await requireAdmin();
  } catch {
    return <AdminSignIn />;
  }

  const storage = await storageOverview();

  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Storage</h1>
      <p className="mt-2 text-sm text-[#6B6280]">Local uploads, export storyboards, and database backups.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[storage.uploads, storage.exports, storage.backups].map((folder) => (
          <Card key={folder.path}>
            <p className="text-sm text-[#6B6280]">{folder.path}</p>
            <p className="font-display text-3xl">{folder.count}</p>
            <p className="text-sm text-[#6B6280]">{Math.round(folder.bytes / 1024)} KB</p>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
