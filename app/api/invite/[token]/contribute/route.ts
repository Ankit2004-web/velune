import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { submitContribution } from "@/services/collaboration";

const bodySchema = z.object({
  kind: z.enum(["memory", "message"]),
  title: z.string().max(80).optional(),
  caption: z.string().max(240).optional(),
  url: z.string().optional(),
  posterUrl: z.string().optional(),
  message: z.string().max(2000).optional(),
  name: z.string().max(80).optional(),
});

export async function POST(request: Request, { params }: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await params;
    const body = bodySchema.parse(await request.json());
    const contribution = await submitContribution({ token, ...body });
    return NextResponse.json({ contribution }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
