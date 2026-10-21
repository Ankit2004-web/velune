import { createHmac, randomBytes } from "crypto";
import { appUrl, requestAppUrl } from "@/lib/app-url";

const STATE_COOKIE = "bs_oauth";

function secret() {
  return process.env.AUTH_SECRET || "birthday-surprise-phase1-local";
}

function googleClientId() {
  return process.env.GOOGLE_CLIENT_ID?.trim() || "";
}

function googleClientSecret() {
  return process.env.GOOGLE_CLIENT_SECRET?.trim() || "";
}

export function googleRedirectUri(origin?: string) {
  return `${(origin || appUrl()).replace(/\/$/, "")}/api/auth/callback/google`;
}

export function createOAuthState(redirectUri: string) {
  const nonce = randomBytes(16).toString("hex");
  const encodedUri = Buffer.from(redirectUri).toString("base64url");
  const payload = `${nonce}.${encodedUri}`;
  const hmac = createHmac("sha256", secret()).update(payload).digest("hex");
  return { nonce, cookieValue: `${payload}.${hmac}` };
}

export function readOAuthRedirectUri(cookieValue: string | undefined, state: string | null) {
  if (!cookieValue || !state) return null;
  const [nonce, encodedUri, hmac] = cookieValue.split(".");
  if (!nonce || !encodedUri || !hmac || nonce !== state) return null;
  const expected = createHmac("sha256", secret()).update(`${nonce}.${encodedUri}`).digest("hex");
  if (hmac !== expected) return null;
  try {
    const redirectUri = Buffer.from(encodedUri, "base64url").toString("utf8");
    return redirectUri.startsWith("http") ? redirectUri : null;
  } catch {
    return null;
  }
}

export function verifyOAuthState(cookieValue: string | undefined, state: string | null) {
  return Boolean(readOAuthRedirectUri(cookieValue, state));
}

export function googleAuthorizeUrl(state: string, redirectUri: string) {
  const params = new URLSearchParams({
    client_id: googleClientId(),
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    access_type: "offline",
    prompt: "select_account",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

export async function exchangeGoogleCode(code: string, redirectUri: string) {
  const body = new URLSearchParams({
    code,
    client_id: googleClientId(),
    client_secret: googleClientSecret(),
    redirect_uri: redirectUri,
    grant_type: "authorization_code",
  });

  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!tokenResponse.ok) throw new Error("Google token exchange failed");
  const tokens = (await tokenResponse.json()) as { access_token?: string };
  if (!tokens.access_token) throw new Error("Google did not return an access token");

  const profileResponse = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
    headers: { Authorization: `Bearer ${tokens.access_token}` },
  });
  if (!profileResponse.ok) throw new Error("Google profile lookup failed");
  const profile = (await profileResponse.json()) as {
    sub?: string;
    email?: string;
    name?: string;
    picture?: string;
  };
  if (!profile.email || !profile.sub) throw new Error("Google account is missing an email");
  return {
    sub: profile.sub,
    email: profile.email,
    name: profile.name,
    picture: profile.picture,
  };
}

export function oauthOriginFromRequest(request: Request) {
  return requestAppUrl(request);
}

export { STATE_COOKIE };
