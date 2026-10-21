import { listReadyThemes } from "@/lib/theme/resolver";
import { prisma } from "@/lib/db";
import { writeAudit } from "@/lib/auth";
import { assertEntitlements } from "@/lib/entitlements";
import { hashPasscode } from "@/lib/passcode";
import { getOwned, parseConfig } from "@/services/birthday";
import { trackEvent } from "@/services/analytics";
import { withSyncedScenes } from "@/lib/experience-flow";

export function validateForPublish(configuration: unknown) {
  const config = parseConfig(configuration);
  if (!config.recipient.name.trim()) {
    throw new Error("Recipient name is required");
  }
  const theme = listReadyThemes().find((item) => item.slug === config.themeId);
  if (!theme) {
    throw new Error("Choose a ready theme");
  }
  if (!config.letter.content.trim()) {
    throw new Error("Write a birthday letter before publishing");
  }
  return config;
}

export async function publishOwned(
  id: string,
  ownerId: string,
  options: { passcode?: string } = {},
) {
  const birthday = await getOwned(id, ownerId);
  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!owner) throw new Error("User not found");

  const configuration = withSyncedScenes(validateForPublish(birthday.configuration));
  assertEntitlements(owner.plan, configuration);

  if (configuration.privacy.passcodeEnabled && !options.passcode && !birthday.passcodeHash) {
    throw new Error("Set a passcode before publishing a locked birthday");
  }

  const expiresAt = configuration.privacy.expiry ? new Date(configuration.privacy.expiry) : null;
  if (expiresAt && Number.isNaN(expiresAt.getTime())) {
    throw new Error("Expiry must be a valid date");
  }

  const scheduledAt =
    configuration.schedule.enabled && configuration.schedule.scheduledAt
      ? new Date(configuration.schedule.scheduledAt)
      : null;
  if (scheduledAt && Number.isNaN(scheduledAt.getTime())) {
    throw new Error("Choose a valid delivery time");
  }

  const shouldSchedule = Boolean(scheduledAt && scheduledAt.getTime() > Date.now());

  const updated = await prisma.birthday.update({
    where: { id },
    data: {
      status: shouldSchedule ? "SCHEDULED" : "PUBLISHED",
      publishedAt: shouldSchedule ? null : new Date(),
      recipientName: configuration.recipient.name,
      themeId: configuration.themeId,
      configuration,
      expiresAt,
      passcodeHash:
        configuration.privacy.passcodeEnabled && options.passcode
          ? hashPasscode(options.passcode)
          : configuration.privacy.passcodeEnabled
            ? birthday.passcodeHash
            : null,
    },
  });

  if (shouldSchedule && scheduledAt) {
    await prisma.scheduledDelivery.create({
      data: {
        birthdayId: id,
        timezone: configuration.schedule.timezone,
        scheduledAt,
        status: "pending",
      },
    });
  }

  await writeAudit({
    actorId: ownerId,
    action: shouldSchedule ? "birthday.schedule-publish" : "birthday.publish",
    resource: "birthday",
    resourceId: id,
    metadata: { slug: updated.slug },
  });

  await trackEvent("birthday.published", {
    birthdayId: id,
    themeId: configuration.themeId,
    plan: owner.plan,
  });

  return updated;
}
