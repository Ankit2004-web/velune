import { describe, expect, it } from "vitest";
import { createDefaultConfig } from "@/lib/default-config";
import { hashPasscode, verifyPasscode } from "@/lib/passcode";
import { assertOwner, AuthorizationError } from "@/lib/permissions";
import { createShareSlug, isDemoSlug } from "@/lib/slug";
import { validateForPublish } from "@/services/publishing";

describe("slug and passcode", () => {
  it("creates unguessable slugs", () => {
    const first = createShareSlug();
    const second = createShareSlug();
    expect(first).not.toBe(second);
    expect(first.length).toBeGreaterThan(16);
    expect(isDemoSlug("demo-romantic-rose")).toBe(true);
    expect(isDemoSlug(first)).toBe(false);
  });

  it("hashes passcodes without storing plaintext", () => {
    const stored = hashPasscode("1234");
    expect(stored.startsWith("1234")).toBe(false);
    expect(stored.includes(":")).toBe(true);
    expect(verifyPasscode("1234", stored)).toBe(true);
    expect(verifyPasscode("0000", stored)).toBe(false);
  });
});

describe("ownership and publish rules", () => {
  it("rejects non-owners", () => {
    expect(() => assertOwner("user-a", "user-b")).toThrow(AuthorizationError);
  });

  it("requires a name, ready theme, and letter", () => {
    expect(() => validateForPublish(createDefaultConfig())).toThrow(/Recipient name is required/);
    expect(() =>
      validateForPublish(
        createDefaultConfig({
          recipient: { name: "Aanya", showAge: false, relationship: "friend" },
        }),
      ),
    ).toThrow(/letter/i);
    const ready = validateForPublish(
      createDefaultConfig({
        recipient: { name: "Aanya", showAge: false, relationship: "friend" },
        letter: { content: "Happy birthday", signature: "Me" },
      }),
    );
    expect(ready.themeId).toBe("romantic-rose");
  });
});
