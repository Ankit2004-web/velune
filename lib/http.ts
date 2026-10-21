import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { AuthorizationError, NotFoundError } from "@/lib/permissions";
import { birthdayConfigSchema } from "@/lib/validation/birthday-config";

export function jsonError(error: unknown, fallback = "Request failed") {
  if (error instanceof AuthorizationError) {
    return NextResponse.json({ error: error.message }, { status: 403 });
  }
  if (error instanceof NotFoundError) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }
  if (error instanceof ZodError) {
    return NextResponse.json({ error: "Invalid input", issues: error.issues }, { status: 400 });
  }
  if (error instanceof Error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ error: fallback }, { status: 500 });
}

export function toBirthdayDto(birthday: {
  id: string;
  slug: string;
  recipientName: string;
  themeId: string | null;
  configuration: unknown;
  status: string;
  passcodeHash: string | null;
  publishedAt: Date | null;
  expiresAt?: Date | null;
  _count?: { views: number; reactions: number };
  schedules?: { scheduledAt: Date }[];
}) {
  return {
    id: birthday.id,
    slug: birthday.slug,
    recipientName: birthday.recipientName,
    themeId: birthday.themeId,
    configuration: birthdayConfigSchema.parse(birthday.configuration),
    status: birthday.status,
    publishedAt: birthday.publishedAt,
    expiresAt: birthday.expiresAt ?? null,
    sharePath: `/b/${birthday.slug}`,
    passcodeEnabled: Boolean(birthday.passcodeHash),
    viewCount: birthday._count?.views ?? 0,
    reactionCount: birthday._count?.reactions ?? 0,
    scheduledAt: birthday.schedules?.[0]?.scheduledAt.toISOString() ?? null,
  };
}

export function toSessionDto(user: {
  id: string;
  email: string;
  name: string | null;
  image?: string | null;
  role: string;
  plan: string;
  isGuest: boolean;
}) {
  return {
    id: user.id,
    email: user.isGuest ? null : user.email,
    name: user.name,
    image: user.image ?? null,
    role: user.role,
    plan: user.plan,
    isGuest: user.isGuest,
    isAdmin: user.role === "ADMIN" || user.email.toLowerCase() === (process.env.ADMIN_EMAIL || "").toLowerCase(),
  };
}
