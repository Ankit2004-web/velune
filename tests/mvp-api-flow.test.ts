import { afterAll, describe, expect, it } from "vitest";
import { createDefaultConfig } from "@/lib/default-config";
import { prisma } from "@/lib/db";
import { AuthorizationError } from "@/lib/permissions";
import { createDraft, getOwned, updateOwned } from "@/services/birthday";
import { publishOwned } from "@/services/publishing";

describe("MVP create-publish-react flow", () => {
  const ids: string[] = [];

  afterAll(async () => {
    await prisma.birthday.deleteMany({ where: { id: { in: ids } } });
    await prisma.$disconnect();
  });

  it("enforces ownership, publishes an unguessable link, and stores a reaction", async () => {
    const owner = await prisma.user.create({
      data: { email: `mvp-${Date.now()}@test.local`, name: "Owner" },
    });
    const stranger = await prisma.user.create({
      data: { email: `stranger-${Date.now()}@test.local`, name: "Stranger" },
    });

    const draft = await createDraft(owner.id);
    ids.push(draft.id);
    expect(draft.status).toBe("DRAFT");
    expect(draft.slug.length).toBeGreaterThan(16);

    await expect(getOwned(draft.id, stranger.id)).rejects.toBeInstanceOf(AuthorizationError);

    const configuration = createDefaultConfig({
      recipient: { name: "Aanya", showAge: false, relationship: "friend" },
      letter: { content: "Happy birthday from the API flow.", signature: "Me" },
    });
    await updateOwned(draft.id, owner.id, { configuration });
    const published = await publishOwned(draft.id, owner.id);
    expect(published.status).toBe("PUBLISHED");
    expect(published.slug).toBe(draft.slug);

    const publicRow = await prisma.birthday.findUnique({ where: { slug: published.slug } });
    expect(publicRow?.passcodeHash).toBeNull();

    await prisma.reaction.create({
      data: {
        birthdayId: published.id,
        sessionIdHash: "test-session",
        reaction: "heart",
      },
    });
    const reactions = await prisma.reaction.findMany({ where: { birthdayId: published.id } });
    expect(reactions).toHaveLength(1);
  });
});
