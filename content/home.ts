import { z } from "zod";

export const HeroContentSchema = z.object({
  eyebrow: z.string(),
  headlinePrefix: z.string(),
  rotatingWords: z.array(z.string().min(1)).min(2),
  headlineSuffix: z.string(),
  description: z.string(),
  primaryCta: z.object({
    label: z.string(),
    href: z.string(),
  }),
  secondaryCta: z.object({
    label: z.string(),
    href: z.string(),
  }),
  stickers: z.array(
    z.object({
      text: z.string(),
      variant: z.enum(["sun", "mint", "red", "blush", "pink", "paper"]),
      tilt: z.enum(["left", "right", "slight-left", "slight-right", "none"]),
    })
  ),
});

export const TechMarqueeItemSchema = z.object({
  name: z.string(),
  category: z.string().optional(),
});

export const ServiceDivisionSchema = z.object({
  slug: z.string(),
  title: z.string(),
  shortDescription: z.string(),
  badge: z.string(),
  cardVariant: z.enum(["paper", "white", "blush", "sun", "mint", "maroon"]),
  accentColor: z.string(),
  capabilities: z.array(z.string()),
});

export const WorkItemSchema = z.object({
  slug: z.string(),
  title: z.string(),
  client: z.string(),
  category: z.string(),
  summary: z.string(),
  metric: z.string(),
  tags: z.array(z.string()),
  cardVariant: z.enum(["paper", "white", "blush", "sun", "mint", "maroon"]),
});

export const HowWeWorkStepSchema = z.object({
  stepNumber: z.number(),
  title: z.string(),
  subtitle: z.string(),
  description: z.string(),
  deliverables: z.array(z.string()),
});

export const IndustryChipSchema = z.object({
  label: z.string(),
  badgeVariant: z.enum([
    "sun",
    "mint",
    "blush",
    "pink",
    "red",
    "maroon",
    "ink",
    "paper",
  ]),
});

export const TestimonialSchema = z.object({
  quote: z.string(),
  author: z.string(),
  role: z.string(),
  company: z.string(),
});

export const MetricSchema = z.object({
  value: z.string(),
  label: z.string(),
  sublabel: z.string().optional(),
});

export const ProofContentSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  testimonials: z.array(TestimonialSchema),
  metrics: z.array(MetricSchema),
});

export const FaqItemSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
});

export const FinalCtaSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  primaryCta: z.object({
    label: z.string(),
    href: z.string(),
  }),
  secondaryCta: z.object({
    label: z.string(),
    href: z.string(),
  }),
});

export const HomeContentSchema = z.object({
  hero: HeroContentSchema,
  marquee: z.array(TechMarqueeItemSchema),
  services: z.array(ServiceDivisionSchema),
  selectedWork: z.array(WorkItemSchema),
  howWeWork: z.array(HowWeWorkStepSchema),
  industries: z.array(IndustryChipSchema),
  proof: ProofContentSchema,
  faqs: z.array(FaqItemSchema),
  finalCta: FinalCtaSchema,
});

export type HomeContent = z.infer<typeof HomeContentSchema>;
export type HeroContent = z.infer<typeof HeroContentSchema>;
export type TechMarqueeItem = z.infer<typeof TechMarqueeItemSchema>;
export type ServiceDivision = z.infer<typeof ServiceDivisionSchema>;
export type WorkItem = z.infer<typeof WorkItemSchema>;
export type HowWeWorkStep = z.infer<typeof HowWeWorkStepSchema>;
export type IndustryChip = z.infer<typeof IndustryChipSchema>;
export type ProofContent = z.infer<typeof ProofContentSchema>;
export type FaqItem = z.infer<typeof FaqItemSchema>;
export type FinalCta = z.infer<typeof FinalCtaSchema>;

