import { afterAll, describe, expect, it } from "vitest";
import { contentSecurityPolicy, isAppHost, securityHeaders } from "@/lib/security-headers";
import { healthPayload } from "@/lib/health";
import { prisma } from "@/lib/db";
import { launchSummary } from "@/services/launch";

afterAll(async () => {
  await prisma.$disconnect();
});

describe("launch operations", () => {
  it("ships CSP and security headers", () => {
    expect(contentSecurityPolicy).toContain("default-src 'self'");
    expect(contentSecurityPolicy).toContain("frame-ancestors 'none'");
    expect(securityHeaders.some((item) => item.key === "X-Frame-Options" && item.value === "DENY")).toBe(true);
    expect(isAppHost("localhost:3000")).toBe(true);
    expect(isAppHost("party.example.com")).toBe(false);
  });

  it("reports process health", async () => {
    const health = await healthPayload();
    expect(health.ok).toBe(true);
    expect(health.service).toBe("birthday-surprise");
  });

  it("passes the Section 30 launch checklist", async () => {
    const launch = await launchSummary();
    const missing = launch.checks.filter((item) => !item.ok).map((item) => item.id);
    expect(missing, missing.join(",")).toEqual([]);
    expect(launch.ready).toBe(true);
    expect(launch.total).toBeGreaterThanOrEqual(10);
  });
});
