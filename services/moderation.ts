import { prisma } from "@/lib/db";
import { NotFoundError } from "@/lib/permissions";

export async function reportBirthday(slug: string, reason: string) {
  const birthday = await prisma.birthday.findUnique({ where: { slug } });
  if (!birthday || birthday.status !== "PUBLISHED") {
    throw new NotFoundError("Birthday not found");
  }
  return prisma.moderationReport.create({
    data: {
      birthdayId: birthday.id,
      reason: reason.trim().slice(0, 240) || "unspecified",
      status: "open",
    },
  });
}

export async function listReports() {
  return prisma.moderationReport.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      birthday: { select: { id: true, slug: true, status: true, recipientName: true } },
    },
  });
}

export async function resolveReport(id: string, status: "resolved" | "dismissed") {
  return prisma.moderationReport.update({
    where: { id },
    data: { status },
  });
}