export const homeContent: HomeContent = HomeContentSchema.parse({
  hero: {
    eyebrow: "Full-Service Engineering & Automation Agency",
    headlinePrefix: "We engineer resilient",
    rotatingWords: ["automation", "websites", "apps", "software"],
    headlineSuffix: "for global teams.",
    description:
      "RedPledge partners with ambitious founders and enterprise engineering teams across the US and UK to design, automate, and scale critical software products.",
    primaryCta: {
      label: "Start a Project",
      href: "/contact",
    },
    secondaryCta: {
      label: "See Our Work",
      href: "/work",
    },
    stickers: [
      { text: "US & UK Delivery", variant: "mint", tilt: "left" },
      { text: "Zero Bureaucracy", variant: "sun", tilt: "right" },
      { text: "Fast Lead Times", variant: "blush", tilt: "slight-left" },
    ],
  },
  marquee: [
    { name: "Next.js", category: "Framework" },
    { name: "TypeScript", category: "Language" },
    { name: "n8n", category: "Automation" },
    { name: "React 19", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "Tailwind CSS", category: "Styling" },
    { name: "Flutter", category: "Mobile" },
    { name: "Python", category: "AI & ML" },
    { name: "PostgreSQL", category: "Database" },
    { name: "OpenAI / Claude", category: "AI Models" },
    { name: "Docker", category: "DevOps" },
    { name: "GraphQL & REST", category: "APIs" },
  ],
  services: [
    {
      slug: "ai-automation",
      title: "AI & Workflow Automation",
      shortDescription:
        "Custom n8n workflows, CRM automation pipelines, intelligent support agents, and webhook synchronization.",
      badge: "Autonomous Ops",
      cardVariant: "sun",
      accentColor: "#ffd84d",
      capabilities: [
        "n8n Workflow Engineering",
        "CRM & Data Pipelines",
        "Autonomous AI Chatbots",
        "Automated Lead Ingestion",
      ],
    },
    {
      slug: "web-development",
      title: "Web Development",
      shortDescription:
        "High-performance SaaS frontends, conversion-focused sites, internal dashboards, and full-stack React systems.",
      badge: "Fast & Accessible",
      cardVariant: "blush",
      accentColor: "#fad5db",
      capabilities: [
        "Next.js & React Architectures",
        "Complex Enterprise Dashboards",
        "WCAG 2.1 AA Compliance",
        "Optimized Lighthouse 100",
      ],
    },
    {
      slug: "app-development",
      title: "App Development",
      shortDescription:
        "Native iOS, Android, and cross-platform Flutter mobile applications crafted with offline-first capabilities.",
      badge: "iOS • Android",
      cardVariant: "mint",
      accentColor: "#9be8c8",
      capabilities: [
        "Flutter Cross-Platform",
        "Native Swift & Kotlin",
        "Offline Sync Engines",
        "Biometric & Hardware APIs",
      ],
    },
    {
      slug: "custom-software",
      title: "Custom Software",
      shortDescription:
        "Scalable backends, bespoke APIs, enterprise integrations, and mission-critical cloud infrastructure.",
      badge: "Distributed Systems",
      cardVariant: "paper",
      accentColor: "#fff8f3",
      capabilities: [
        "High-Throughput REST & gRPC APIs",
        "Event-Driven Architectures",
        "Secure Payment & Stripe Integrations",
        "Cloud Native Microservices",
      ],
    },
    {
      slug: "support-maintenance",
      title: "Ongoing Support",
      shortDescription:
        "Continuous performance monitoring, SLA guarantees, security patches, refactoring, and emergency triage.",
      badge: "24/7 SLA",
      cardVariant: "white",
      accentColor: "#ffffff",
      capabilities: [
        "Guaranteed Response SLA",
        "Vulnerability Patching",
        "Database Optimization",
        "Preventative Maintenance",
      ],
    },
  ],
  selectedWork: [
    {
      slug: "apex-fintech-pipeline",
      title: "Automated Lending Intake Engine",
      client: "Apex Capital (UK)",
      category: "AI & Automation",
      summary:
        "Replaced manual credit application reviews with an asynchronous n8n ingestion pipeline and OCR document parser.",
      metric: "82% Reduction in Processing Time",
      tags: ["n8n", "Python", "PostgreSQL", "FastAPI"],
      cardVariant: "paper",
    },
    {
      slug: "cloudscale-saas-platform",
      title: "Real-Time Infrastructure Analytics",
      client: "CloudScale Inc (US)",
      category: "Web Development",
      summary:
        "Engineered an enterprise observability dashboard processing 2.4 million metrics/min with zero visual latency.",
      metric: "99.99% Uptime Across 12 Regions",
      tags: ["Next.js", "TypeScript", "Tailwind", "WebSockets"],
      cardVariant: "sun",
    },
    {
      slug: "pulse-field-operations",
      title: "Offline-First Logistics Mobile App",
      client: "Pulse Logistics (US & UK)",
      category: "App Development",
      summary:
        "Built a field technician mobile app with local SQLite queuing, background barcode scanning, and auto-sync.",
      metric: "40k+ Active Daily Dispatches",
      tags: ["Flutter", "SQLite", "Background GPS", "REST"],
      cardVariant: "mint",
    },
  ],
  howWeWork: [
    {
      stepNumber: 1,
      title: "Discover",
      subtitle: "Unpack & De-risk",
      description:
        "We dissect your technical bottlenecks, define data contracts, evaluate integrations, and formulate a fixed milestone roadmap.",
      deliverables: [
        "Architecture Blueprint",
        "Risk Assessment",
        "Milestone Spec",
      ],
    },
    {
      stepNumber: 2,
      title: "Design",
      subtitle: "Prototype & Architecture",
      description:
        "We draft interactive Figma prototypes, define design tokens, establish database schemas, and map workflow automation triggers.",
      deliverables: [
        "Interactive Prototypes",
        "API Specification",
        "Design Tokens",
      ],
    },
    {
      stepNumber: 3,
      title: "Build",
      subtitle: "Iterative Engineering",
      description:
        "Sprint execution with strict type safety, unit & e2e test suites, automated CI/CD pipelines, and regular demo environments.",
      deliverables: [
        "Clean Codebase",
        "Passing CI Suite",
        "Staging Environments",
      ],
    },
    {
      stepNumber: 4,
      title: "Support",
      subtitle: "Hardening & Evolution",
      description:
        "Zero-downtime deployment, proactive metric telemetry, security hardening, and dedicated ongoing maintenance SLAs.",
      deliverables: [
        "24/7 Monitoring",
        "SLA Guarantees",
        "Continuous Upgrades",
      ],
    },
  ],
  industries: [
    { label: "FinTech & Banking", badgeVariant: "sun" },
    { label: "B2B SaaS", badgeVariant: "mint" },
    { label: "Health & Life Sciences", badgeVariant: "blush" },
    { label: "Logistics & Supply Chain", badgeVariant: "paper" },
    { label: "E-Commerce & Retail", badgeVariant: "red" },
    { label: "Developer Infrastructure", badgeVariant: "ink" },
  ],
  proof: {
    eyebrow: "Verified Impact",
    title: "Battle-Tested Production Outcomes",
    description:
      "Real metrics delivered for our international client partners.",
    testimonials: [
      {
        quote:
          "RedPledge completely transformed our client onboarding. Their automated workflow eliminated 15 hours of manual triage every single week.",
        author: "Marcus Vance",
        role: "Head of Operations",
        company: "Vance Logistics UK",
      },
      {
        quote:
          "Finding an engineering agency that respects accessibility, strict typing, and delivered ahead of our launch deadline was unprecedented.",
        author: "Elena Rostova",
        role: "CTO",
        company: "Kite Metrics US",
      },
    ],
    metrics: [
      {
        value: "100%",
        label: "Strict TypeScript & Tested",
        sublabel: "Zero production 'any'",
      },
      {
        value: "< 24h",
        label: "Discovery Response Time",
        sublabel: "Direct founder & tech lead comms",
      },
      {
        value: "40k+",
        label: "Daily Active Workflows",
        sublabel: "Zero human intervention required",
      },
    ],
  },
  faqs: [
    {
      id: "faq-1",
      question:
        "Where are your clients located and how do you handle time zones?",
      answer:
        "Our primary clients operate across the United States and the United Kingdom. We operate with synchronous overlap hours for daily standups, sprint reviews, and live pair-debugging, complemented by asynchronous documentation.",
    },
    {
      id: "faq-2",
      question:
        "Who owns the code and intellectual property we build together?",
      answer:
        "You retain 100% ownership of all source code, design assets, automation workflows, and intellectual property. Everything is transferred to your repositories upon milestone sign-off.",
    },
    {
      id: "faq-3",
      question:
        "How do your automation workflows integrate with existing tools?",
      answer:
        "We build workflows primarily on n8n, custom Node.js, and Python microservices. We hook directly into your existing CRM (HubSpot, Salesforce), communications (Slack, Teams, Email), payment processors, and proprietary internal databases.",
    },
    {
      id: "faq-4",
      question: "What does the handover and post-launch maintenance look like?",
      answer:
        "Every project ships with end-to-end documentation, deployment playbooks, and recorded architectural walkthroughs. We also offer dedicated ongoing SLA agreements for continuous updates and monitoring.",
    },
  ],
  finalCta: {
    eyebrow: "Initiate Collaboration",
    title: "Ready to Build Something Remarkable?",
    description:
      "Book a 30-minute discovery consultation or submit your project specifications to receive a technical scoping breakdown within 24 hours.",
    primaryCta: {
      label: "Start a Project",
      href: "/contact",
    },
    secondaryCta: {
      label: "Book a Discovery Call",
      href: "/book-a-call",
    },
  },
});
