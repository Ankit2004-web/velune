import { randomBytes } from "crypto";
import { getPlan } from "@/config/plans";
import { isFeatureEnabled } from "@/config/feature-flags";
import { appUrl } from "@/lib/app-url";
import { prisma } from "@/lib/db";
import { writeAudit } from "@/lib/auth";
import { AuthorizationError, NotFoundError } from "@/lib/permissions";
import { getOwned, parseConfig } from "@/services/birthday";

export function inviteUrl(token: string) {
  return `${appUrl()}/invite/${token}`;
}

export async function inviteCollaborator(input: {
  birthdayId: string;
  ownerId: string;
  email: string;
  name?: string;
}) {
  if (!isFeatureEnabled("collaboration")) {
    throw new Error("Collaboration is turned off");
  }
  const owner = await prisma.user.findUnique({ where: { id: input.ownerId } });
  if (!owner || !getPlan(owner.plan).collaboration) {
    throw new Error("Collaboration is a Premium entitlement");
  }
  await getOwned(input.birthdayId, input.ownerId);
  const email = input.email.trim().toLowerCase();
  if (!email.includes("@")) throw new Error("Enter a valid email");

  const token = randomBytes(24).toString("base64url");
  const collaborator = await prisma.collaborator.create({
    data: {
      birthdayId: input.birthdayId,
      email,
      name: input.name,
      inviteToken: token,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    },
  });
  await writeAudit({
    actorId: input.ownerId,
    action: "collaborator.invite",
    resource: "birthday",
    resourceId: input.birthdayId,
    metadata: { email },
  });
  return { collaborator, inviteUrl: inviteUrl(token) };
}

export async function listCollaborators(birthdayId: string, ownerId: string) {
  await getOwned(birthdayId, ownerId);
  return prisma.collaborator.findMany({
    where: { birthdayId },
    include: { contributions: { orderBy: { createdAt: "desc" } } },
    orderBy: { createdAt: "desc" },
  });
}

export async function getInvite(token: string) {
  const collaborator = await prisma.collaborator.findUnique({
    where: { inviteToken: token },
    include: { birthday: true },
  });
  if (!collaborator) throw new NotFoundError("Invite not found");
  if (collaborator.status === "revoked" || collaborator.expiresAt.getTime() < Date.now()) {
    throw new AuthorizationError("This invite has expired");
  }
  return collaborator;
}

export async function submitContribution(input: {
  token: string;
  kind: "memory" | "message";
  title?: string;
  caption?: string;
  url?: string;
  posterUrl?: string;
  message?: string;
  name?: string;
}) {
  const collaborator = await getInvite(input.token);
  if (collaborator.status === "invited") {
    await prisma.collaborator.update({
      where: { id: collaborator.id },
      data: { status: "accepted", name: input.name ?? collaborator.name },
    });
  }

  const payload = JSON.stringify({
    title: input.title ?? "A memory",
    caption: input.caption ?? "",
    url: input.url,
    posterUrl: input.posterUrl,
    kind: input.url?.match(/\.(mp4|webm|mov)$/i) ? "video" : "photo",
    message: input.message ?? "",
    name: input.name ?? collaborator.name ?? collaborator.email,
  });

  return prisma.contribution.create({
    data: {
      birthdayId: collaborator.birthdayId,
      collaboratorId: collaborator.id,
      kind: input.kind,
      payload,
      status: "pending",
    },
  });
}

export async function reviewContribution(input: {
  birthdayId: string;
  ownerId: string;
  contributionId: string;
  decision: "approved" | "rejected";
}) {
  await getOwned(input.birthdayId, input.ownerId);
  const contribution = await prisma.contribution.findUnique({
    where: { id: input.contributionId },
    include: { collaborator: true },
  });
  if (!contribution || contribution.birthdayId !== input.birthdayId) {
    throw new NotFoundError("Contribution not found");
  }
  if (contribution.status !== "pending") {
    throw new Error("This contribution was already reviewed");
  }

  if (input.decision === "approved") {
    const birthday = await prisma.birthday.findUnique({ where: { id: input.birthdayId } });
    if (!birthday) throw new NotFoundError("Birthday not found");
    const configuration = parseConfig(birthday.configuration);
    const payload = JSON.parse(contribution.payload) as {
      title?: string;
      caption?: string;
      url?: string;
      posterUrl?: string;
      kind?: "photo" | "video";
      message?: string;
      name?: string;
    };
    if (contribution.kind === "memory") {
      configuration.memories = [
        ...configuration.memories,
        {
          id: contribution.id,
          title: payload.title || "A memory",
          caption: payload.caption || "",
          url: payload.url,
          posterUrl: payload.posterUrl,
          kind: payload.kind ?? "photo",
        },
      ];
    } else if (payload.message) {
      const attribution = payload.name ? `\n\n— ${payload.name}` : "";
      configuration.letter.content = `${configuration.letter.content}${configuration.letter.content ? "\n\n" : ""}${payload.message}${attribution}`.slice(0, 8000);
    }
    await prisma.birthday.update({
      where: { id: input.birthdayId },
      data: { configuration },
    });
  }

  return prisma.contribution.update({
    where: { id: contribution.id },
    data: { status: input.decision },
  });
}
