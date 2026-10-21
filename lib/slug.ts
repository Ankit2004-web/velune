import { randomBytes } from "crypto";

export function createShareSlug() {
  return randomBytes(18).toString("base64url");
}

export function isDemoSlug(slug: string) {
  return slug.startsWith("demo-");
}
