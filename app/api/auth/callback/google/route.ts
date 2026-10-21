import { NextResponse } from "next/server";
import { requestAppUrl } from "@/lib/app-url";
import { AUTH_NEXT_COOKIE, afterAuthUrl, nextFromCookieHeader } from "@/lib/auth-redirect";
import { STATE_COOKIE, exchangeGoogleCode, readOAuthRedirectUri } from "@/lib/google-oauth";
import { getSessionUser, setSessionUser } from "@/lib/session";
import { claimGuestDrafts, upsertSignedInUser } from "@/services/auth";

function readCookie(cookieHeader: string, name: string) {
  const raw = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${name}=`))
    ?.slice(name.length + 1);
  if (!raw) return undefined;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = request.headers.get("cookie") ?? "";
  const redirectUri = readOAuthRedirectUri(readCookie(cookie, STATE_COOKIE), state);

  if (!code || !redirectUri) {
    return NextResponse.redirect(`${requestAppUrl(request)}/login?error=google-state`);
  }

  try {
    const profile = await exchangeGoogleCode(code, redirectUri);
    const guest = await getSessionUser();
    const user = await upsertSignedInUser({
      email: profile.email,
      name: profile.name,
      image: profile.picture,
      provider: "google",
      providerAccountId: profile.sub,
    });
    if (guest?.isGuest) {
      await claimGuestDrafts(guest.id, user.id);
    }
    await setSessionUser(user.id);
    const next = nextFromCookieHeader(cookie);
    const origin = new URL(redirectUri).origin;
    const response = NextResponse.redirect(afterAuthUrl(origin, next));
    response.cookies.delete(STATE_COOKIE);
    response.cookies.delete(AUTH_NEXT_COOKIE);
    return response;
  } catch {
    return NextResponse.redirect(`${requestAppUrl(request)}/login?error=google-failed`);
  }
}
