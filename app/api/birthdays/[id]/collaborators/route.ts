import { NextResponse } from "next/server";
import { z } from "zod";
import { isFeatureEnabled } from "@/config/feature-flags";
import { jsonError } from "@/lib/http";
import { consumeRateLimit, rateLimitWindows } from "@/lib/rateLimit";
import { getOrCreateGuest } from "@/lib/session";
import { inviteCollaborator, listCollaborators } from "@/services/collaboration";

const bodySchema = z.object({
  email: z.string().email(),
  name: z.string().max(80).optional(),
});

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const user = await getOrCreateGuest();
    const collaborators = await listCollaborators(id, user.id);
    return NextResponse.json({ collaborators });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!isFeatureEnabled("collaboration")) {
      return NextResponse.json({ error: "Collaboration is turned off" }, { status: 403 });
    }
    const { id } = await params;
    const user = await getOrCreateGuest();
    const limit = consumeRateLimit(`invite:${user.id}`, rateLimitWindows.invitesPerHour, 60 * 60 * 1000);
    if (!limit.ok) {
      return NextResponse.json({ error: "Invite limit reached. Try later." }, { status: 429 });
    }
    const body = bodySchema.parse(await request.json());
    const result = await inviteCollaborator({
      birthdayId: id,
      ownerId: user.id,
      email: body.email,
      name: body.name,
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
