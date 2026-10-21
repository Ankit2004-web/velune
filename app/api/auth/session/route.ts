import { NextResponse } from "next/server";
import { googleAuthEnabled } from "@/lib/auth";
import { jsonError, toSessionDto } from "@/lib/http";
import { getSessionUser } from "@/lib/session";

export async function GET() {
  try {
    const user = await getSessionUser();
    return NextResponse.json({
      user: user ? { ...toSessionDto(user), googleEnabled: googleAuthEnabled() } : null,
      googleEnabled: googleAuthEnabled(),
    });
  } catch (error) {
    return jsonError(error);
  }
}
