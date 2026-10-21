import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { listTemplates, saveTemplate } from "@/services/templates";

const bodySchema = z.object({
  birthdayId: z.string().min(1),
  name: z.string().max(80).optional(),
});

export async function GET() {
  try {
    const user = await getOrCreateGuest();
    const templates = await listTemplates(user.id);
    return NextResponse.json({
      templates: templates.map((item) => ({
        id: item.id,
        name: item.name,
        themeId: item.themeId,
        createdAt: item.createdAt,
      })),
    });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = await getOrCreateGuest();
    const body = bodySchema.parse(await request.json());
    const template = await saveTemplate(user.id, body.birthdayId, body.name ?? "");
    return NextResponse.json({ template: { id: template.id, name: template.name, themeId: template.themeId } }, { status: 201 });
  } catch (error) {
    return jsonError(error);
  }
}
