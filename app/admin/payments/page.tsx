import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatPlanPrice } from "@/config/plans";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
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

  const payments = await prisma.payment.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: { user: true },
  });

  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Payments</h1>
      <div className="mt-6 space-y-3">
        {payments.map((payment) => (
          <Card key={payment.id} className="flex items-center justify-between">
            <div>
              <p className="font-semibold">{payment.planId}</p>
              <p className="text-sm text-[#6B6280]">
                {payment.user.email} · {formatPlanPrice(payment.planId)} · {payment.provider}
              </p>
            </div>
            <Badge tone={payment.status === "paid" ? "ready" : "stub"}>{payment.status}</Badge>
          </Card>
        ))}
        {payments.length === 0 ? (
          <Card>
            <p className="font-semibold">No orders yet</p>
            <p className="mt-2 text-sm text-[#6B6280]">Local simulation and Razorpay webhooks both land here.</p>
          </Card>
        ) : null}
      </div>
    </PageShell>
  );
}
