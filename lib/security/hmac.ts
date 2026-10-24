import { createHmac, timingSafeEqual } from "crypto";

export const HMAC_HEADER_NAME = "x-redpledge-signature";
export const TIMESTAMP_HEADER_NAME = "x-redpledge-timestamp";

/**
 * Computes an HMAC SHA-256 signature for the given payload using the provided secret.
 */
export function signPayload(payload: string, secret: string): string {
  if (!secret) {
    throw new Error("HMAC signing secret must be provided");
  }
  return createHmac("sha256", secret).update(payload).digest("hex");
}

/**
 * Verifies an HMAC SHA-256 signature using constant-time comparison.
 */
export function verifySignature(
  payload: string,
  secret: string,
  signature: string
): boolean {
  if (!payload || !secret || !signature) {
    return false;
  }

  try {
    const expected = signPayload(payload, secret);
    const expectedBuffer = Buffer.from(expected, "hex");
    const signatureBuffer = Buffer.from(signature, "hex");

    if (expectedBuffer.length !== signatureBuffer.length) {
      return false;
    }

    return timingSafeEqual(expectedBuffer, signatureBuffer);
  } catch {
    return false;
  }
}
