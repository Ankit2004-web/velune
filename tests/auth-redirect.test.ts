import { describe, expect, it } from "vitest";
import {
  AUTH_NEXT_COOKIE,
  DEFAULT_AFTER_AUTH,
  afterAuthUrl,
  nextFromCookieHeader,
  safeNextPath,
} from "@/lib/auth-redirect";

describe("auth redirect", () => {
  it("only allows local next paths", () => {
    expect(safeNextPath("/create")).toBe("/create");
    expect(safeNextPath("/dashboard")).toBe("/dashboard");
    expect(safeNextPath("https://evil.test")).toBe(DEFAULT_AFTER_AUTH);
    expect(safeNextPath("//evil.test")).toBe(DEFAULT_AFTER_AUTH);
    expect(safeNextPath("/api/auth/google")).toBe(DEFAULT_AFTER_AUTH);
    expect(safeNextPath("/login")).toBe(DEFAULT_AFTER_AUTH);
  });

  it("sends signed-in senders into the studio", () => {
    expect(afterAuthUrl("http://localhost:3002", "/create")).toBe(
      "http://localhost:3002/create?signedin=1",
    );
    expect(nextFromCookieHeader(`${AUTH_NEXT_COOKIE}=%2Fcreate`)).toBe("/create");
  });
});
