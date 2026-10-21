import { NextResponse } from "next/server";
import { z } from "zod";
import { requestAppUrl } from "@/lib/app-url";
import { AUTH_NEXT_COOKIE, safeNextPath } from "@/lib/auth-redirect";
import { jsonError } from "@/lib/http";
import { requestMagicLink } from "@/services/auth";

const bodySchema = z.object({
  email: z.string().email(),
  next: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());
    const result = await requestMagicLink(body.email, requestAppUrl(request));
    const response = NextResponse.json(result);
    response.cookies.set(AUTH_NEXT_COOKIE, safeNextPath(body.next), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    });
    return response;
  } catch (error) {
    return jsonError(error);
  }
}
