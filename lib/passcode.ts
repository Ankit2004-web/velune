import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

export function hashPasscode(passcode: string) {
  const salt = randomBytes(16);
  const hash = scryptSync(passcode, salt, 64);
  return `${salt.toString("hex")}:${hash.toString("hex")}`;
}

export function verifyPasscode(passcode: string, stored: string) {
  const [saltHex, hashHex] = stored.split(":");
  if (!saltHex || !hashHex) return false;
  const next = scryptSync(passcode, Buffer.from(saltHex, "hex"), 64);
  const current = Buffer.from(hashHex, "hex");
  if (next.length !== current.length) return false;
  return timingSafeEqual(next, current);
}
