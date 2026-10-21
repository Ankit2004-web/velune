import { prisma } from "@/lib/db";
import { magicLinkUrl, createMagicToken, hashToken, resolveAdminRole, writeAudit } from "@/lib/auth";

export async function claimGuestDrafts(guestId: string, userId: string) {
  if (guestId === userId) return { birthdays: 0, media: 0 };
  const birthdays = await prisma.birthday.updateMany({
    where: { ownerId: guestId },
    data: { ownerId: userId },
  });
  const media = await prisma.userMedia.updateMany({
    where: { ownerId: guestId },
    data: { ownerId: userId },
  });
  await writeAudit({
    actorId: userId,
    action: "guest.claim",
    resource: "user",
    resourceId: guestId,
    metadata: { birthdays: birthdays.count, media: media.count },
  });
  return { birthdays: birthdays.count, media: media.count };
}

export async function requestMagicLink(email: string, origin?: string) {
  const normalized = email.trim().toLowerCase();
  if (!normalized.includes("@") || normalized.endsWith("@local")) {
    throw new Error("Enter a valid email address");
  }

  await prisma.verificationToken.deleteMany({
    where: { identifier: normalized },
  });

  const { token, hash } = createMagicToken();
  await prisma.verificationToken.create({
    data: {
      identifier: normalized,
      token: hash,
      expires: new Date(Date.now() + 30 * 60 * 1000),
    },
  });

  const verifyUrl = magicLinkUrl(token, origin);
  const emailed = await sendMagicLinkEmail(normalized, verifyUrl);
  return { verifyUrl: emailed && process.env.NODE_ENV === "production" ? undefined : verifyUrl, emailed };
}

async function sendMagicLinkEmail(to: string, verifyUrl: string) {
  const key = process.env.RESEND_API_KEY || process.env.EMAIL_PROVIDER_KEY;
  if (!key) return false;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "Velune <noreply@velune.local>",
        to,
        subject: "Your Velune sign-in link",
        text: `Open this link to sign in: ${verifyUrl}`,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function consumeMagicLink(token: string) {
  const hash = hashToken(token);
  const record = await prisma.verificationToken.findUnique({ where: { token: hash } });
  if (!record || record.expires.getTime() < Date.now()) {
    throw new Error("This sign-in link is invalid or expired");
  }

  await prisma.verificationToken.delete({
    where: { identifier_token: { identifier: record.identifier, token: record.token } },
  });

  return upsertSignedInUser({
    email: record.identifier,
    name: record.identifier.split("@")[0],
    provider: "magic-link",
  });
}

export async function upsertSignedInUser(input: {
  email: string;
  name?: string | null;
  image?: string | null;
  provider: string;
  providerAccountId?: string;
}) {
  const email = input.email.trim().toLowerCase();
  const role = await resolveAdminRole(email);
  const existing = await prisma.user.findUnique({ where: { email } });

  const user = existing
    ? await prisma.user.update({
        where: { id: existing.id },
        data: {
          name: input.name ?? existing.name,
          image: input.image ?? existing.image,
          isGuest: false,
          emailVerified: existing.emailVerified ?? new Date(),
          role,
        },
      })
    : await prisma.user.create({
        data: {
          email,
          name: input.name ?? email.split("@")[0],
          image: input.image ?? undefined,
          isGuest: false,
          plan: "free",
          role,
          emailVerified: new Date(),
        },
      });

  if (input.providerAccountId) {
    await prisma.account.upsert({
      where: {
        provider_providerAccountId: {
          provider: input.provider,
          providerAccountId: input.providerAccountId,
        },
      },
      update: { userId: user.id },
      create: {
        userId: user.id,
        provider: input.provider,
        providerAccountId: input.providerAccountId,
      },
    });
  }

  return user;
}
