import { prisma } from "@/lib/db";

export async function healthPayload() {
  return {
    ok: true,
    service: "birthday-surprise",
    time: new Date().toISOString(),
  };
}

export async function readyPayload() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { ok: true, database: true, time: new Date().toISOString() };
  } catch {
    return { ok: false, database: false, time: new Date().toISOString() };
  }
}
