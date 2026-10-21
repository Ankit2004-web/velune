import { describe, expect, it } from "vitest";
import { APP_NAME, brandAssets } from "@/lib/brand";
import { getDemoConfig } from "@/lib/demo-birthday";
import { buildExperienceFlow } from "@/lib/experience-flow";
import { shareCaption, whatsappShareHref } from "@/lib/share";

describe("share kit", () => {
  it("builds a WhatsApp message without leaking letter text", () => {
    const href = whatsappShareHref("/b/abc123", "Aanya");
    expect(href).toContain("wa.me");
    expect(decodeURIComponent(href)).toContain("Aanya");
    expect(decodeURIComponent(href)).toContain("/b/abc123");
    expect(decodeURIComponent(href)).not.toMatch(/letter|photo caption/i);
    expect(shareCaption("Aanya")).toMatch(/Aanya/);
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
