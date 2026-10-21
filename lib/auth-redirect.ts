export const AUTH_NEXT_COOKIE = "bs_auth_next";
export const DEFAULT_AFTER_AUTH = "/create";

export function safeNextPath(value: string | null | undefined) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) {
    return DEFAULT_AFTER_AUTH;
  }
  if (value.startsWith("/api") || value.startsWith("/login") || value.includes("://")) {
    return DEFAULT_AFTER_AUTH;
  }
  return value;
}

export function afterAuthUrl(origin: string, next: string) {
  const path = safeNextPath(next);
  const joiner = path.includes("?") ? "&" : "?";
  return `${origin}${path}${joiner}signedin=1`;
}

export function nextFromCookieHeader(cookieHeader: string | null) {
  if (!cookieHeader) return DEFAULT_AFTER_AUTH;
  const raw = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${AUTH_NEXT_COOKIE}=`))
    ?.slice(AUTH_NEXT_COOKIE.length + 1);
  if (!raw) return DEFAULT_AFTER_AUTH;
  try {
    return safeNextPath(decodeURIComponent(raw));
  } catch {
    return safeNextPath(raw);
  }
}
