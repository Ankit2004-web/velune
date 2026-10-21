import { NextResponse, type NextRequest } from "next/server";
import { isAppHost, securityHeaders } from "./lib/security-headers";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host");
  const shouldRewriteHost = !isAppHost(host) && request.nextUrl.pathname === "/";
  const response = shouldRewriteHost
    ? NextResponse.rewrite(new URL("/host", request.url))
    : NextResponse.next();

  for (const header of securityHeaders) {
    response.headers.set(header.key, header.value);
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|uploads/|exports/|icons/|favicon.ico|sw.js|manifest.webmanifest).*)"],
};
