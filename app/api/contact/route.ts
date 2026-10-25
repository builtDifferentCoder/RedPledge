import { type NextRequest, NextResponse } from "next/server";

import {
  handleLeadDeliveryResults,
  type LeadPayload,
  sendLeadEmail,
  sendLeadToN8n,
} from "@/lib/contact-delivery";
import { EnvValidationError } from "@/lib/env";
import { contactRateLimiter } from "@/lib/rate-limiter";
import { contactFormSchema } from "@/lib/schema/contact";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(request: NextRequest) {
  try {
    // 1. Resolve client IP for rate limiting and audit logging
    const forwardedFor = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");
    const clientIp = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : (realIp ?? "127.0.0.1");

    // 2. Rate limiting check (in-memory behind IRateLimiter interface)
    const rateLimit = contactRateLimiter.check(clientIp);
    if (!rateLimit.success) {
      const retryAfterSec = Math.max(
        1,
        Math.ceil((rateLimit.resetAt - Date.now()) / 1000)
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Too many requests from this address. Please wait a few minutes before submitting again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": retryAfterSec.toString(),
          },
        }
      );
    }

    // 3. Parse JSON body
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          error: "Malformed request payload. JSON body is required.",
        },
        { status: 400 }
      );
    }

    // 4. Validate payload against shared Zod schema
    const parseResult = contactFormSchema.safeParse(rawBody);
    if (!parseResult.success) {
      console.warn(
        "[CONTACT_API] 400 Bad Request - Validation failed:",
        JSON.stringify(parseResult.error.flatten().fieldErrors)
      );
      return NextResponse.json(
        {
          success: false,
          error: "Invalid form submission data.",
          issues: parseResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parseResult.data;

    // 5. Honeypot check: if filled, return 200 silently without dispatching to any channel
    if (data.botField && data.botField.trim().length > 0) {
      console.warn(
        `[HONEYPOT] Dropped bot submission from IP ${clientIp}. Honeypot value: "${data.botField}"`
      );
      return NextResponse.json(
        {
          success: true,
          message:
            "Thank you! Your inquiry has been received. Our engineering leadership will respond within 24 business hours.",
        },
        { status: 200 }
      );
    }

    // 6. Cloudflare Turnstile verification
    const turnstileResult = await verifyTurnstileToken(
      data.turnstileToken,
      clientIp
    );
    if (!turnstileResult.success) {
      return NextResponse.json(
        {
          success: false,
          error:
            turnstileResult.error ??
            "Security challenge verification failed. Please try again.",
        },
        { status: 400 }
      );
    }

    // 7. Construct immutable lead payload
    const leadPayload: LeadPayload = {
      id: crypto.randomUUID(),
      name: data.name,
      email: data.email,
      company: data.company,
      services: data.services,
      timeline: data.timeline,
      message: data.message,
      submittedAt: new Date().toISOString(),
      clientIp,
      userAgent: request.headers.get("user-agent") ?? undefined,
    };

    // 8. Process lead delivery (Resend email + n8n webhook with HMAC, timeout, retry, & failure policy)
    const [emailResult, n8nResult] = await Promise.all([
      sendLeadEmail(leadPayload),
      sendLeadToN8n(leadPayload),
    ]);

    const deliveryResult = handleLeadDeliveryResults(
      leadPayload,
      emailResult,
      n8nResult
    );

    if (deliveryResult.status === 502) {
      return NextResponse.json(
        {
          success: false,
          error: deliveryResult.clientMessage,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: deliveryResult.clientMessage,
        leadId: leadPayload.id,
      },
      { status: 200 }
    );
  } catch (unexpectedError) {
    if (unexpectedError instanceof EnvValidationError) {
      console.error(
        "[CONTACT_API] Environment configuration missing in production:",
        unexpectedError.message
      );
      return NextResponse.json(
        {
          success: false,
          error:
            "Lead delivery service is temporarily offline for maintenance. Please email us directly at awais@support.redpledge.tech.",
        },
        { status: 502 }
      );
    }

    // Log unexpected errors securely on server; never leak internal traces to client
    console.error(
      "[CONTACT_API] Unhandled error processing contact submission:",
      unexpectedError
    );
    return NextResponse.json(
      {
        success: false,
        error:
          "An unexpected error occurred while processing your inquiry. Please reach us directly at awais@support.redpledge.tech.",
      },
      { status: 500 }
    );
  }
}
