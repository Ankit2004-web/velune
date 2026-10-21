import { NextResponse } from "next/server";
import { requestAppUrl } from "@/lib/app-url";
import { AUTH_NEXT_COOKIE, afterAuthUrl, nextFromCookieHeader } from "@/lib/auth-redirect";
import { getSessionUser, setSessionUser } from "@/lib/session";
import { claimGuestDrafts, consumeMagicLink } from "@/services/auth";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = requestAppUrl(request);
  const token = url.searchParams.get("token");
  if (!token) {
    return NextResponse.redirect(`${origin}/login?error=missing-token`);
  }

  try {
    const guest = await getSessionUser();
    const user = await consumeMagicLink(token);
    if (guest?.isGuest) {
      await claimGuestDrafts(guest.id, user.id);
    }
    await setSessionUser(user.id);
    const next = nextFromCookieHeader(request.headers.get("cookie"));
    const response = NextResponse.redirect(afterAuthUrl(origin, next));
    response.cookies.delete(AUTH_NEXT_COOKIE);
    return response;
  } catch {
    return NextResponse.redirect(`${origin}/login?error=invalid-link`);
  }
}
