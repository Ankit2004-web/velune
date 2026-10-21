import { getPlan } from "@/config/plans";
import { isFeatureEnabled } from "@/config/feature-flags";
import { prisma } from "@/lib/db";
import { getOwned } from "@/services/birthday";

export function normalizeHost(host: string) {
  return host.trim().toLowerCase().replace(/\/$/, "").replace(/:\d+$/, "");
}

export async function attachDomain(input: { userId: string; birthdayId: string; host: string }) {
  if (!isFeatureEnabled("customDomain")) throw new Error("Custom domains are turned off");
  const user = await prisma.user.findUnique({ where: { id: input.userId } });
  if (!user || !getPlan(user.plan).customDomain) {
    throw new Error("Custom domains are a Creator Pro entitlement");
  }
  await getOwned(input.birthdayId, input.userId);
  const host = normalizeHost(input.host);
  if (!host.includes(".")) throw new Error("Enter a full hostname");
  return prisma.customDomain.upsert({
    where: { host },
    update: { birthdayId: input.birthdayId, userId: input.userId, status: "active" },
    create: { host, birthdayId: input.birthdayId, userId: input.userId, status: "active" },
  });
}

export async function listDomains(userId: string) {
  return prisma.customDomain.findMany({ where: { userId }, orderBy: { createdAt: "desc" } });
}

export async function resolveHost(host: string) {
  const normalized = normalizeHost(host);
  return prisma.customDomain.findUnique({
    where: { host: normalized },
    include: { birthday: true },
  });
}
