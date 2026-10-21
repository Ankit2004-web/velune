import { createHash, randomBytes } from "crypto";
import type { User } from "@prisma/client";
import { appUrl } from "@/lib/app-url";
import { prisma } from "@/lib/db";
import { AuthorizationError } from "@/lib/permissions";
import { getSessionUser } from "@/lib/session";

export function isAdmin(user: Pick<User, "role" | "email">) {
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  return user.role === "ADMIN" || (Boolean(adminEmail) && user.email.toLowerCase() === adminEmail);
}

export function isSignedIn(user: Pick<User, "isGuest">) {
  return !user.isGuest;
}

export function googleAuthEnabled() {
  return Boolean(process.env.GOOGLE_CLIENT_ID?.trim() && process.env.GOOGLE_CLIENT_SECRET?.trim());
}

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export function createMagicToken() {
  const token = randomBytes(32).toString("hex");
  return { token, hash: hashToken(token) };
}

export function magicLinkUrl(token: string, origin = appUrl()) {
  return `${origin.replace(/\/$/, "")}/api/auth/verify?token=${token}`;
}

export async function getCurrentUser() {
  const user = await getSessionUser();
  if (!user) throw new AuthorizationError("Not authenticated");
  return user;
}

export async function requireSignedIn() {
  const user = await getCurrentUser();
  if (user.isGuest) throw new AuthorizationError("Sign in to continue");
  return user;
}

export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user || !isAdmin(user)) {
    throw new AuthorizationError("Admin access required");
  }
  return user;
}

export async function resolveAdminRole(email: string, currentRole = "USER") {
  if (currentRole === "ADMIN") return "ADMIN";
  const adminEmail = process.env.ADMIN_EMAIL?.toLowerCase();
  if (adminEmail && email.toLowerCase() === adminEmail) return "ADMIN";
  return currentRole;
}

export async function writeAudit(input: {
  actorId?: string | null;
  action: string;
  resource: string;
  resourceId: string;
  metadata?: Record<string, string | number | boolean | null>;
}) {
  await prisma.auditLog.create({
    data: {
      actorId: input.actorId ?? null,
      action: input.action,
      resource: input.resource,
      resourceId: input.resourceId,
      metadata: input.metadata ? JSON.stringify(input.metadata) : null,
    },
  });
}
