import { afterAll, describe, expect, it } from "vitest";
import { unlink } from "fs/promises";
import path from "path";
import { createDefaultConfig } from "@/lib/default-config";
import { assertEntitlements } from "@/lib/entitlements";
import { getPlan } from "@/config/plans";
import { isFeatureEnabled } from "@/config/feature-flags";
import { prisma } from "@/lib/db";
import { createDraft, updateOwned } from "@/services/birthday";
import { attachDomain, normalizeHost, resolveHost } from "@/services/domains";
import { saveTemplate, useTemplate } from "@/services/templates";
import { queueVideoExport } from "@/services/jobs";
import { assertNoPrivateAnalytics, analyticsSummary } from "@/services/analytics";

const userIds: string[] = [];

afterAll(async () => {
  await prisma.user.deleteMany({ where: { id: { in: userIds } } });
  await prisma.$disconnect();
});

describe("Creator Pro entitlements", () => {
  it("turns on pro flags and keeps prices in config", () => {
    expect(isFeatureEnabled("templates")).toBe(true);
    expect(isFeatureEnabled("customDomain")).toBe(true);
    expect(isFeatureEnabled("videoExport")).toBe(true);
    expect(getPlan("creator-pro").customBranding).toBe(true);
    expect(getPlan("creator-pro").amountPaise).toBe(79900);
    expect(getPlan("free").videoExport).toBe(false);
  });

  it("blocks branding on free and allows it on Creator Pro", () => {
    const branded = createDefaultConfig({
      branding: { enabled: true, hidePlatformMark: true, studioName: "Riya Studio" },
    });
    expect(() => assertEntitlements("free", branded)).toThrow(/Creator Pro/);
    expect(() => assertEntitlements("creator-pro", branded)).not.toThrow();
  });
});

describe("templates, domains, and export", () => {
  it("saves a template and creates a new draft from it", async () => {
    const owner = await prisma.user.create({
      data: {
        email: `pro-${Date.now()}@test.local`,
        name: "Pro",
        isGuest: false,
        plan: "creator-pro",
      },
    });
    userIds.push(owner.id);
    const draft = await createDraft(owner.id);
    await updateOwned(draft.id, owner.id, {
      configuration: createDefaultConfig({
        recipient: { name: "Aanya", showAge: false, relationship: "friend" },
        letter: { content: "For you", signature: "Sam" },
      }),
    });
    const template = await saveTemplate(owner.id, draft.id, "Aanya pack");
    const copy = await useTemplate(owner.id, template.id);
    expect(copy.id).not.toBe(draft.id);
    expect(JSON.stringify(copy.configuration)).toContain("Aanya");
    expect(copy.status).toBe("DRAFT");
  });

  it("attaches a custom domain and resolves it in Node", async () => {
    const owner = await prisma.user.create({
      data: {
        email: `domain-${Date.now()}@test.local`,
        isGuest: false,
        plan: "creator-pro",
      },
    });
    userIds.push(owner.id);
    const draft = await createDraft(owner.id);
    const domain = await attachDomain({
      userId: owner.id,
      birthdayId: draft.id,
      host: "Party.Example.com:443",
    });
    expect(domain.host).toBe("party.example.com");
    expect(normalizeHost("Party.Example.com")).toBe("party.example.com");
    const resolved = await resolveHost("party.example.com");
    expect(resolved?.birthdayId).toBe(draft.id);
  });

  it("writes a local storyboard instead of a remote ffmpeg job", async () => {
    const owner = await prisma.user.create({
      data: {
        email: `export-${Date.now()}@test.local`,
        isGuest: false,
        plan: "creator-pro",
      },
    });
    userIds.push(owner.id);
    const draft = await createDraft(owner.id);
    await updateOwned(draft.id, owner.id, {
      configuration: createDefaultConfig({
        recipient: { name: "Kabir", showAge: false, relationship: "friend" },
        letter: { content: "Secret letter", signature: "Sam" },
      }),
    });
    const job = await queueVideoExport(draft.id, owner.id);
    expect(job.status).toBe("completed");
    const result = job.result ? JSON.parse(job.result) : {};
    expect(result.href).toMatch(/storyboard\.html$/);
    await unlink(path.join(process.cwd(), "public", result.href.replace(/^\//, ""))).catch(() => undefined);
  });

  it("refuses private analytics fields", () => {
    expect(() => assertNoPrivateAnalytics({ letter: "nope" })).toThrow(/private/);
    expect(() => assertNoPrivateAnalytics({ name: "birthday.viewed" })).not.toThrow();
  });

  it("summarizes funnels without letter text", async () => {
    const summary = await analyticsSummary();
    expect(summary.funnel).toBeDefined();
    expect(JSON.stringify(summary)).not.toMatch(/Secret letter/);
  });
});
