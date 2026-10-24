import { describe, expect, it } from "vitest";

import { MemoryRateLimiter } from "@/lib/rate-limiter";

describe("MemoryRateLimiter (In-Memory IRateLimiter)", () => {
  it("permits requests up to the configured limit", () => {
    const limiter = new MemoryRateLimiter({ limit: 3, windowMs: 10_000 });
    const ip = "192.168.1.1";

    const res1 = limiter.check(ip);
    expect(res1.success).toBe(true);
    expect(res1.remaining).toBe(2);

    const res2 = limiter.check(ip);
    expect(res2.success).toBe(true);
    expect(res2.remaining).toBe(1);

    const res3 = limiter.check(ip);
    expect(res3.success).toBe(true);
    expect(res3.remaining).toBe(0);
  });

  it("blocks requests that exceed the limit within the sliding window", () => {
    const limiter = new MemoryRateLimiter({ limit: 2, windowMs: 10_000 });
    const ip = "192.168.1.2";

    expect(limiter.check(ip).success).toBe(true);
    expect(limiter.check(ip).success).toBe(true);

    const blocked = limiter.check(ip);
    expect(blocked.success).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.resetAt).toBeGreaterThan(Date.now());
  });

  it("maintains separate rate limits for different identifiers", () => {
    const limiter = new MemoryRateLimiter({ limit: 2, windowMs: 10_000 });
    const ipA = "10.0.0.1";
    const ipB = "10.0.0.2";

    limiter.check(ipA);
    limiter.check(ipA);
    expect(limiter.check(ipA).success).toBe(false);

    // ipB has not made any requests yet
    const resB = limiter.check(ipB);
    expect(resB.success).toBe(true);
    expect(resB.remaining).toBe(1);
  });

  it("resets limits when reset() is explicitly called", () => {
    const limiter = new MemoryRateLimiter({ limit: 1, windowMs: 10_000 });
    const ip = "172.16.0.5";

    expect(limiter.check(ip).success).toBe(true);
    expect(limiter.check(ip).success).toBe(false);

    limiter.reset(ip);
    expect(limiter.check(ip).success).toBe(true);
  });

  it("expires old timestamps outside the sliding window", async () => {
    const shortWindowMs = 50; // 50ms window
    const limiter = new MemoryRateLimiter({
      limit: 1,
      windowMs: shortWindowMs,
    });
    const ip = "10.10.10.10";

    expect(limiter.check(ip).success).toBe(true);
    expect(limiter.check(ip).success).toBe(false);

    // Wait for the window to expire
    await new Promise((resolve) => setTimeout(resolve, 60));

    // Request should now be accepted again
    expect(limiter.check(ip).success).toBe(true);
  });
});
