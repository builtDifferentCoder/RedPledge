import type { NextConfig } from "next";

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://*.cal.com https://cal.com https://app.cal.com;
  style-src 'self' 'unsafe-inline' https://*.cal.com https://app.cal.com;
  img-src 'self' data: blob: https: https://*.cal.com https://cal.com;
  font-src 'self' data:;
  connect-src 'self' https://challenges.cloudflare.com https://*.cal.com https://cal.com https://app.cal.com https://api.cal.com;
  frame-src 'self' https://challenges.cloudflare.com https://*.cal.com https://cal.com https://app.cal.com;
  child-src 'self' https://challenges.cloudflare.com https://*.cal.com https://cal.com https://app.cal.com;
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'none';
  upgrade-insecure-requests;
`
  .replace(/\s{2,}/g, " ")
  .trim();

export const securityHeaders = [
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value:
      'camera=(self "https://app.cal.com" "https://cal.com"), microphone=(self "https://app.cal.com" "https://cal.com"), geolocation=(), browsing-topics=()',
  },
  {
    key: "Content-Security-Policy",
    value: cspHeader,
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.redpledge.tech",
          },
        ],
        destination: "https://redpledge.tech/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
