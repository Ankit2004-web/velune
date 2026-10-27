import { prisma } from "@/lib/db";
import { createDefaultConfig } from "@/lib/default-config";
import { assertOwner, NotFoundError } from "@/lib/permissions";
import { createShareSlug } from "@/lib/slug";
import { birthdayConfigSchema, type BirthdayConfig } from "@/lib/validation/birthday-config";
import { trackEvent } from "@/services/analytics";

export function parseConfig(value: unknown): BirthdayConfig {
  return birthdayConfigSchema.parse(value);
}

export async function createDraft(ownerId: string) {
  const configuration = createDefaultConfig();
  const birthday = await prisma.birthday.create({
    data: {
      ownerId,
      slug: createShareSlug(),
      recipientName: configuration.recipient.name,
      themeId: configuration.themeId,
      configuration,
      status: "DRAFT",
    },
  });
  await trackEvent("birthday.created", { birthdayId: birthday.id, themeId: configuration.themeId });
  return birthday;
}

export async function listOwned(ownerId: string) {
  return prisma.birthday.findMany({
    where: { ownerId, status: { not: "ARCHIVED" } },
    orderBy: { updatedAt: "desc" },
    include: {
      _count: { select: { views: true, reactions: true } },
      schedules: { orderBy: { scheduledAt: "desc" }, take: 1 },
    },
  });
}

const ownedInclude = {
  _count: { select: { views: true, reactions: true } },
  schedules: { orderBy: { scheduledAt: "desc" as const }, take: 1 },
};

export async function getOwned(id: string, ownerId: string) {
  const birthday = await prisma.birthday.findUnique({
    where: { id },
    include: ownedInclude,
  });
  if (!birthday) throw new NotFoundError("Birthday not found");
  if (birthday.ownerId !== ownerId) {
    const [actor, recordOwner] = await Promise.all([
      prisma.user.findUnique({ where: { id: ownerId } }),
      prisma.user.findUnique({ where: { id: birthday.ownerId } }),
    ]);
    const ownerIsGuest = Boolean(recordOwner?.isGuest || recordOwner?.email.endsWith("@local"));
    if (actor && !actor.isGuest && ownerIsGuest && birthday.status === "DRAFT") {
      await prisma.userMedia.updateMany({
        where: { birthdayId: id, ownerId: birthday.ownerId },
        data: { ownerId },
      });
      return prisma.birthday.update({
        where: { id },
        data: { ownerId },
        include: ownedInclude,
      });
    }
    assertOwner(ownerId, birthday.ownerId);
  }
  return birthday;
}

export async function updateOwned(
  id: string,
  ownerId: string,
  input: { configuration?: BirthdayConfig; recipientName?: string; themeId?: string },
) {
  await getOwned(id, ownerId);
  const configuration = input.configuration ? parseConfig(input.configuration) : undefined;
  return prisma.birthday.update({
    where: { id },
    data: {
      configuration,
      recipientName: input.recipientName ?? configuration?.recipient.name,
      themeId: input.themeId ?? configuration?.themeId,
    },
    include: {
      _count: { select: { views: true, reactions: true } },
      schedules: { orderBy: { scheduledAt: "desc" }, take: 1 },
    },
  });
}

export async function archiveOwned(id: string, ownerId: string) {
  await getOwned(id, ownerId);
  return prisma.birthday.update({
    where: { id },
    data: { status: "ARCHIVED" },
    include: {
      _count: { select: { views: true, reactions: true } },
      schedules: { orderBy: { scheduledAt: "desc" }, take: 1 },
    },
  });
}

export async function duplicateOwned(id: string, ownerId: string) {
  const birthday = await getOwned(id, ownerId);
  const configuration = parseConfig(birthday.configuration);
  return prisma.birthday.create({
    data: {
      ownerId,
      slug: createShareSlug(),
      recipientName: configuration.recipient.name,
      themeId: configuration.themeId,
      configuration,
      status: "DRAFT",
    },
    include: {
      _count: { select: { views: true, reactions: true } },
      schedules: { orderBy: { scheduledAt: "desc" }, take: 1 },
    },
  });
}
