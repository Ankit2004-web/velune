import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { jsonError } from "@/lib/http";

const bodySchema = z.object({
  name: z.enum(["LCP", "CLS", "INP", "TTFB", "FCP"]),
  value: z.number().min(0).max(60_000),
  route: z.string().max(120).regex(/^[/][A-Za-z0-9/_-]*$/),
});

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    if (!raw.trim()) return new NextResponse(null, { status: 204 });
    const body = bodySchema.parse(JSON.parse(raw));
    await prisma.webVital.create({
      data: {
        name: body.name,
        value: body.value,
        route: body.route,
      },
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (error instanceof SyntaxError) return new NextResponse(null, { status: 204 });
    return jsonError(error);
  }
}
