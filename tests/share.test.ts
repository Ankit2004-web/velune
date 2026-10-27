import { describe, expect, it } from "vitest";
import { APP_NAME, brandAssets } from "@/lib/brand";
import { getDemoConfig } from "@/lib/demo-birthday";
import { buildExperienceFlow } from "@/lib/experience-flow";
import { gmailShareHref, shareCaption, shareTargets, whatsappShareHref } from "@/lib/share";

describe("share kit", () => {
  it("builds a WhatsApp message without leaking letter text", () => {
    const href = whatsappShareHref("/b/abc123", "Aanya");
    expect(href).toContain("wa.me");
    expect(decodeURIComponent(href)).toContain("Aanya");
    expect(decodeURIComponent(href)).toContain("/b/abc123");
    expect(decodeURIComponent(href)).not.toMatch(/letter|photo caption/i);
    expect(shareCaption("Aanya")).toMatch(/Aanya/);
    const gmail = gmailShareHref("/b/abc123", "Aanya", "aanya@example.com");
    const mail = decodeURIComponent(gmail.replace(/\+/g, " "));
    expect(gmail).toContain("mail.google.com");
    expect(mail).toContain("aanya@example.com");
    expect(mail).toContain("/b/abc123");
    expect(mail).not.toMatch(/letter|photo caption/i);
    const targets = shareTargets("/b/abc123", "Aanya", "aanya@example.com");
    for (const href of [targets.telegram, targets.facebook, targets.x, targets.sms, targets.mail]) {
      const text = decodeURIComponent(href.replace(/\+/g, " "));
      expect(text).toContain("/b/abc123");
      expect(text).not.toMatch(/letter|photo caption/i);
    }
  });

  it("brands the product as Velune", () => {
    expect(APP_NAME).toBe("Velune");
    expect(brandAssets.mark).toBe("/brand/velune-mark.png");
    expect(brandAssets.lockup).toBe("/brand/velune-lockup.png");
  });

  it("demo gift includes unwrap and letter scenes", () => {
    const demo = getDemoConfig("demo-romantic-rose");
    expect(demo?.gifts).toHaveLength(2);
    const flow = buildExperienceFlow(demo ?? undefined);
    expect(flow).toContain("gift-box");
    expect(flow).toContain("letter");
    expect(flow.indexOf("welcome")).toBeLessThan(flow.indexOf("gift-box"));
    expect(flow.indexOf("gift-box")).toBeLessThan(flow.indexOf("letter"));
  });
});
