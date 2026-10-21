import { getPlan } from "@/config/plans";
import { isFeatureEnabled } from "@/config/feature-flags";
import { prisma } from "@/lib/db";
import { createShareSlug } from "@/lib/slug";
import { getOwned, parseConfig } from "@/services/birthday";
import { createDefaultConfig } from "@/lib/default-config";

export async function saveTemplate(ownerId: string, birthdayId: string, name: string) {
  if (!isFeatureEnabled("templates")) throw new Error("Templates are turned off");
  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!owner || !getPlan(owner.plan).templates) {
    throw new Error("Reusable templates are a Creator Pro entitlement");
  }
  const birthday = await getOwned(birthdayId, ownerId);
  const configuration = parseConfig(birthday.configuration);
  return prisma.template.create({
    data: {
      ownerId,
      name: name.trim() || `${configuration.recipient.name || "Untitled"} template`,
      themeId: configuration.themeId,
      configuration,
    },
  });
}

export async function listTemplates(ownerId: string) {
  return prisma.template.findMany({ where: { ownerId }, orderBy: { createdAt: "desc" } });
}

export async function useTemplate(ownerId: string, templateId: string) {
  const template = await prisma.template.findUnique({ where: { id: templateId } });
  if (!template || template.ownerId !== ownerId) {
    throw new Error("Template not found");
  }
  const configuration = parseConfig(template.configuration) ?? createDefaultConfig();
  return prisma.birthday.create({
    data: {
      ownerId,
      slug: createShareSlug(),
      recipientName: configuration.recipient.name,
      themeId: configuration.themeId,
      configuration,
      status: "DRAFT",
    },
  });
}
