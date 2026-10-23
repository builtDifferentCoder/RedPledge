import { type ServiceDetail, ServiceDetailSchema } from "./schema";

export const webDevelopmentService: ServiceDetail = ServiceDetailSchema.parse({
  slug: "web-development",
  title: "Web Development",
  oneLinePitch:
    "Fast, accessible, and high-conversion web applications engineered with Next.js, TypeScript, and modern design systems.",
  problem: {
    headline: "Sluggish Web Apps & Bloated Frontends Destroy Conversion",
    description:
      "Most web products suffer from poor Core Web Vitals, inaccessible UI components, bloated JavaScript bundles, and brittle responsive layouts that frustrate users and degrade SEO ranking.",
    painPoints: [
      "Lighthouse scores below 60 causing search ranking penalties",
      "Inaccessible markup failing WCAG AA compliance and inviting legal liability",
      "Fragile state management resulting in erratic layout shifts and hydration mismatches",
      "Cluttered template codebases that make adding new features painfully slow",
    ],
  },
  whatWeBuild: [
    {
      title: "Full-Stack SaaS Platforms",
      description:
        "High-performance client dashboards, multi-tenant authentication portals, and real-time interactive telemetry views.",
      features: [
        "Next.js App Router & Server Components",
        "Stripe billing & customer portals",
        "Role-based access control (RBAC)",
      ],
    },
    {
      title: "High-Impact Marketing & Agency Sites",
      description:
        "Distinctive neo-brutalist and modern web presences that load instantly, animate smoothly, and drive direct lead conversion.",
      features: [
        "Sub-second First Contentful Paint (FCP)",
        "Zero layout shifts (CLS < 0.05)",
        "WCAG 2.1 AA accessible component systems",
      ],
    },
    {
      title: "Custom Component Design Systems",
      description:
        "Tailored UI component libraries built on Radix primitives and Tailwind tokens with comprehensive accessibility and unit test coverage.",
      features: [
        "Fully keyboard navigable controls",
        "Prefers-reduced-motion compliance",
        "Figma-to-code design token parity",
      ],
    },
  ],
  processSteps: [
    {
      stepNumber: 1,
      title: "Architecture & Wireframing",
      description:
        "We audit user journeys, establish component token hierarchies, and blueprint server vs. client rendering boundaries.",
      deliverables: [
        "Component Spec",
        "Figma Interactive Mockups",
        "Type Contract",
      ],
    },
    {
      stepNumber: 2,
      title: "Modular Frontend Build",
      description:
        "We develop components strictly with TypeScript, semantic HTML, and zero-compromise accessibility.",
      deliverables: [
        "Component Library",
        "Vitest + Axe Suite",
        "Responsive Layouts",
      ],
    },
    {
      stepNumber: 3,
      title: "Data Integration & Performance Tuning",
      description:
        "We connect APIs, implement edge caching strategies, and eliminate bundle bloat to hit 95+ Lighthouse scores.",
      deliverables: [
        "API Hooks",
        "Edge Caching Config",
        "Lighthouse Audit Report",
      ],
    },
    {
      stepNumber: 4,
      title: "End-to-End Testing & Launch",
      description:
        "Playwright e2e validation across desktop and mobile viewports, followed by atomic production deployment on Vercel.",
      deliverables: [
        "Passing E2E Test Suite",
        "Production Release",
        "Handoff Documentation",
      ],
    },
  ],
  stack: [
    { name: "Next.js", category: "Framework" },
    { name: "React 19", category: "UI Runtime" },
    { name: "TypeScript", category: "Strict Typing" },
    { name: "Tailwind CSS v4", category: "Styling" },
    { name: "Radix UI", category: "Accessibility Primitives" },
    { name: "Playwright", category: "E2E Testing" },
  ],
  faqs: [
    {
      question: "Do you guarantee 100% WCAG 2.1 AA compliance?",
      answer:
        "Yes. Every component and route undergoes automated axe checks and keyboard navigation audits in CI. We build with Radix accessibility primitives and semantic markup from day one.",
    },
    {
      question: "How do you handle SEO and Core Web Vitals?",
      answer:
        "We optimize for sub-second loading using Next.js Server Components, static generation, next/font, and modern image optimization, achieving consistently high Lighthouse scores.",
    },
    {
      question: "Can our in-house team maintain the codebase after launch?",
      answer:
        "Absolutely. Our code is written in strict TypeScript with zero 'any', fully commented where complex, and accompanied by comprehensive component test suites and README guides.",
    },
  ],
  relatedWorkSlugs: ["cloudscale-saas-platform"],
  accentColorToken: "blush",
});
