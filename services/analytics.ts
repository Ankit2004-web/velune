import { prisma } from "@/lib/db";

const allowedEvents = new Set([
  "birthday.created",
  "birthday.published",
  "birthday.viewed",
  "birthday.reacted",
  "checkout.started",
  "checkout.completed",
  "export.queued",
  "export.completed",
]);

export async function trackEvent(
  name: string,
  input: { birthdayId?: string; themeId?: string; plan?: string } = {},
) {
  if (!allowedEvents.has(name)) return;
  await prisma.analyticsEvent.create({
    data: {
      name,
      birthdayId: input.birthdayId,
      themeId: input.themeId,
      plan: input.plan,
    },
  });
}

export async function analyticsSummary(ownerId?: string) {
  const created = await prisma.birthday.count({
    where: ownerId ? { ownerId } : undefined,
  });
  const published = await prisma.birthday.count({
    where: { status: "PUBLISHED", ...(ownerId ? { ownerId } : {}) },
  });
  const views = await prisma.birthdayView.count({
    where: ownerId ? { birthday: { ownerId } } : undefined,
  });
  const reactions = await prisma.reaction.count({
    where: ownerId ? { birthday: { ownerId } } : undefined,
  });
  const themeRows = await prisma.birthday.groupBy({
    by: ["themeId"],
    where: { themeId: { not: null }, ...(ownerId ? { ownerId } : {}) },
    _count: { _all: true },
  });

  return {
    created,
    published,
    views,
    reactions,
    publishConversion: created === 0 ? 0 : Number((published / created).toFixed(3)),
    themes: themeRows.map((row) => ({ themeId: row.themeId, count: row._count._all })),
    funnel: {
      created,
      published,
      viewed: views,
      reacted: reactions,
    },
  };
}

export function assertNoPrivateAnalytics(payload: Record<string, unknown>) {
  const blocked = ["letter", "content", "photo", "caption", "passcode", "url"];
  for (const key of blocked) {
    if (key in payload) {
      throw new Error("Analytics must not collect private birthday content");
    }
  }
}
