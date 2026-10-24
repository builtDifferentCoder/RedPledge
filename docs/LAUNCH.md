# RedPledge Production Launch & Operations Runbook

This runbook outlines the complete end-to-end launch procedure, deployment infrastructure, domain routing, security policies, and rollback mechanisms for **RedPledge**.

---

## 1. Vercel Step-by-Step Setup

RedPledge is optimized for zero-configuration, edge-cached hosting on **Vercel**.

### Step 1.1: Git Integration

1. Log in to [Vercel](https://vercel.com).
2. Click **Add New...** > **Project**.
3. Under **Import Git Repository**, select the `builtDifferentCoder/RedPledge` repository.
4. If not visible, click **Configure GitHub App** to grant Vercel read/write access to the repository.

### Step 1.2: Project & Build Settings

Configure the build and framework settings:

- **Framework Preset**: `Next.js`
- **Root Directory**: `./` (default)
- **Build Command**: `pnpm build` (runs the automated placeholder gate `pnpm check:placeholders` followed by `next build`)
- **Output Directory**: `.next` (Next.js default)
- **Install Command**: `pnpm install`
- **Node.js Version**: Navigate to **Project Settings** > **General** > **Node.js Version** and select **`22.x`** (matching `.nvmrc` and `engines.node`).

### Step 1.3: Branching & Deployments

- **Production Branch**: Set to `main`. Every pull request merged into `main` automatically triggers a zero-downtime Production Deployment assigned to `redpledge.com`.
- **Preview Deployments**: Automatically enabled on all GitHub Pull Requests. Vercel comments on each PR with an isolated preview URL (`redpledge-git-<branch>-builtdifferentcoder.vercel.app`).

---

## 2. Environment Variables Matrix

Configure these environment variables in **Vercel Project Settings > Environment Variables**:

| Variable Name                    | Environments                     | Source / Where to Get It                                                                 | Required in Prod?     | Client / Server | Example Value                                                        |
| -------------------------------- | -------------------------------- | ---------------------------------------------------------------------------------------- | --------------------- | --------------- | -------------------------------------------------------------------- |
| `NODE_ENV`                       | Production, Preview, Development | Managed automatically by Vercel (`production` or `development`)                          | System Managed        | Server          | `production`                                                         |
| `NEXT_PUBLIC_SITE_URL`           | Production, Preview, Development | The canonical public domain for the environment                                          | **Yes**               | Client & Server | `https://redpledge.com` (Prod)<br>`https://$VERCEL_URL` (Preview)    |
| `MOCK_INTEGRATIONS`              | Development, CI, Test            | Set to `0` or omit in Production. Set to `1` in local test/preview to stub external APIs | **No** (Omit in Prod) | Server          | `0` (Prod)<br>`1` (Dev/CI)                                           |
| `RESEND_API_KEY`                 | Production, Preview              | [Resend Dashboard](https://resend.com/api-keys) > Create API Key                         | **Yes** (in Prod)     | Server only     | `re_1234567890abcdef...`                                             |
| `CONTACT_NOTIFICATION_EMAIL`     | Production, Preview, Development | Internal agency email inbox to receive inbound client notifications                      | **Yes**               | Server only     | `leads@redpledge.tech`                                               |
| `CONTACT_FROM_EMAIL`             | Production, Preview, Development | Verified sending identity configured in Resend Domains                                   | **Yes**               | Server only     | `RedPledge <leads@redpledge.com>`                                    |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Production, Preview, Development | [Cloudflare Dashboard](https://dash.cloudflare.com/) > Turnstile > Sites                 | **Yes**               | Client & Server | `0x4AAAAAA...` (Prod)<br>`1x00000000000000000000AA` (Dev)            |
| `TURNSTILE_SECRET_KEY`           | Production, Preview              | Cloudflare Turnstile Site Settings > Secret Key                                          | **Yes** (in Prod)     | Server only     | `0x4AAAAAA...` (Prod)<br>`1x0000000000000000000000000000000AA` (Dev) |
| `N8N_WEBHOOK_URL`                | Production, Preview              | n8n Workflow Webhook Trigger Node > Production URL                                       | **Yes** (in Prod)     | Server only     | `https://automation.redpledge.tech/webhook/lead`                     |
| `N8N_WEBHOOK_SECRET`             | Production, Preview              | Generated cryptographic secret (32+ chars) used for HMAC-SHA256 signature verification   | **Yes** (in Prod)     | Server only     | `9f8e7d6c5b4a3210fedcba9876543210...`                                |
| `NEXT_PUBLIC_CAL_LINK`           | Production, Preview, Development | [Cal.com](https://cal.com) > Event Types > Link slug                                     | **Yes**               | Client & Server | `redpledge/discovery-call`                                           |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`   | Production, Preview, Development | [Plausible Dashboard](https://plausible.io) > Add Website domain                         | **Yes**               | Client & Server | `redpledge.com`                                                      |

---

## 3. DNS Configuration & Custom Domains

### Step 3.1: Add Domains to Vercel

In the Vercel Dashboard, go to **Settings > Domains** and add:

1. `redpledge.com`
2. `www.redpledge.com`

### Step 3.2: Configure DNS Records at Domain Registrar

Add the following DNS records at your registrar or DNS provider (e.g. Cloudflare, Namecheap, Route 53):

| Type      | Name / Host              | Target / Value         | TTL           | Note                                      |
| --------- | ------------------------ | ---------------------- | ------------- | ----------------------------------------- |
| **A**     | `@` (or `redpledge.com`) | `76.76.21.21`          | Auto (or 300) | Points apex to Vercel global Anycast edge |
| **CNAME** | `www`                    | `cname.vercel-dns.com` | Auto (or 300) | Points `www` subdomain to Vercel DNS      |
| **TXT**   | `@`                      | `_vercel=...`          | Auto          | Added if required for domain verification |

### Step 3.3: SSL / TLS Certificate

Vercel automatically issues and auto-renews free Let's Encrypt SSL certificates for both `redpledge.com` and `www.redpledge.com` as soon as DNS propagation is verified.

---

## 4. WWW Canonical Redirect

To prevent duplicate content penalties in Google Search and unify analytics:

1. In Vercel **Settings > Domains**, locate `www.redpledge.com`.
2. Click **Edit** and choose **Redirect to redpledge.com**.
3. Select **Status Code: 308 Permanent Redirect**.
4. Result: Any user or bot visiting `https://www.redpledge.com/any/path` is redirected with HTTP 308 to `https://redpledge.com/any/path`.

---

## 5. Google Search Console & Sitemap Submission

### Step 5.1: Property Verification

1. Open [Google Search Console](https://search.google.com/search-console).
2. Choose **Domain** property and enter `redpledge.com`.
3. Copy the TXT verification record provided by Google (e.g., `google-site-verification=...`).
4. Add the record at your DNS registrar:
   - **Type**: `TXT`
   - **Name**: `@`
   - **Value**: `google-site-verification=...`
5. Click **Verify** in Search Console.

### Step 5.2: Sitemap Submission

1. In Google Search Console, navigate to **Sitemaps** in the left sidebar.
2. Under **Add a new sitemap**, enter:
   `https://redpledge.com/sitemap.xml`
3. Click **Submit**.
4. Verify status displays **Success** with valid discovered URLs (`/`, `/services`, `/services/*`, `/work`, `/about`, `/contact`, `/privacy`, `/terms`).

### Step 5.3: Robots.txt & URL Inspection

- Confirm `https://redpledge.com/robots.txt` responds with:
  ```text
  User-Agent: *
  Allow: /
  Disallow: /api/
  Disallow: /styleguide

  Sitemap: https://redpledge.com/sitemap.xml
  ```
- Use Search Console's **URL Inspection Tool** to inspect `https://redpledge.com` and request indexing.

---

## 6. Plausible Privacy-Friendly Analytics Setup

### Zero-Cookie Guarantee

- **Script Location**: `components/analytics/PlausibleAnalytics.tsx` rendered non-blocking in `app/layout.tsx`.
- **Loading Strategy**: `strategy="lazyOnload"` + `defer`. The analytics script is fetched during browser idle time and never delays FCP, LCP, or TBT.
- **Cookie-Free & GDPR-Compliant**: Plausible uses a rotating daily cryptographic hash (`hash(daily_salt + website_domain + ip_address + user_agent)`).
- **No Cookie Consent Banner Needed**: Because no cookies, local storage, or personal identifiable information (PII) are stored, no cookie consent banner or GDPR opt-in modal is required by law.

---

## 7. Legal Review & Sign-Off Checklist

Before announcing the commercial launch:

- [ ] **Privacy Policy (`/privacy`)**:
  - Replace agency placeholder corporate addresses with legal registered entity name and jurisdiction.
  - Review and confirm data processors list (Resend, n8n, Cloudflare Turnstile, Plausible, Cal.com).
- [ ] **Terms of Service (`/terms`)**:
  - Review governing law jurisdiction and dispute arbitration clauses with legal counsel.
  - Confirm intellectual property transfer warranties and limitation of liability caps.
- [ ] **Production Banner Check**:
  - Confirm that `LegalTodoBanner` automatically unmounts in production:
    ```tsx
    if (process.env.NODE_ENV === "production") return null;
    ```
- [ ] **Email Channel Verification**:
  - Send a test lead through `/contact` to confirm notification delivery to `CONTACT_NOTIFICATION_EMAIL`.

---

## 8. Real Case Studies Publishing Workflow

Case studies are authored as MDX documents in `content/work/*.mdx`.

### Publishing Steps:

1. Open the target case study in `content/work/<slug>.mdx`.
2. Update frontmatter metadata:
   - Change `draft: true` to **`draft: false`**.
   - Ensure all client approval signatures and non-disclosure requirements are satisfied.
   - Verify metrics (`outcome.metrics`) reflect verified client outcomes.
3. Commit and open a PR to `main`:
   ```bash
   git checkout -b publish/case-study-<slug>
   git commit -am "feat(work): publish case study <slug>"
   git push -u origin publish/case-study-<slug>
   ```
4. When merged to `main`, the case study is automatically prerendered, added to the `/work` grid, included in `/sitemap.xml`, and linked on corresponding `/services/[slug]` pages.

---

## 9. Automated Placeholder Content Gate

To guarantee that draft mock text or unfinished copy never reaches production:

- **Prohibited Keywords**: `TODO` and `Lorem` (case-insensitive words).
- **Scanning Script**: `scripts/check-placeholders.mjs`.
- **Build Integration**:
  ```json
  "build": "pnpm check:placeholders && next build"
  ```
- **CI Enforcement**: The `Quality Checks` job in `.github/workflows/ci.yml` runs `pnpm check:placeholders`.
- **Failure Behavior**: If any published page or content file in `content/` or `app/` contains `TODO` or `Lorem`, the build immediately terminates with exit code 1, blocking both PR merges and production deployments.

---

## 10. Post-Deploy Smoke Workflow & Automated Incident Alerting

Following every deployment, the GitHub Actions smoke test workflow ([.github/workflows/smoke.yml](file:///c:/Users/HP/Downloads/redpledge/.github/workflows/smoke.yml)) verifies live site integrity.

### What It Tests:

1. **HTTP 200 OK** on all key routes (`/`, `/services`, `/services/*`, `/work`, `/about`, `/contact`, `/privacy`, `/terms`, `/sitemap.xml`, `/robots.txt`).
2. **Page Title Integrity**: Validates non-empty `<title>` tags containing the brand name `RedPledge`.
3. **Security Headers**: Verifies HSTS (`max-age=63072000`), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and the strict `Content-Security-Policy`.
4. **Contact API Health**: Validates that `/api/contact` properly handles GET (405 Method Not Allowed) and empty POST (400 Bad Request with validation errors), with zero 500 server crashes.

### Manual Triggering:

```bash
gh workflow run smoke.yml -f url=https://redpledge.com
```

### Automated Failure Alerting:

If any smoke test check fails, the workflow immediately fails loudly and opens a **Critical Incident GitHub Issue** with diagnostic logs and recommended rollback steps.

---

## 11. Rollback Procedure

If a critical bug or regression is detected in production, execute the rollback procedure below immediately.

### Option A: Instant Rollback via Vercel Dashboard (< 10 seconds, Zero Rebuild)

1. Open the [Vercel Dashboard](https://vercel.com) and navigate to the `redpledge` project.
2. Click the **Deployments** tab.
3. Locate the last known healthy deployment (marked with a green checkmark prior to the current incident).
4. Click the three dots menu (**...**) on that deployment and select **Instant Rollback** (or **Promote to Production**).
5. Confirm the action.
6. **Result**: Vercel instantaneously shifts 100% of live Anycast edge traffic back to the healthy deployment artifact. No rebuild or redeployment is required.

### Option B: Git Revert Workflow

To permanently reconcile Git history after an emergency rollback:

1. Switch to `main` locally:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Revert the problematic merge commit:
   ```bash
   git revert -m 1 <MERGE_COMMIT_SHA> -m "revert: rollback problematic production release"
   ```
3. Push to `main`:
   ```bash
   git push origin main
   ```
4. Verify that CI passes and triggers a clean production deployment.
5. Re-run post-deploy smoke tests:
   ```bash
   gh workflow run smoke.yml -f url=https://redpledge.com
   ```
