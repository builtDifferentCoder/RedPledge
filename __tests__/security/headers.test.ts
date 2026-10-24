import { describe, expect, it } from "vitest";

import nextConfig, { securityHeaders } from "../../next.config";

describe("Security Headers & CSP Verification", () => {
  it("exports an async headers function that targets all routes", async () => {
    expect(nextConfig.headers).toBeDefined();
    if (nextConfig.headers) {
      const headerList = await nextConfig.headers();
      expect(headerList).toHaveLength(1);
      expect(headerList[0].source).toBe("/:path*");
    }
  });

  it("includes all essential security headers", () => {
    const headerMap = new Map(
      securityHeaders.map((h) => [h.key.toLowerCase(), h.value])
    );

    expect(headerMap.has("strict-transport-security")).toBe(true);
    expect(headerMap.get("strict-transport-security")).toContain(
      "max-age=63072000"
    );
    expect(headerMap.get("strict-transport-security")).toContain(
      "includeSubDomains"
    );
    expect(headerMap.get("strict-transport-security")).toContain("preload");

    expect(headerMap.get("x-content-type-options")).toBe("nosniff");
    expect(headerMap.get("x-frame-options")).toBe("DENY");
    expect(headerMap.get("referrer-policy")).toBe(
      "strict-origin-when-cross-origin"
    );
    expect(headerMap.get("permissions-policy")).toContain("camera=()");
    expect(headerMap.get("permissions-policy")).toContain("microphone=()");
  });

  it("configures a strict Content Security Policy allowing Turnstile, Cal.com, and Plausible", () => {
    const csp = securityHeaders.find(
      (h) => h.key === "Content-Security-Policy"
    )?.value;
    expect(csp).toBeDefined();

    // Default & Fallbacks
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain("base-uri 'self'");
    expect(csp).toContain("form-action 'self'");
    expect(csp).toContain("frame-ancestors 'none'");

    // Cloudflare Turnstile
    expect(csp).toContain("https://challenges.cloudflare.com");

    // Cal.com embed
    expect(csp).toContain("https://app.cal.com");
    expect(csp).toContain("https://cal.com");

    // Plausible analytics
    expect(csp).toContain("https://plausible.io");
  });
});
