import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

const COOKIE = "bs_session";

function secret() {
  return process.env.AUTH_SECRET || "birthday-surprise-phase1-local";
}

export function signSession(userId: string) {
  const hmac = createHmac("sha256", secret()).update(userId).digest("hex");
  return `${userId}.${hmac}`;
}

export function verifySession(value: string | undefined) {
  if (!value || !value.includes(".")) return null;
  const [userId, hmac] = value.split(".");
  if (!userId || !hmac) return null;
  const expected = createHmac("sha256", secret()).update(userId).digest("hex");
  const a = Buffer.from(hmac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  return userId;
}

export async function getSessionUser() {
  const store = await cookies();
  const userId = verifySession(store.get(COOKIE)?.value);
  if (!userId) return null;
  return prisma.user.findUnique({ where: { id: userId } });
}

export async function setSessionUser(userId: string) {
  const store = await cookies();
  store.set(COOKIE, signSession(userId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

export async function clearSession() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function getOrCreateGuest() {
  const existing = await getSessionUser();
  if (existing) return existing;

  const created = await prisma.user.create({
    data: {
      email: `guest-${crypto.randomUUID()}@local`,
      name: "Guest creator",
      isGuest: true,
      plan: "free",
    },
  });

  await setSessionUser(created.id);
  return created;
}

export async function getActor() {
  return getOrCreateGuest();
}
