import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { reviewContribution } from "@/services/collaboration";

const bodySchema = z.object({
  decision: z.enum(["approved", "rejected"]),
});

export async function POST(request: Request, { params }: { params: Promise<{ id: string; contributionId: string }> }) {
  try {
    const { id, contributionId } = await params;
    const user = await getOrCreateGuest();
    const body = bodySchema.parse(await request.json());
    const contribution = await reviewContribution({
      birthdayId: id,
      ownerId: user.id,
      contributionId,
      decision: body.decision,
    });
    return NextResponse.json({ contribution });
  } catch (error) {
    return jsonError(error);
  }
}
