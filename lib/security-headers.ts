export const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.mzstatic.com",
  "media-src 'self' blob: https://*.mzstatic.com https://audio-ssl.itunes.apple.com",
  "connect-src 'self'",
  "font-src 'self' data:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

export const securityHeaders: { key: string; value: string }[] = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
];

export function isAppHost(host: string | null) {
  if (!host) return true;
  const name = host.replace(/:\d+$/, "").toLowerCase();
  const app = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000")
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    ?.replace(/:\d+$/, "")
    .toLowerCase();
  return (
    name === "localhost" ||
    name === "127.0.0.1" ||
    name === app ||
    name.endsWith(".localhost")
  );
}
