#!/usr/bin/env node

/**
 * Production Post-Deploy Smoke Test Suite
 *
 * Verifies live deployments against:
 * 1. HTTP 200 status on all critical routes (homepage, services, work, about, legal, sitemap, robots)
 * 2. Proper HTML page rendering with non-empty <title> tags
 * 3. Security headers (HSTS, X-Content-Type-Options, CSP, Referrer-Policy, Permissions-Policy)
 * 4. Contact API health (GET returns 405 Method Not Allowed, invalid POST returns 400, no 500s)
 */

const targetUrl = (
  process.argv[2] ||
  process.env.DEPLOY_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://redpledge.com"
).replace(/\/$/, "");

console.log(`\n🔍 Starting post-deploy smoke test against: ${targetUrl}`);

const keyPages = [
  { path: "/", checkTitle: true },
  { path: "/services", checkTitle: true },
  { path: "/services/ai-automation", checkTitle: true },
  { path: "/services/web-development", checkTitle: true },
  { path: "/services/app-development", checkTitle: true },
  { path: "/services/custom-software", checkTitle: true },
  { path: "/services/support-maintenance", checkTitle: true },
  { path: "/work", checkTitle: true },
  { path: "/about", checkTitle: true },
  { path: "/contact", checkTitle: true },
  { path: "/privacy", checkTitle: true },
  { path: "/terms", checkTitle: true },
  { path: "/sitemap.xml", checkTitle: false },
  { path: "/robots.txt", checkTitle: false },
];

const failures = [];

async function testRoute(page) {
  const url = `${targetUrl}${page.path}`;
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "RedPledge-SmokeTest/1.0",
      },
    });

    if (res.status !== 200) {
      failures.push({
        check: `HTTP 200 on ${page.path}`,
        error: `Received HTTP ${res.status} (${res.statusText})`,
      });
      console.log(`  ❌ ${page.path} - HTTP ${res.status}`);
      return;
    }

    const contentType = res.headers.get("content-type") || "";

    // Check security headers on first HTML page
    if (page.path === "/" && contentType.includes("text/html")) {
      checkSecurityHeaders(res.headers);
    }

    // Title check for HTML pages
    if (page.checkTitle && contentType.includes("text/html")) {
      const text = await res.text();
      const titleMatch = text.match(/<title[^>]*>([^<]+)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : null;

      if (!title || title.length === 0) {
        failures.push({
          check: `Title tag on ${page.path}`,
          error: "Missing or empty <title> tag",
        });
        console.log(`  ❌ ${page.path} - Missing <title>`);
      } else if (!title.includes("RedPledge")) {
        failures.push({
          check: `Brand in Title on ${page.path}`,
          error: `Title "${title}" does not contain "RedPledge"`,
        });
        console.log(`  ⚠️ ${page.path} - Title: "${title}"`);
      } else {
        console.log(`  ✅ ${page.path} - 200 OK (Title: "${title}")`);
      }
    } else {
      console.log(`  ✅ ${page.path} - 200 OK (${contentType.split(";")[0]})`);
    }
  } catch (err) {
    failures.push({
      check: `Fetch ${page.path}`,
      error: err.message,
    });
    console.log(`  ❌ ${page.path} - Connection error: ${err.message}`);
  }
}

