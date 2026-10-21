import { afterAll, describe, expect, it } from "vitest";
import { createHmac } from "crypto";
import { createDefaultConfig } from "@/lib/default-config";
import { assertEntitlements } from "@/lib/entitlements";
import { qrSvg } from "@/lib/qr";
import { formatPlanPrice, getPlan } from "@/config/plans";
import { prisma } from "@/lib/db";
import { claimGuestDrafts } from "@/services/auth";
import { createDraft, updateOwned } from "@/services/birthday";
import { publishOwned } from "@/services/publishing";
import { processDueSchedules } from "@/services/schedule";
import { verifyRazorpaySignature } from "@/services/payments";

describe("entitlements and pricing", () => {
  it("keeps prices in plan config", () => {
    expect(getPlan("premium-birthday").amountPaise).toBe(19900);
    expect(formatPlanPrice("premium-birthday")).toContain("199");
    expect(formatPlanPrice("free")).toBe("Free");
  });

  it("blocks premium features on the free plan", () => {
    expect(() =>
      assertEntitlements(
        "free",
        createDefaultConfig({
          privacy: { passcodeEnabled: true, allowDownload: false, allowShare: true },
        }),
      ),
    ).toThrow(/Passcode/);
    expect(() =>
      assertEntitlements(
        "free",
        createDefaultConfig({
          schedule: { enabled: true, timezone: "Asia/Kolkata", scheduledAt: new Date().toISOString() },
        }),
      ),
    ).toThrow(/Scheduled/);
  });

  it("allows premium features on the premium plan", () => {
    expect(() =>
      assertEntitlements(
        "premium-birthday",
        createDefaultConfig({
          privacy: { passcodeEnabled: true, allowDownload: false, allowShare: true },
          gifts: [{ id: "g1", title: "Box", message: "Hello" }],
          voiceNotes: [{ id: "v1", title: "Note", url: "/uploads/note.webm" }],
        }),
      ),
    ).not.toThrow();
  });
});

describe("QR", () => {
  it("embeds the share URL in an SVG", () => {
    const svg = qrSvg("http://localhost:3000/b/demo-romantic-rose");
    expect(svg).toContain("<svg");
    expect(svg).toContain("demo-romantic-rose");
  });
});

describe("payments signatures", () => {
  it("accepts a valid Razorpay HMAC and rejects a forged one", () => {
    const raw = JSON.stringify({ event: "payment.captured" });
    const secret = "whsec_test";
    const good = createHmac("sha256", secret).update(raw).digest("hex");
    expect(verifyRazorpaySignature(raw, good, secret)).toBe(true);
    expect(verifyRazorpaySignature(raw, "deadbeef", secret)).toBe(false);
  });
});

describe("guest claim and scheduled delivery", () => {
  const ids: string[] = [];

  afterAll(async () => {
    await prisma.birthday.deleteMany({ where: { id: { in: ids } } });
    await prisma.$disconnect();
  });

  it("moves guest drafts onto a signed-in user", async () => {
    const guest = await prisma.user.create({
      data: { email: `guest-claim-${Date.now()}@local`, name: "Guest", isGuest: true },
    });
    const user = await prisma.user.create({
      data: { email: `signed-${Date.now()}@test.local`, name: "Signed", isGuest: false },
    });
    const draft = await createDraft(guest.id);
    ids.push(draft.id);
    const claimed = await claimGuestDrafts(guest.id, user.id);
    expect(claimed.birthdays).toBe(1);
    const moved = await prisma.birthday.findUnique({ where: { id: draft.id } });
    expect(moved?.ownerId).toBe(user.id);
  });

  it("publishes a future schedule then releases it when due", async () => {
    const owner = await prisma.user.create({
      data: {
        email: `sched-${Date.now()}@test.local`,
        name: "Scheduler",
        isGuest: false,
        plan: "premium-birthday",
      },
    });
    const draft = await createDraft(owner.id);
    ids.push(draft.id);
    const when = new Date(Date.now() + 60_000).toISOString();
    await updateOwned(draft.id, owner.id, {
      configuration: createDefaultConfig({
        recipient: { name: "Aanya", showAge: false, relationship: "friend" },
        letter: { content: "See you soon", signature: "Me" },
        schedule: { enabled: true, scheduledAt: when, timezone: "Asia/Kolkata" },
      }),
    });
    const scheduled = await publishOwned(draft.id, owner.id);
    expect(scheduled.status).toBe("SCHEDULED");

    await prisma.scheduledDelivery.updateMany({
      where: { birthdayId: draft.id },
      data: { scheduledAt: new Date(Date.now() - 1000) },
    });
    const released = await processDueSchedules(new Date());
    expect(released).toBeGreaterThan(0);
    const live = await prisma.birthday.findUnique({ where: { id: draft.id } });
    expect(live?.status).toBe("PUBLISHED");
  });
});
