import { getPlan } from "@/config/plans";
import { prisma } from "@/lib/db";
import { writeAudit } from "@/lib/auth";
import { getOwned, parseConfig } from "@/services/birthday";

export async function scheduleOwned(
  id: string,
  ownerId: string,
  input: { scheduledAt: string; timezone?: string },
) {
  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!owner) throw new Error("User not found");
  if (!getPlan(owner.plan).scheduling) {
    throw new Error("Scheduled delivery is a Premium entitlement");
  }

  const when = new Date(input.scheduledAt);
  if (Number.isNaN(when.getTime())) {
    throw new Error("Choose a valid delivery time");
  }

  const birthday = await getOwned(id, ownerId);
  const configuration = parseConfig(birthday.configuration);
  configuration.schedule = {
    enabled: true,
    scheduledAt: when.toISOString(),
    timezone: input.timezone ?? configuration.schedule.timezone ?? "Asia/Kolkata",
  };

  const updated = await prisma.birthday.update({
    where: { id },
    data: {
      configuration,
      status: birthday.status === "PUBLISHED" && when.getTime() > Date.now() ? "SCHEDULED" : birthday.status,
    },
  });

  await prisma.scheduledDelivery.create({
    data: {
      birthdayId: id,
      timezone: configuration.schedule.timezone,
      scheduledAt: when,
      status: "pending",
    },
  });

  await writeAudit({
    actorId: ownerId,
    action: "birthday.schedule",
    resource: "birthday",
    resourceId: id,
    metadata: { scheduledAt: when.toISOString() },
  });

  return updated;
}

export async function processDueSchedules(now = new Date()) {
  const due = await prisma.scheduledDelivery.findMany({
    where: {
      status: "pending",
      scheduledAt: { lte: now },
    },
  });

  for (const item of due) {
    await prisma.birthday.update({
      where: { id: item.birthdayId },
      data: {
        status: "PUBLISHED",
        publishedAt: now,
      },
    });
    await prisma.scheduledDelivery.update({
      where: { id: item.id },
      data: { status: "sent" },
    });
  }

  return due.length;
}

export async function processDueFor(birthdayId: string, now = new Date()) {
  const due = await prisma.scheduledDelivery.findMany({
    where: {
      birthdayId,
      status: "pending",
      scheduledAt: { lte: now },
    },
  });

  if (due.length === 0) return 0;

  await prisma.birthday.update({
    where: { id: birthdayId },
    data: {
      status: "PUBLISHED",
      publishedAt: now,
    },
  });

  for (const item of due) {
    await prisma.scheduledDelivery.update({
      where: { id: item.id },
      data: { status: "sent" },
    });
  }

  return due.length;
}

export function isExpired(expiresAt: Date | null, now = new Date()) {
  return Boolean(expiresAt && expiresAt.getTime() < now.getTime());
}
