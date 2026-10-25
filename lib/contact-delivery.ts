import { Resend } from "resend";

import { getEnv } from "@/lib/env";
import {
  HMAC_HEADER_NAME,
  signPayload,
  TIMESTAMP_HEADER_NAME,
} from "@/lib/security/hmac";

export interface LeadPayload {
  id: string;
  name: string;
  email: string;
  company: string;
  services: string[];
  timeline: string;
  message: string;
  submittedAt: string;
  clientIp?: string;
  userAgent?: string;
}

export interface DeliveryChannelResult {
  success: boolean;
  channel: "email" | "n8n";
  error?: string;
}

export interface DeliveryResult {
  status: 200 | 502;
  success: boolean;
  clientMessage: string;
  emailSuccess: boolean;
  n8nSuccess: boolean;
}

/**
 * Dispatches an email notification via Resend.
 * In MOCK_INTEGRATIONS mode, skips external network call and returns simulated success.
 */
export async function sendLeadEmail(
  lead: LeadPayload
): Promise<DeliveryChannelResult> {
  const env = getEnv();

  // Mock mode for local testing, E2E, and CI
  if (
    env.MOCK_INTEGRATIONS ||
    env.NODE_ENV === "test" ||
    (env.NODE_ENV === "development" && !env.RESEND_API_KEY)
  ) {
    if (process.env.TEST_MOCK_RESEND_FAIL === "true") {
      return {
        success: false,
        channel: "email",
        error: "Simulated Resend API failure",
      };
    }
    return { success: true, channel: "email" };
  }

  if (!env.RESEND_API_KEY) {
    return {
      success: false,
      channel: "email",
      error: "RESEND_API_KEY not configured",
    };
  }

  try {
    const resend = new Resend(env.RESEND_API_KEY);

    const emailHtml = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 2px solid #1a0505; border-radius: 8px; background-color: #fff8f3;">
        <h2 style="color: #630000; margin-top: 0;">New Lead Inquiry: ${escapeHtml(lead.company)}</h2>
        <p style="font-size: 14px; color: #1a0505;"><strong>Lead ID:</strong> ${lead.id}</p>
        <p style="font-size: 14px; color: #1a0505;"><strong>Submitted:</strong> ${lead.submittedAt}</p>
        <hr style="border: none; border-top: 1px solid #1a0505; margin: 20px 0;" />
        <p style="font-size: 15px; color: #1a0505;"><strong>Full Name:</strong> ${escapeHtml(lead.name)}</p>
        <p style="font-size: 15px; color: #1a0505;"><strong>Work Email:</strong> <a href="mailto:${escapeHtml(lead.email)}">${escapeHtml(lead.email)}</a></p>
        <p style="font-size: 15px; color: #1a0505;"><strong>Company:</strong> ${escapeHtml(lead.company)}</p>
        <p style="font-size: 15px; color: #1a0505;"><strong>Services of Interest:</strong> ${escapeHtml(lead.services.join(", "))}</p>
        <p style="font-size: 15px; color: #1a0505;"><strong>Timeline:</strong> ${escapeHtml(lead.timeline)}</p>
        <div style="margin-top: 16px; padding: 16px; background-color: #ffffff; border: 1.5px solid #1a0505; border-radius: 6px;">
          <p style="margin: 0; font-weight: bold; color: #1a0505;">Project Scope / Message:</p>
          <p style="margin-top: 8px; font-size: 14px; color: #1a0505; white-space: pre-wrap;">${escapeHtml(lead.message)}</p>
        </div>
        ${lead.clientIp ? `<p style="font-size: 12px; color: #777; margin-top: 24px;">Client IP: ${escapeHtml(lead.clientIp)}</p>` : ""}
      </div>
    `;

    const { error } = await resend.emails.send({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_NOTIFICATION_EMAIL],
      subject: `[RedPledge Lead] ${lead.company} - ${lead.name}`,
      html: emailHtml,
      replyTo: lead.email,
    });

    if (error) {
      console.error("[RESEND] API error sending lead email:", error);
      return {
        success: false,
        channel: "email",
        error: error.message,
      };
    }

    return { success: true, channel: "email" };
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    console.error("[RESEND] Unexpected error delivering lead email:", errorMsg);
    return {
      success: false,
      channel: "email",
      error: errorMsg,
    };
  }
}

/**
 * Sends the lead to an n8n webhook endpoint with HMAC SHA-256 signature header.
 * Uses a 5-second timeout and exactly one automatic retry on failure.
 */
export async function sendLeadToN8n(
  lead: LeadPayload
): Promise<DeliveryChannelResult> {
  const env = getEnv();

  // Mock mode for local testing, E2E, and CI
  if (
    env.MOCK_INTEGRATIONS ||
    env.NODE_ENV === "test" ||
    (env.NODE_ENV === "development" &&
      (!env.N8N_WEBHOOK_URL || !env.N8N_WEBHOOK_SECRET))
  ) {
    if (process.env.TEST_MOCK_N8N_FAIL === "true") {
      return {
        success: false,
        channel: "n8n",
        error: "Simulated n8n webhook failure",
      };
    }
    return { success: true, channel: "n8n" };
  }

  if (!env.N8N_WEBHOOK_URL || !env.N8N_WEBHOOK_SECRET) {
    return {
      success: false,
      channel: "n8n",
      error: "N8N_WEBHOOK_URL or N8N_WEBHOOK_SECRET not configured",
    };
  }

  const payloadString = JSON.stringify(lead);
  const signature = signPayload(payloadString, env.N8N_WEBHOOK_SECRET);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    [HMAC_HEADER_NAME]: signature,
    [TIMESTAMP_HEADER_NAME]: lead.submittedAt,
  };

  const attemptPost = async (): Promise<Response> => {
    return fetch(env.N8N_WEBHOOK_URL!, {
      method: "POST",
      headers,
      body: payloadString,
      signal: AbortSignal.timeout(5000), // 5-second timeout per attempt
    });
  };

  // Attempt 1
  try {
    const response = await attemptPost();
    if (response.ok) {
      return { success: true, channel: "n8n" };
    }
    console.warn(
      `[N8N] First attempt failed with HTTP ${response.status}. Retrying in 200ms...`
    );
  } catch (firstErr) {
    console.warn(
      `[N8N] First attempt threw network/timeout error: ${firstErr}. Retrying in 200ms...`
    );
  }

  // Wait 200ms before retry
  await new Promise((resolve) => setTimeout(resolve, 200));

  // Attempt 2 (One retry)
  try {
    const retryResponse = await attemptPost();
    if (retryResponse.ok) {
      return { success: true, channel: "n8n" };
    }
    const errorText = await retryResponse.text().catch(() => "");
    console.error(
      `[N8N] Retry attempt failed with HTTP ${retryResponse.status}: ${errorText}`
    );
    return {
      success: false,
      channel: "n8n",
      error: `n8n responded with HTTP ${retryResponse.status}`,
    };
  } catch (secondErr) {
    const errorMsg =
      secondErr instanceof Error ? secondErr.message : String(secondErr);
    console.error(`[N8N] Retry attempt failed: ${errorMsg}`);
    return {
      success: false,
      channel: "n8n",
      error: errorMsg,
    };
  }
}

/**
 * Lead Failure Policy Evaluator:
 * - A lead must NEVER be lost silently.
 * - If both n8n and email fail -> return 502 with friendly message.
 * - If one succeeds and one fails -> return 200 success to user and log failure.
 * - If both succeed -> return 200.
 */
export function handleLeadDeliveryResults(
  lead: LeadPayload,
  emailResult: DeliveryChannelResult,
  n8nResult: DeliveryChannelResult
): DeliveryResult {
  const emailSuccess = emailResult.success;
  const n8nSuccess = n8nResult.success;

  if (!emailSuccess && !n8nSuccess) {
    console.error(
      `[CRITICAL_LEAD_FAILURE] All delivery channels failed for lead ${lead.id} (${lead.email}):`,
      {
        emailError: emailResult.error,
        n8nError: n8nResult.error,
      }
    );

    return {
      status: 502,
      success: false,
      clientMessage:
        "We were unable to process your inquiry at this moment. Please try booking a call directly or contact us at awais@support.redpledge.tech.",
      emailSuccess: false,
      n8nSuccess: false,
    };
  }

  if (emailSuccess && !n8nSuccess) {
    console.warn(
      `[LEAD_PARTIAL_DELIVERY] n8n webhook failed for lead ${lead.id}, but Resend notification delivered:`,
      n8nResult.error
    );
  } else if (!emailSuccess && n8nSuccess) {
    console.warn(
      `[LEAD_PARTIAL_DELIVERY] Resend email failed for lead ${lead.id}, but n8n webhook captured lead:`,
      emailResult.error
    );
  } else {
    console.log(
      `[LEAD_SUCCESS] Lead ${lead.id} successfully delivered to all channels.`
    );
  }

  return {
    status: 200,
    success: true,
    clientMessage:
      "Thank you! Your inquiry has been received. Our engineering leadership will respond within 24 business hours.",
    emailSuccess,
    n8nSuccess,
  };
}

/**
 * Convenience orchestrator for lead delivery
 */
export async function processLeadDelivery(
  lead: LeadPayload
): Promise<DeliveryResult> {
  const [emailResult, n8nResult] = await Promise.all([
    sendLeadEmail(lead),
    sendLeadToN8n(lead),
  ]);

  return handleLeadDeliveryResults(lead, emailResult, n8nResult);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
