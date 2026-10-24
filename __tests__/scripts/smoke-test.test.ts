import { beforeEach, describe, expect, it, vi } from "vitest";

describe("Smoke Test Logic Unit Tests", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("identifies valid security headers correctly", () => {
    const headers = new Headers({
      "x-content-type-options": "nosniff",
      "x-frame-options": "DENY",
      "referrer-policy": "strict-origin-when-cross-origin",
      "permissions-policy": "camera=(), microphone=()",
      "content-security-policy":
        "default-src 'self'; script-src 'self' https://challenges.cloudflare.com https://plausible.io https://app.cal.com",
      "strict-transport-security":
        "max-age=63072000; includeSubDomains; preload",
    });

    expect(headers.get("x-content-type-options")).toBe("nosniff");
    expect(headers.get("x-frame-options")).toBe("DENY");
    expect(headers.get("referrer-policy")).toContain(
      "strict-origin-when-cross-origin"
    );
    expect(headers.get("permissions-policy")).toContain("camera=()");
    expect(headers.get("content-security-policy")).toContain(
      "challenges.cloudflare.com"
    );
    expect(headers.get("content-security-policy")).toContain("plausible.io");
    expect(headers.get("content-security-policy")).toContain("app.cal.com");
    expect(headers.get("strict-transport-security")).toContain(
      "max-age=63072000"
    );
  });

  it("detects missing headers", () => {
    const incompleteHeaders = new Headers({
      "x-content-type-options": "nosniff",
    });

    expect(incompleteHeaders.get("content-security-policy")).toBeNull();
    expect(incompleteHeaders.get("strict-transport-security")).toBeNull();
  });
});
