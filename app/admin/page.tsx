import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

const tiles = [
  ["Themes", "/admin/themes"],
  ["Payments", "/admin/payments"],
  ["Flags", "/admin/flags"],
  ["Jobs", "/admin/jobs"],
  ["Storage", "/admin/storage"],
  ["Support", "/admin/support"],
  ["Reports", "/admin/reports"],
  ["Launch", "/admin/launch"],
  ["Status", "/status"],
];

export default async function AdminPage() {
  try {
    await requireAdmin();
  } catch {
    return (
      <PageShell>
        <h1 className="font-display text-4xl text-violet-900">Admin</h1>
        <p className="mt-3 text-[#5C5670]">Admin access required. Sign in with the configured admin email.</p>
        <Link href="/login" className="mt-4 inline-block font-semibold text-primary">
          Sign in
        </Link>
      </PageShell>
    );
  }

  const [users, published, payments, reports] = await Promise.all([
    prisma.user.count(),
    prisma.birthday.count({ where: { status: "PUBLISHED" } }),
    prisma.payment.count(),
    prisma.moderationReport.count({ where: { status: "open" } }),
  ]);

  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Admin</h1>
      <p className="mt-2 text-[#5C5670]">Least-privilege operations for themes, payments, users, and reports.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        <Card>
          <p className="text-sm text-[#6B6280]">Users</p>
          <p className="font-display text-3xl">{users}</p>
        </Card>
        <Card>
          <p className="text-sm text-[#6B6280]">Published</p>
          <p className="font-display text-3xl">{published}</p>
        </Card>
        <Card>
          <p className="text-sm text-[#6B6280]">Payments</p>
          <p className="font-display text-3xl">{payments}</p>
        </Card>
        <Card>
          <p className="text-sm text-[#6B6280]">Open reports</p>
          <p className="font-display text-3xl">{reports}</p>
        </Card>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {tiles.map(([label, href]) => (
          <Link key={label} href={href}>
            <Card>
              <h2 className="font-semibold">{label}</h2>
              <p className="mt-2 text-sm text-[#6B6280]">Open console</p>
            </Card>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
