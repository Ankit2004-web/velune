import { describe, expect, it } from "vitest";
import { createOAuthState, googleRedirectUri, readOAuthRedirectUri, verifyOAuthState } from "@/lib/google-oauth";
import { requestAppUrl } from "@/lib/app-url";

describe("google oauth state", () => {
  it("round-trips the signed redirect uri", () => {
    const redirectUri = "http://localhost:3002/api/auth/callback/google";
    const { nonce, cookieValue } = createOAuthState(redirectUri);
    expect(readOAuthRedirectUri(cookieValue, nonce)).toBe(redirectUri);
    expect(verifyOAuthState(cookieValue, nonce)).toBe(true);
    expect(readOAuthRedirectUri(cookieValue, "other")).toBeNull();
  });

  it("builds the callback on the request origin in local dev", () => {
    const request = new Request("http://localhost:3002/api/auth/google?next=/create");
    expect(requestAppUrl(request)).toBe("http://localhost:3002");
    expect(googleRedirectUri("http://localhost:3002")).toBe(
      "http://localhost:3002/api/auth/callback/google",
    );
  });
});
