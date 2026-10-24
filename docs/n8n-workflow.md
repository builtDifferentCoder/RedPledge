# RedPledge n8n Lead Ingestion & Automation Workflow

This document details the production automation pipeline that receives, cryptographically verifies, and routes prospective client inquiries submitted through the RedPledge web platform.

---

## 1. Pipeline Architecture

```mermaid
flowchart TD
    A["Web Client (/contact)"] -->|"POST /api/contact"| B["Next.js Route Handler"]
    B -->|"1. Rate Limit & Honeypot"| B
    B -->|"2. Turnstile Verification"| B
    B -->|"3. Send Email Notification"| C["Resend API"]
    B -->|"4. Signed Webhook POST"| D["n8n Webhook Endpoint"]

    subgraph n8n Workflow
        D -->|"Header: x-redpledge-signature"| E["Verify HMAC SHA-256"]
        E -->|Valid| F["Upsert Lead into CRM"]
        E -->|Invalid| G["Drop & Alert SecOps"]
        F --> H["Post Alert to Slack / Discord"]
        F --> I["Enqueue Calendar Invite / Autoresponder"]
    end
```

---

## 2. Webhook Specification

- **HTTP Method**: `POST`
- **Content-Type**: `application/json`
- **Webhook Endpoint**: Configured via `N8N_WEBHOOK_URL` in environment variables
- **Timeout & Retry Policy**:
  - The Next.js server applies a 5-second timeout.
  - On network failure or HTTP 5xx responses, the server executes exactly **one automatic retry** with a 200ms exponential backoff.
- **Security Headers**:
  - `x-redpledge-signature`: Hex-encoded HMAC SHA-256 digest of the raw JSON request body computed with `N8N_WEBHOOK_SECRET`.
  - `x-redpledge-timestamp`: ISO 8601 UTC timestamp of submission.

### Webhook Payload Schema

```typescript
export interface LeadWebhookPayload {
  id: string; // UUIDv4 unique lead identifier
  name: string; // Full name of submitter (min 2, max 100 chars)
  email: string; // Work email address
  company: string; // Company or organization name
  services: string[]; // Array of selected practice division IDs
  timeline: string; // "asap" | "1-3-months" | "3-6-months" | "exploratory"
  message: string; // Detailed project requirements and scope
  submittedAt: string; // ISO 8601 UTC timestamp
  clientIp?: string; // Origin IP (resolved securely from reverse proxies)
  userAgent?: string; // Origin client user agent string
}
```

### Example JSON Payload

```json
{
  "id": "c8f2e21b-432d-411a-9642-bfef8b72458e",
  "name": "Alex Vance",
  "email": "alex.vance@blackmesa.tech",
  "company": "Black Mesa Technologies",
  "services": ["ai-automation", "custom-software"],
  "timeline": "1-3-months",
  "message": "We need an n8n workflow pipeline connected with custom microservices to parse inbound telemetry data and sync with our CRM.",
  "submittedAt": "2026-10-24T14:00:00.000Z",
  "clientIp": "198.51.100.42",
  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)..."
}
```

---

## 3. Cryptographic Signature Verification (n8n Node)

To prevent unauthorized spoofing or replay attacks, all incoming requests to the n8n webhook must verify the HMAC SHA-256 signature using the shared secret.

### n8n Code Node Implementation

Insert a **Code Node** directly after the **Webhook Trigger Node** with the following JavaScript:

```javascript
const crypto = require("crypto");

// 1. Retrieve request headers and body
const headers = $input.first().json.headers;
const rawBody = $input.first().json.body;
const receivedSignature = headers["x-redpledge-signature"];
const submissionTimestamp = headers["x-redpledge-timestamp"];

// 2. Secret configured in n8n environment variables
const secret = $env.N8N_WEBHOOK_SECRET;

if (!receivedSignature || !secret) {
  throw new Error(
    "Missing authentication signature or webhook secret configuration"
  );
}

// 3. Prevent replay attacks (reject payloads older than 5 minutes)
if (submissionTimestamp) {
  const requestTime = new Date(submissionTimestamp).getTime();
  const currentTime = Date.now();
  const maxSkewMs = 5 * 60 * 1000; // 5 minutes
  if (Math.abs(currentTime - requestTime) > maxSkewMs) {
    throw new Error(
      "Request timestamp is outside the acceptable tolerance window"
    );
  }
}

// 4. Compute expected HMAC SHA-256
const payloadString =
  typeof rawBody === "string" ? rawBody : JSON.stringify(rawBody);
const expectedSignature = crypto
  .createHmac("sha256", secret)
  .update(payloadString)
  .digest("hex");

// 5. Constant-time comparison
const expectedBuffer = Buffer.from(expectedSignature, "hex");
const receivedBuffer = Buffer.from(receivedSignature, "hex");

if (
  expectedBuffer.length !== receivedBuffer.length ||
  !crypto.timingSafeEqual(expectedBuffer, receivedBuffer)
) {
  throw new Error("HMAC SHA-256 signature verification failed");
}

// Return validated payload to downstream CRM and notification nodes
return [{ json: typeof rawBody === "string" ? JSON.parse(rawBody) : rawBody }];
```

---

## 4. Downstream Workflow Stages

### Stage 1: CRM Lead Ingestion (e.g., HubSpot / Notion / Attio)

1. **Deduplication & Search**: Check if a contact with `email` already exists.
2. **Contact Creation / Update**:
   - `First Name` / `Last Name`: Split from `name`.
   - `Company`: Set to `company`.
   - `Lead Status`: `New Inquiry`.
   - `Lifecycle Stage`: `Lead`.
3. **Deal / Project Opportunity Creation**:
   - `Deal Name`: `[Inquiry] ${company} - ${services.join(', ')}`
   - `Priority`: Flagged as `High` if `timeline === 'asap'`.
   - `Initial Scope`: Populated with `message`.

### Stage 2: Immediate Team Notification (Slack / Discord)

Post a structured notification into `#leads-inbox` using Slack Block Kit:

- **Header**: `⚡ New Inbound Lead: ${company}`
- **Section**:
  - `Contact`: `${name} (<mailto:${email}|${email}>)`
  - `Timeline`: `${timeline}`
  - `Practice Areas`: `${services.join(', ')}`
- **Scope Quote**: `${message}`
- **Action Buttons**:
  - `Open in CRM` (URL link to created contact record)
  - `Reply via Email` (`mailto:${email}`)

### Stage 3: Lead Confirmation Autoresponder

- Send a personalized confirmation acknowledging the specific selected services within 5 minutes.
- Provide a direct link to the Cal.com scheduling embed for clients wanting to bypass email turnaround.

---

## 5. Failover & Reliability Policy

- **No Silent Lead Loss**: The web application never drops a valid inquiry.
- If the n8n endpoint is down or unreachable during Next.js execution:
  1. The Next.js route retries n8n once.
  2. The email notification via Resend delivers the full inquiry payload to engineering leaders.
  3. The API logs a high-visibility warning with the lead UUID and returns HTTP 200 to the client.
- If both Resend and n8n fail:
  1. An error is logged to CloudWatch / Datadog.
  2. HTTP 502 is returned to the client advising them to use the interactive Cal.com embed or direct email.
