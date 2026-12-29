import { describe, expect, it } from "vitest";

import { getAppRedirect } from "@/lib/auth";

describe("App access", () => {
  it("redirects a signed-out visitor to sign in", () => {
    expect(getAppRedirect(null)).toBe("/sign-in");
  });

  it("allows a signed-in user with an email", () => {
    expect(getAppRedirect({ email: "user@example.com" })).toBeNull();
  });
});
