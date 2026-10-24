import { type ServiceDetail, ServiceDetailSchema } from "./schema";

export const aiAutomationService: ServiceDetail = ServiceDetailSchema.parse({
  slug: "ai-automation",
  title: "AI & Workflow Automation",
  oneLinePitch:
    "Autonomous n8n pipelines, CRM synchronization, and LLM-powered agents that eliminate operational bottlenecks.",
  problem: {
    headline:
      "Manual Data Entry & Fragmented SaaS Silos Drain Engineering Hours",
    description:
      "Modern teams lose hundreds of hours each month re-entering leads, reconciling disjointed CRM records, and manually triaging customer requests across disconnected platforms.",
    painPoints: [
      "Fragile Zapier or Make triggers failing silently without error alerting",
      "Manual copy-pasting of customer requirements between forms, email, and databases",
      "High support response latencies resulting in degraded lead conversion",
      "Lack of self-hosted, sovereign automation infrastructure with strict data controls",
    ],
  },
  whatWeBuild: [
    {
      title: "Self-Hosted n8n Orchestration",
      description:
        "Resilient, audited workflow engines running in dedicated private clusters with end-to-end retry mechanics and webhook monitoring.",
      features: [
        "Private Docker/Kubernetes deployments",
        "Encrypted credential management",
        "Automated failure recovery and replay queues",
      ],
    },
    {
      title: "Intelligent Lead & Ingestion Pipelines",
      description:
        "Multi-modal AI parsers that ingest inbound RFPs, PDF contracts, and email threads to extract structured records in milliseconds.",
      features: [
        "LLM document parsing (Claude & OpenAI)",
        "Zero-latency CRM ingestion (HubSpot, Salesforce)",
        "Automated Cal.com meeting qualification routing",
      ],
    },
    {
      title: "Internal Operations Chatbots & Agents",
      description:
        "Context-aware agents integrated into Slack and Microsoft Teams that execute back-office database queries and system triggers.",
      features: [
        "RAG over company documentation and schemas",
        "Role-based action authorization",
        "Complete audit logging of all autonomous triggers",
      ],
    },
  ],
  processSteps: [
    {
      stepNumber: 1,
      title: "Workflow Audit",
      description:
        "We diagram your current manual touchpoints, evaluate integration endpoints, and quantify highest-ROI automation paths.",
      deliverables: ["Process Map", "ROI Matrix", "Architecture Specification"],
    },
    {
      stepNumber: 2,
      title: "Pipeline Construction",
      description:
        "We build n8n workflows and custom webhook listeners with strict data schema validation and edge-case handling.",
      deliverables: [
        "Working Staging Pipelines",
        "API Webhook Endpoints",
        "Test Harness",
      ],
    },
    {
      stepNumber: 3,
      title: "Dry-Run & Verification",
      description:
        "Parallel validation running live production events alongside human supervisors to guarantee 100% data fidelity.",
      deliverables: [
        "Verification Logs",
        "Failsafe Alerting",
        "Telemetry Dashboard",
      ],
    },
    {
      stepNumber: 4,
      title: "Hardened Production Deployment",
      description:
        "Handover to production with private cloud clustering, backup replication, and 24/7 error notification channels.",
      deliverables: [
        "Runbooks",
        "Architecture Handoff",
        "Continuous Monitoring SLA",
      ],
    },
  ],
  stack: [
    { name: "n8n", category: "Workflow Engine" },
    { name: "Python / FastAPI", category: "Microservices" },
    { name: "Node.js", category: "Webhook Handlers" },
    { name: "PostgreSQL", category: "State Database" },
    { name: "Redis", category: "Queueing & Caching" },
    { name: "Docker", category: "Containerization" },
  ],
  faqs: [
    {
      question: "Can we self-host our n8n instance for data compliance?",
      answer:
        "Yes. We specialize in deploying hardened, self-hosted n8n instances on AWS, GCP, or bare metal, ensuring client data never traverses shared third-party automation servers.",
    },
    {
      question: "How do you prevent hallucinations in AI extraction workflows?",
      answer:
        "We utilize strict schema constraint parsing (such as Zod and Pydantic) with automated validation gates. If an extracted entity fails validation, it drops into a human-review queue rather than injecting bad data.",
    },
    {
      question: "What happens if a third-party API goes down?",
      answer:
        "Our architectures feature dead-letter queues and exponential backoff retry mechanisms. In the event of upstream partner outages, incoming payloads are persisted in durable storage and replayed upon recovery.",
    },
  ],
  relatedWorkSlugs: ["apex-fintech-pipeline"],
  accentColorToken: "sun",
});
