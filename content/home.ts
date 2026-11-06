import { z } from "zod";

import { SHOW_UNVERIFIED_CLAIMS } from "@/lib/claims-config";

export const ExampleWorkflowSchema = z.object({
  title: z.string(),
  description: z.string(),
  badge: z.string(),
});

export const HeroContentSchema = z.object({
  eyebrow: z.string(),
  h1: z.string(),
  headlinePrefix: z.string(),
  rotatingWords: z.array(z.string().min(1)).optional(),
  headlineSuffix: z.string().optional(),
  subhead: z.string(),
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
  exampleWorkflows: z.array(ExampleWorkflowSchema),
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

export const SprintDeliverableSchema = z.object({
  title: z.string(),
  description: z.string(),
  badge: z.string(),
});

export const SprintStepSchema = z.object({
  stepNumber: z.number(),
  dayLabel: z.string(),
  title: z.string(),
  description: z.string(),
});

export const SprintOfferSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.string().optional(),
  priceSubtext: z.string().optional(),
  deliverables: z.array(SprintDeliverableSchema),
  howItWorks: z.array(SprintStepSchema),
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

export const TrustSignalSchema = z.object({
  title: z.string(),
  description: z.string(),
  badge: z.string(),
  accentVariant: z.enum(["paper", "white", "blush", "sun", "mint", "maroon"]),
});

export const ProofContentSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  description: z.string(),
  testimonials: z.array(TestimonialSchema),
  metrics: z.array(MetricSchema),
  trustSignals: z.array(TrustSignalSchema).optional(),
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
  sprintOffer: SprintOfferSchema,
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
export type SprintOffer = z.infer<typeof SprintOfferSchema>;
export type TechMarqueeItem = z.infer<typeof TechMarqueeItemSchema>;
export type ServiceDivision = z.infer<typeof ServiceDivisionSchema>;
export type WorkItem = z.infer<typeof WorkItemSchema>;
export type HowWeWorkStep = z.infer<typeof HowWeWorkStepSchema>;
export type IndustryChip = z.infer<typeof IndustryChipSchema>;
export type ProofContent = z.infer<typeof ProofContentSchema>;
export type FaqItem = z.infer<typeof FaqItemSchema>;
export type FinalCta = z.infer<typeof FinalCtaSchema>;

/* {{VERIFY}} Unconfirmed client testimonials - preserved in code, conditionally hidden by SHOW_UNVERIFIED_CLAIMS */
const unverifiedTestimonials = [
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
];

/* {{VERIFY}} Unconfirmed numeric metrics - preserved in code, conditionally hidden by SHOW_UNVERIFIED_CLAIMS */
const unverifiedMetrics = [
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
];

const factualTrustSignals = [
  {
    title: "Production Tech Stack",
    badge: "Open Standards",
    description:
      "Built on battle-tested foundations: n8n workflow engine, Next.js, strict TypeScript, Python, and Docker. Zero proprietary lock-in.",
    accentVariant: "sun" as const,
  },
  {
    title: "5-Day Delivery Process",
    badge: "Fixed Milestones",
    description:
      "Day 0 diagnostic review, Days 1–5 focused engineering and testing, ending with complete documentation and 14 days of post-launch support.",
    accentVariant: "mint" as const,
  },
  {
    title: "100% IP & Code Ownership",
    badge: "Fully Sovereign",
    description:
      "You retain complete ownership of all automation workflows, source code, credentials, and deployment scripts from day one.",
    accentVariant: "blush" as const,
  },
  {
    title: "<24h Direct Communication",
    badge: "Leadership Comms",
    description:
      "Direct communication with senior engineering leadership. We commit to responding to all technical questions and inquiries within 24 hours.",
    accentVariant: "paper" as const,
  },
];

export const homeContent: HomeContent = HomeContentSchema.parse({
  hero: {
    eyebrow: "The 5-Day Automation Sprint",
    h1: "We automate one painful workflow in your business in 5 days.",
    headlinePrefix:
      "We automate one painful workflow in your business in 5 days.",
    subhead:
      "Fixed price. Built in n8n and AI. If it doesn't work, you don't pay.",
    description:
      "Fixed price. Built in n8n and AI. If it doesn't work, you don't pay.",
    primaryCta: {
      label: "Book a free 15-minute workflow review",
      href: "/book-a-call",
    },
    secondaryCta: {
      label: "See how it works",
      href: "#how-it-works",
    },
    stickers: [
      { text: "5-Day Sprint", variant: "mint", tilt: "left" },
      { text: "Fixed Price", variant: "sun", tilt: "right" },
      { text: "Zero Risk Guarantee", variant: "blush", tilt: "slight-left" },
    ],
    exampleWorkflows: [
      {
        title: "Lead intake to CRM to Slack",
        description:
          "Capture form submissions, validate & enrich company data, create CRM records, and alert the sales squad in real time.",
        badge: "Inbound Pipeline",
      },
      {
        title: "Client onboarding",
        description:
          "Collect intake documentation, generate workspace credentials, send kickoff invites, and trigger setup checklists automatically.",
        badge: "Client Operations",
      },
      {
        title: "Support triage",
        description:
          "AI-classify incoming support tickets by urgency and category, route to the right engineer, and draft initial triage responses.",
        badge: "Support Ops",
      },
    ],
  },
  sprintOffer: {
    eyebrow: "The 5-Day Automation Sprint",
    title: "What You Get",
    description:
      "A complete, production-grade automated workflow delivered in five days with zero ongoing maintenance headaches.",
    deliverables: [
      {
        title: "Scoped Workflow",
        description:
          "One painful bottleneck in your business pinpointed, mapped end-to-end, and bounded by unambiguous success criteria.",
        badge: "Scoped",
      },
      {
        title: "Built and Tested",
        description:
          "Engineered in n8n and modern AI, connected to your tools, with error handling, retry queues, and automated alerting.",
        badge: "Engineered",
      },
      {
        title: "Documentation and Handover",
        description:
          "Architecture blueprint, credentials transfer, configuration runbooks, and a recorded video walkthrough for your team.",
        badge: "Handover",
      },
      {
        title: "14 Days of Post-Launch Support",
        description:
          "Two full weeks of monitoring, parameter tuning, and proactive debugging after go-live to guarantee seamless execution.",
        badge: "14-Day SLA",
      },
    ],
    howItWorks: [
      {
        stepNumber: 0,
        dayLabel: "Day 0",
        title: "Free Workflow Review",
        description:
          "A 15-minute diagnostic consultation where we examine your manual bottleneck, confirm API feasibility, and establish scope.",
      },
      {
        stepNumber: 1,
        dayLabel: "Days 1–5",
        title: "Build, Integrate & Test",
        description:
          "We construct the automation in n8n and AI, connect your services (CRM, Slack, email, DB), and stress-test failure conditions.",
      },
      {
        stepNumber: 2,
        dayLabel: "Handover",
        title: "Handover & 14-Day Support",
        description:
          "Live production launch, credentials and repository handover, recorded team walkthrough, and 14 days of dedicated post-launch support.",
      },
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
      badge: "Featured Specialty",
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
      slug: "pubmed-researchminer",
      title: "Biomedical Literature Discovery Platform",
      client: "PubMed ResearchMiner",
      category: "AI & Automation",
      summary:
        "Modernized a 200KB web prototype into an offline-first mobile app with $0 recurring cloud costs, automated Playwright CI/CD, and real-time contradiction detection.",
      metric: "0.9s FCP • $0/mo Cost",
      tags: ["Vite", "IndexedDB", "Cytoscape.js", "Playwright"],
      cardVariant: "sun",
    },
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
    eyebrow: SHOW_UNVERIFIED_CLAIMS
      ? "Verified Impact"
      : "Production Standards",
    title: SHOW_UNVERIFIED_CLAIMS
      ? "Battle-Tested Production Outcomes"
      : "Engineered for Reliability & Complete Ownership",
    description: SHOW_UNVERIFIED_CLAIMS
      ? "Real metrics delivered for our international client partners."
      : "Factual delivery standards, open-source architectures, and guaranteed IP ownership for your business.",
    testimonials: SHOW_UNVERIFIED_CLAIMS ? unverifiedTestimonials : [],
    metrics: SHOW_UNVERIFIED_CLAIMS ? unverifiedMetrics : [],
    trustSignals: SHOW_UNVERIFIED_CLAIMS ? undefined : factualTrustSignals,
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
    eyebrow: "The 5-Day Automation Sprint",
    title: "Ready to Automate Your Most Painful Workflow?",
    description:
      "Book a free 15-minute workflow review with Hamza. If we cannot automate your workflow within 5 days to agreed spec, you don't pay.",
    primaryCta: {
      label: "Book a Free 15-Minute Workflow Review",
      href: "/book-a-call",
    },
    secondaryCta: {
      label: "Start a Project via Form",
      href: "/contact",
    },
  },
});
