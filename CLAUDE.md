# RedPledge Project Context

PROJECT: RedPledge agency website.
BUSINESS: Full-service tech agency with five divisions: AI and workflow automation (n8n, CRM, chatbots, AI agents), web development (sites, SaaS, dashboards), app development (Android, iOS, Flutter), custom software (APIs, backends, integrations), ongoing support and maintenance. Primary audience: international clients (US, UK); copy stays region-neutral. No pricing page or prices anywhere. Conversion goal: Start a project (contact form) or Book a call.
DESIGN: Friendly neo-brutalism in the style of Gumroad, with our own identity. 2.5px ink borders, hard offset shadows with zero blur, flat colored section blocks, 12 to 16px radii, huge tight-tracked headlines, rotated sticker badges. Brand motifs from the logo: 45 degree diagonal cuts, a node-and-line network, small gem shapes.
PALETTE (from logo): ink #1a0505, paper #fff8f3, maroon #630000, red #fb0f0c, coral #fc4344, pink #fd6c71, blush #fad5db, sun #ffd84d, mint #9be8c8. White text on red is only about 4:1, so use ink text on red unless the text is large.
FONTS via next/font: Bricolage Grotesque (display), Instrument Sans (body), JetBrains Mono (labels).
STACK: Next.js latest stable with App Router and TypeScript strict, Tailwind v4 with tokens in @theme, Radix primitives for accessibility, Motion for animation, MDX content in repo, React Hook Form with Zod, Resend, Cal.com embed, n8n webhook, Vercel, Plausible. pnpm only.
CONVENTIONS: Server components by default, client components only where needed. Content lives in typed files under /content and is validated with Zod. No any. Honor prefers-reduced-motion. Mobile-first.
COMMANDS: pnpm dev, pnpm verify (format:check, lint, typecheck, test, build), pnpm test:e2e, pnpm lhci.
DEFINITION OF DONE for any task: code, tests, verify passes, PR open, CI green, docs updated. Never claim success without pasting command output. Never weaken a check to pass it. Check the docs for the installed version of any framework before using its APIs.
