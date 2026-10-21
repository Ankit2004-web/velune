import { NextResponse } from "next/server";
import { jsonError } from "@/lib/http";
import { resolveHost } from "@/services/domains";

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const host = url.searchParams.get("host") || request.headers.get("x-forwarded-host") || request.headers.get("host");
    if (!host) return NextResponse.json({ domain: null });
    const mapping = await resolveHost(host);
    if (!mapping?.birthday) return NextResponse.json({ domain: null });
    return NextResponse.json({
      domain: {
        host: mapping.host,
        status: mapping.status,
        slug: mapping.birthday.slug,
        statusBirthday: mapping.birthday.status,
      },
    });
  } catch (error) {
    return jsonError(error);
  }
}