function checkSecurityHeaders(headers) {
  const isHttps = targetUrl.startsWith("https://");

  const requiredHeaders = [
    {
      name: "x-content-type-options",
      expected: "nosniff",
      validate: (v) => v === "nosniff",
    },
    {
      name: "x-frame-options",
      expected: "DENY",
      validate: (v) => v === "DENY",
    },
    {
      name: "referrer-policy",
      expected: "strict-origin-when-cross-origin",
      validate: (v) => v.includes("strict-origin-when-cross-origin"),
    },
    {
      name: "permissions-policy",
      expected: "camera=(), microphone=()",
      validate: (v) => v.includes("camera=()") && v.includes("microphone=()"),
    },
    {
      name: "content-security-policy",
      expected: "default-src 'self'",
      validate: (v) =>
        v.includes("default-src 'self'") &&
        v.includes("challenges.cloudflare.com") &&
        v.includes("plausible.io") &&
        v.includes("app.cal.com"),
    },
  ];

  if (isHttps) {
    requiredHeaders.push({
      name: "strict-transport-security",
      expected: "max-age=63072000; includeSubDomains; preload",
      validate: (v) =>
        v.includes("max-age=") && v.includes("includeSubDomains"),
    });
  }

  console.log("\n🛡️  Checking Security Headers on /:");
  for (const h of requiredHeaders) {
    const value = headers.get(h.name);
    if (!value) {
      failures.push({
        check: `Security Header: ${h.name}`,
        error: `Missing header "${h.name}"`,
      });
      console.log(`  ❌ Missing: ${h.name}`);
    } else if (!h.validate(value)) {
      failures.push({
        check: `Security Header Value: ${h.name}`,
        error: `Invalid value: "${value}". Expected pattern: "${h.expected}"`,
      });
      console.log(`  ❌ Invalid ${h.name}: "${value}"`);
    } else {
      console.log(`  ✅ ${h.name}: OK`);
    }
  }
}

async function testContactApiHealth() {
  console.log("\n📬 Checking Contact API Health (/api/contact):");
  const apiUrl = `${targetUrl}/api/contact`;

  // Check 1: GET method should return 405 Method Not Allowed (NOT 500)
  try {
    const res = await fetch(apiUrl, { method: "GET" });
    if (res.status === 405) {
      console.log("  ✅ GET /api/contact - 405 Method Not Allowed (Correct)");
    } else {
      failures.push({
        check: "Contact API GET handling",
        error: `Expected HTTP 405, got HTTP ${res.status}`,
      });
      console.log(`  ❌ GET /api/contact - Expected 405, got ${res.status}`);
    }
  } catch (err) {
    failures.push({
      check: "Contact API GET check",
      error: err.message,
    });
    console.log(`  ❌ GET /api/contact failed: ${err.message}`);
  }

  // Check 2: POST with empty payload should return 400 Bad Request with validation error (NOT 500)
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });

    if (res.status === 400) {
      const data = await res.json().catch(() => null);
      if (data && data.error) {
        console.log(
          "  ✅ POST /api/contact (empty payload) - 400 Bad Request with validation error (Correct)"
        );
      } else {
        failures.push({
          check: "Contact API validation response body",
          error: "400 response body did not contain error details",
        });
        console.log(
          "  ❌ POST /api/contact - Missing validation error in response JSON"
        );
      }
    } else {
      failures.push({
        check: "Contact API empty POST handling",
        error: `Expected HTTP 400, got HTTP ${res.status}`,
      });
      console.log(`  ❌ POST /api/contact - Expected 400, got ${res.status}`);
    }
  } catch (err) {
    failures.push({
      check: "Contact API POST check",
      error: err.message,
    });
    console.log(`  ❌ POST /api/contact failed: ${err.message}`);
  }
}

async function run() {
  console.log("\n📄 Checking Key Pages:");
  for (const page of keyPages) {
    await testRoute(page);
  }

  await testContactApiHealth();

  console.log("\n" + "=".repeat(60));
  if (failures.length === 0) {
    console.log(
      "🎉 SMOKE TEST PASSED: All pages, headers, and API health checks verified!"
    );
    console.log("=".repeat(60) + "\n");
    process.exit(0);
  } else {
    console.error(`💥 SMOKE TEST FAILED: ${failures.length} check(s) failed:`);
    failures.forEach((f, idx) => {
      console.error(`  ${idx + 1}. [${f.check}]: ${f.error}`);
    });
    console.log("=".repeat(60) + "\n");
    process.exit(1);
  }
}

run();
