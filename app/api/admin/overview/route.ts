import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { jsonError } from "@/lib/http";

export async function GET() {
  try {
    await requireAdmin();
    const [users, birthdays, payments, reports] = await Promise.all([
      prisma.user.count(),
      prisma.birthday.groupBy({ by: ["status"], _count: { _all: true } }),
      prisma.payment.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
      prisma.moderationReport.findMany({
        where: { status: "open" },
        orderBy: { createdAt: "desc" },
        take: 20,
      }),
    ]);

    return NextResponse.json({
      users,
      birthdays: Object.fromEntries(birthdays.map((row) => [row.status, row._count._all])),
      payments,
      reports,
    });
  } catch (error) {
    return jsonError(error);
  }
}
