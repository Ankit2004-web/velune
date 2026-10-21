import { afterAll, describe, expect, it } from "vitest";
import { createHmac } from "crypto";
import { createDefaultConfig } from "@/lib/default-config";
import { prisma } from "@/lib/db";
import { AuthorizationError } from "@/lib/permissions";
import { consumeRateLimit } from "@/lib/rateLimit";
import { sanitizePublicConfig } from "@/lib/sanitize";
import { createDraft, getOwned } from "@/services/birthday";
import { saveLocalImage } from "@/services/media";
import { verifyRazorpaySignature } from "@/services/payments";

describe("Phase 2 security", () => {
  const ids: string[] = [];

  afterAll(async () => {
    await prisma.birthday.deleteMany({ where: { id: { in: ids } } });
    await prisma.$disconnect();
  });

  it("blocks IDOR on owner-only reads", async () => {
    const owner = await prisma.user.create({
      data: { email: `idor-owner-${Date.now()}@test.local`, name: "Owner" },
    });
    const stranger = await prisma.user.create({
      data: { email: `idor-stranger-${Date.now()}@test.local`, name: "Stranger" },
    });
    const draft = await createDraft(owner.id);
    ids.push(draft.id);
    await expect(getOwned(draft.id, stranger.id)).rejects.toBeInstanceOf(AuthorizationError);
  });

  it("keeps script tags as text in public letter content", () => {
    const config = createDefaultConfig({
      letter: { content: "<script>alert(1)</script>", signature: "Me" },
    });
    const publicConfig = sanitizePublicConfig(config);
    expect(publicConfig.letter.content).toBe("<script>alert(1)</script>");
    expect(JSON.stringify(publicConfig)).not.toContain("dangerouslySetInnerHTML");
  });

  it("rejects upload bypass attempts", async () => {
    const owner = await prisma.user.create({
      data: { email: `upload-${Date.now()}@test.local`, name: "Uploader" },
    });
    await expect(
      saveLocalImage({
        ownerId: owner.id,
        file: new File(["<script>"], "page.html", { type: "text/html" }),
      }),
    ).rejects.toThrow(/Invalid file type/);
    await expect(
      saveLocalImage({
        ownerId: owner.id,
        file: new File(["<svg></svg>"], "image.svg", { type: "image/svg+xml" }),
      }),
    ).rejects.toThrow(/Invalid file type/);
  });

  it("rate-limits passcode brute force", () => {
    const key = `unlock:security-${Date.now()}`;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect(consumeRateLimit(key, 5).ok).toBe(true);
    }
    expect(consumeRateLimit(key, 5).ok).toBe(false);
  });

  it("rejects forged Razorpay webhooks", () => {
    const raw = JSON.stringify({
      event: "payment.captured",
      payload: { payment: { entity: { order_id: "order_1", id: "pay_1" } } },
    });
    const secret = "webhook_secret";
    const forged = "00".repeat(32);
    expect(verifyRazorpaySignature(raw, forged, secret)).toBe(false);
    const valid = createHmac("sha256", secret).update(raw).digest("hex");
    expect(verifyRazorpaySignature(raw, valid, secret)).toBe(true);
  });
});
