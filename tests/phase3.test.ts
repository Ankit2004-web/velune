import { afterAll, describe, expect, it } from "vitest";
import { isFeatureEnabled } from "@/config/feature-flags";
import { createDefaultConfig } from "@/lib/default-config";
import { experimentVariant, letterAssistantCta } from "@/lib/experiments";
import { graphemeLength, t, truncateGraphemes } from "@/lib/i18n";
import { assertEntitlements } from "@/lib/entitlements";
import { hasMiniGames } from "@/lib/validation/birthday-config";
import { prisma } from "@/lib/db";
import { draftLetter, suggestTheme } from "@/services/ai";
import { createDraft } from "@/services/birthday";
import { inviteCollaborator, reviewContribution, submitContribution } from "@/services/collaboration";
import { saveLocalMedia } from "@/services/media";

describe("feature flags and i18n", () => {
  it("enables phase 3 flags", () => {
    expect(isFeatureEnabled("collaboration")).toBe(true);
    expect(isFeatureEnabled("miniGames")).toBe(true);
    expect(isFeatureEnabled("pwa")).toBe(true);
    expect(isFeatureEnabled("videoExport")).toBe(true);
  });

  it("keeps unicode letters intact", () => {
    expect(graphemeLength("🎂🎈")).toBe(2);
    expect(truncateGraphemes("🎂🎂🎂🎂", 2)).toBe("🎂🎂");
    expect(t("hi", "signIn")).toBe("साइन इन");
  });

  it("assigns a stable A/B variant", () => {
    expect(experimentVariant("letter-cta", "user-1")).toBe(experimentVariant("letter-cta", "user-1"));
    expect(letterAssistantCta("b")).toContain("warmer");
  });
});

describe("AI assistants", () => {
  it("returns a letter the user must approve", async () => {
    const result = await draftLetter({
      name: "Aanya",
      relationship: "friend",
      memories: ["the picnic"],
      tone: "warm",
    });
    expect(result.approved).toBe(false);
    expect(result.draft).toMatch(/Aanya/);
    expect(result.source).toBe("local");
  });

  it("suggests existing catalog themes only", async () => {
    const result = await suggestTheme({ relationship: "colleague", vibe: "office" });
    expect(result.suggestions.length).toBeGreaterThan(0);
    expect(result.suggestions[0]?.slug).toBe("office-celebration");
    expect(result.approved).toBe(false);
  });
});

describe("mini-games and video entitlements", () => {
  it("treats enabled games as skippable extras", () => {
    const config = createDefaultConfig({
      games: {
        quiz: { enabled: true, questions: [] },
        memoryMatch: { enabled: false, tiles: ["🎂"] },
        scratchReveal: { enabled: false, message: "" },
        spinWheel: { enabled: false, slices: ["Hug"] },
      },
    });
    expect(hasMiniGames(config)).toBe(true);
  });

  it("blocks video memories on the free plan", () => {
    expect(() =>
      assertEntitlements(
        "free",
        createDefaultConfig({
          memories: [{ id: "v1", title: "Clip", caption: "", kind: "video", url: "/uploads/a.mp4" }],
        }),
      ),
    ).toThrow(/Video memories/);
  });
});

describe("collaboration", () => {
  const ids: string[] = [];

  afterAll(async () => {
    await prisma.birthday.deleteMany({ where: { id: { in: ids } } });
    await prisma.$disconnect();
  });

  it("requires creator approval before merging a contribution", async () => {
    const owner = await prisma.user.create({
      data: {
        email: `collab-owner-${Date.now()}@test.local`,
        name: "Owner",
        isGuest: false,
        plan: "premium-birthday",
      },
    });
    const draft = await createDraft(owner.id);
    ids.push(draft.id);
    const invited = await inviteCollaborator({
      birthdayId: draft.id,
      ownerId: owner.id,
      email: `friend-${Date.now()}@test.local`,
      name: "Riya",
    });
    const contribution = await submitContribution({
      token: invited.collaborator.inviteToken,
      kind: "memory",
      title: "From Riya",
      caption: "That train ride",
    });
    expect(contribution.status).toBe("pending");
    const before = await prisma.birthday.findUnique({ where: { id: draft.id } });
    const beforeConfig = JSON.stringify(before?.configuration);
    expect(beforeConfig).not.toContain("That train ride");

    await reviewContribution({
      birthdayId: draft.id,
      ownerId: owner.id,
      contributionId: contribution.id,
      decision: "approved",
    });
    const after = await prisma.birthday.findUnique({ where: { id: draft.id } });
    expect(JSON.stringify(after?.configuration)).toContain("That train ride");
  });
});

describe("video upload types", () => {
  it("rejects a script disguised as video", async () => {
    const owner = await prisma.user.create({
      data: { email: `vid-${Date.now()}@test.local`, name: "Uploader" },
    });
    await expect(
      saveLocalMedia({
        ownerId: owner.id,
        kind: "video",
        file: new File(["<script>"], "clip.html", { type: "text/html" }),
      }),
    ).rejects.toThrow(/Invalid file type/);
  });
});
