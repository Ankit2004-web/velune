import { NextResponse } from "next/server";
import { jsonError } from "@/lib/http";
import { getInvite } from "@/services/collaboration";

export async function GET(_: Request, { params }: { params: Promise<{ token: string }> }) {
  try {
    const { token } = await params;
    const collaborator = await getInvite(token);
    return NextResponse.json({
      recipientName: collaborator.birthday.recipientName,
      email: collaborator.email,
      expiresAt: collaborator.expiresAt,
    });
  } catch (error) {
    return jsonError(error);
  }
}
