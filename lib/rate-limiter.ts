export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  resetAt: number; // Unix timestamp in milliseconds
}

export interface IRateLimiter {
  check(identifier: string): Promise<RateLimitResult> | RateLimitResult;
  reset(identifier?: string): void;
}

export interface MemoryRateLimiterOptions {
  limit?: number; // max requests allowed per window (default: 5)
  windowMs?: number; // window duration in ms (default: 10 minutes)
}

/**
 * In-memory sliding window rate limiter implementation.
 * Sits behind the IRateLimiter interface so Upstash Redis or Cloudflare KV can drop in seamlessly.
 */
export class MemoryRateLimiter implements IRateLimiter {
  private readonly limit: number;
  private readonly windowMs: number;
  private readonly storage: Map<string, number[]>;

  constructor(options: MemoryRateLimiterOptions = {}) {
    this.limit = options.limit ?? 5;
    this.windowMs = options.windowMs ?? 10 * 60 * 1000; // 10 minutes
    this.storage = new Map();
  }

  check(identifier: string): RateLimitResult {
    const now = Date.now();
    const windowStart = now - this.windowMs;

    const timestamps = this.storage.get(identifier) ?? [];
    // Discard timestamps older than the current sliding window
    const validTimestamps = timestamps.filter((time) => time > windowStart);

    if (validTimestamps.length >= this.limit) {
      const oldestValid = validTimestamps[0] ?? now;
      const resetAt = oldestValid + this.windowMs;
      this.storage.set(identifier, validTimestamps);

      return {
        success: false,
        limit: this.limit,
        remaining: 0,
        resetAt,
      };
    }

    validTimestamps.push(now);
    this.storage.set(identifier, validTimestamps);

    return {
      success: true,
      limit: this.limit,
      remaining: this.limit - validTimestamps.length,
      resetAt: now + this.windowMs,
    };
  }

  reset(identifier?: string): void {
    if (identifier) {
      this.storage.delete(identifier);
    } else {
      this.storage.clear();
    }
  }
}

// Global singleton rate limiter for the contact endpoint (5 requests per 10 minutes per IP)
export const contactRateLimiter = new MemoryRateLimiter({
  limit: 5,
  windowMs: 10 * 60 * 1000,
});
