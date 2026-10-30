import { birthdayUnlockAt } from "@/lib/birthday-unlock";
import { getDemoConfig } from "@/lib/demo-birthday";
import { prisma } from "@/lib/db";
import { sanitizePublicConfig } from "@/lib/sanitize";
import { isDemoSlug } from "@/lib/slug";
import { isExpired, processDueFor } from "@/services/schedule";
import { parseConfig } from "@/services/birthday";

export type PublicBirthdayState = {
  locked: boolean;
  countdown: boolean;
  expired: boolean;
  slug: string;
  recipientName: string;
  themeId: string | null;
  unlocksAt?: string;
  configuration?: ReturnType<typeof sanitizePublicConfig>;
};

export async function loadPublicBirthday(slug: string): Promise<PublicBirthdayState | null> {
  if (isDemoSlug(slug)) {
    const configuration = getDemoConfig(slug);
    if (!configuration) return null;
    return {
      locked: false,
      countdown: false,
      expired: false,
      slug,
      recipientName: configuration.recipient.name,
      themeId: configuration.themeId,
      configuration: sanitizePublicConfig(configuration),
    };
  }

  const existing = await prisma.birthday.findUnique({
    where: { slug },
    include: { schedules: { orderBy: { scheduledAt: "desc" }, take: 1 } },
  });
  if (!existing) return null;

  let birthday = existing;
  if (existing.status === "SCHEDULED" && (await processDueFor(existing.id)) > 0) {
    const refreshed = await prisma.birthday.findUnique({
      where: { slug },
      include: { schedules: { orderBy: { scheduledAt: "desc" }, take: 1 } },
    });
    if (refreshed) birthday = refreshed;
  }

  if (isExpired(birthday.expiresAt)) {
    return {
      locked: false,
      countdown: false,
      expired: true,
      slug,
      recipientName: birthday.recipientName,
      themeId: birthday.themeId,
    };
  }

  if (birthday.status === "SCHEDULED") {
    return {
      locked: false,
      countdown: true,
      expired: false,
      slug,
      recipientName: birthday.recipientName,
      themeId: birthday.themeId,
      unlocksAt: birthday.schedules[0]?.scheduledAt.toISOString(),
    };
  }

  if (birthday.status !== "PUBLISHED" && birthday.status !== "DRAFT") return null;

  const published = parseConfig(birthday.configuration);
  const opensAt = birthdayUnlockAt(published.recipient.birthDate, published.schedule.timezone);
  if (opensAt) {
    return {
      locked: false,
      countdown: true,
      expired: false,
      slug,
      recipientName: birthday.recipientName,
      themeId: birthday.themeId,
      unlocksAt: opensAt.toISOString(),
    };
  }

  if (birthday.passcodeHash) {
    return {
      locked: true,
      countdown: false,
      expired: false,
      slug,
      recipientName: birthday.recipientName,
      themeId: birthday.themeId,
    };
  }

  return {
    locked: false,
    countdown: false,
    expired: false,
    slug,
    recipientName: birthday.recipientName,
    themeId: birthday.themeId,
    configuration: sanitizePublicConfig(parseConfig(birthday.configuration)),
  };
}
