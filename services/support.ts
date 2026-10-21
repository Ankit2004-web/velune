import { prisma } from "@/lib/db";

export async function lookupSupport(query: string) {
  const value = query.trim();
  if (!value) throw new Error("Enter a slug, id, or email");

  const birthday = await prisma.birthday.findFirst({
    where: {
      OR: [{ id: value }, { slug: value }, { recipientName: value }],
    },
    include: {
      owner: { select: { id: true, email: true, plan: true, isGuest: true } },
      _count: { select: { views: true, reactions: true, reports: true } },
    },
  });

  if (birthday) {
    return {
      type: "birthday" as const,
      id: birthday.id,
      slug: birthday.slug,
      status: birthday.status,
      themeId: birthday.themeId,
      recipientName: birthday.recipientName,
      publishedAt: birthday.publishedAt,
      expiresAt: birthday.expiresAt,
      views: birthday._count.views,
      reactions: birthday._count.reactions,
      reports: birthday._count.reports,
      owner: {
        id: birthday.owner.id,
        email: birthday.owner.isGuest ? null : birthday.owner.email,
        plan: birthday.owner.plan,
      },
    };
  }

  const user = await prisma.user.findFirst({
    where: { email: value.toLowerCase() },
    include: { _count: { select: { birthdays: true, payments: true } } },
  });
  if (!user) throw new Error("No matching birthday or account");

  return {
    type: "user" as const,
    id: user.id,
    email: user.isGuest ? null : user.email,
    plan: user.plan,
    role: user.role,
    birthdays: user._count.birthdays,
    payments: user._count.payments,
  };
}
