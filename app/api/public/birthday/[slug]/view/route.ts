import { NextResponse } from "next/server";
import { getDemoConfig } from "@/lib/demo-birthday";
import { jsonError } from "@/lib/http";
import { prisma } from "@/lib/db";
import { isDemoSlug } from "@/lib/slug";

export async function POST(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    if (isDemoSlug(slug) && getDemoConfig(slug)) {
      return NextResponse.json({ ok: true, demo: true });
    }
    const birthday = await prisma.birthday.findUnique({ where: { slug } });
    if (!birthday || (birthday.status !== "PUBLISHED" && birthday.status !== "DRAFT")) {
      return NextResponse.json({ error: "Birthday not found" }, { status: 404 });
    }
    await prisma.birthdayView.create({ data: { birthdayId: birthday.id } });
    const { trackEvent } = await import("@/services/analytics");
    await trackEvent("birthday.viewed", { birthdayId: birthday.id, themeId: birthday.themeId ?? undefined });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
