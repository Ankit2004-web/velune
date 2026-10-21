import { NextResponse } from "next/server";
import { googleAuthEnabled } from "@/lib/auth";
import { AUTH_NEXT_COOKIE, safeNextPath } from "@/lib/auth-redirect";
import {
  STATE_COOKIE,
  createOAuthState,
  googleAuthorizeUrl,
  googleRedirectUri,
  oauthOriginFromRequest,
} from "@/lib/google-oauth";

export async function GET(request: Request) {
  const next = safeNextPath(new URL(request.url).searchParams.get("next"));
  if (!googleAuthEnabled()) {
    const origin = oauthOriginFromRequest(request);
    return NextResponse.redirect(`${origin}/login?error=google-unconfigured&next=${encodeURIComponent(next)}`);
  }

  const redirectUri = googleRedirectUri(oauthOriginFromRequest(request));
  const { nonce, cookieValue } = createOAuthState(redirectUri);
  const response = NextResponse.redirect(googleAuthorizeUrl(nonce, redirectUri));
  response.cookies.set(STATE_COOKIE, cookieValue, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  response.cookies.set(AUTH_NEXT_COOKIE, next, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  return response;
}
