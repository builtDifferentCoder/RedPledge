import Script from "next/script";

interface PlausibleAnalyticsProps {
  domain?: string;
}

/**
 * Plausible Analytics integration.
 *
 * Privacy & Performance guarantees:
 * - Cookie-free: Plausible does not use cookies, local storage, or persistent identifiers.
 * - GDPR / CCPA compliant: No personal data (PII) is stored; zero cookie banner required.
 * - Non-blocking: strategy="lazyOnload" defers script loading until browser idle time,
 *   preserving 100% Lighthouse Performance, LCP, and Total Blocking Time (TBT).
 */
export function PlausibleAnalytics({ domain }: PlausibleAnalyticsProps) {
  const activeDomain =
    domain || process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "redpledge.com";

  return (
    <Script
      defer
      data-domain={activeDomain}
      src="https://plausible.io/js/script.js"
      strategy="lazyOnload"
    />
  );
}
