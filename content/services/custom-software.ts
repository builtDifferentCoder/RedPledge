import { type ServiceDetail, ServiceDetailSchema } from "./schema";

export const customSoftwareService: ServiceDetail = ServiceDetailSchema.parse({
  slug: "custom-software",
  title: "Custom Software",
  oneLinePitch:
    "Scalable backends, high-throughput APIs, and mission-critical cloud integrations built to handle enterprise scale.",
  problem: {
    headline: "Off-the-Shelf SaaS Reaches Its Breaking Point Under High Volume",
    description:
      "When SaaS tools cannot accommodate unique business logic, proprietary data pipelines, or stringent security requirements, companies face escalating subscription costs and crippling technical ceilings.",
    painPoints: [
      "Rigid third-party SaaS platforms blocking bespoke business workflows",
      "API rate limits and database latency bottlenecks slowing down operations",
      "Vulnerability risks and compliance blockers from un-audited software dependencies",
      "Lack of clean architectural decoupling leading to brittle monolithic debt",
    ],
  },
  whatWeBuild: [
    {
      title: "Resilient Microservices & APIs",
      description:
        "High-performance REST, GraphQL, and gRPC endpoints engineered for sub-50ms latency, high concurrency, and complete observability.",
      features: [
        "Go / Node.js / Python architectures",
        "OpenAPI / Swagger type contracts",
        "JWT / OAuth2 / API Key authorization layers",
      ],
    },
    {
      title: "Enterprise Database & Data Pipelines",
      description:
        "Relational and distributed data architectures with automated migrations, read-replica scaling, and point-in-time recovery.",
      features: [
        "PostgreSQL performance indexing & query tuning",
        "Event-driven streaming with Redis and Kafka",
        "Encrypted at-rest and in-transit data protection",
      ],
    },
    {
      title: "Legacy Modernization & Integrations",
      description:
        "Surgical extraction of outdated monolithic functions into modular, containerized services with zero business downtime.",
      features: [
        "Strangler fig pattern migrations",
        "Custom ERP, CRM, and accounting integrations",
        "Automated backward compatibility testing",
      ],
    },
  ],
  processSteps: [
    {
      stepNumber: 1,
      title: "Systems & Data Architecture",
      description:
        "We audit data flows, define schema boundaries, document throughput targets, and choose the optimal tech stack.",
      deliverables: [
        "ERD Schemas",
        "Throughput Modeling",
        "Security Architecture",
      ],
    },
    {
      stepNumber: 2,
      title: "Core API & Service Engine",
      description:
        "We implement core business logic with strict typing, comprehensive integration test suites, and Dockerized environments.",
      deliverables: [
        "Tested Microservices",
        "CI Test Pipeline",
        "OpenAPI Documentation",
      ],
    },
    {
      stepNumber: 3,
      title: "Load Testing & Security Auditing",
      description:
        "We simulate peak traffic loads, conduct vulnerability scans, and implement distributed tracing and alerting.",
      deliverables: [
        "K6 Load Test Reports",
        "Penetration Audit",
        "Telemetry Setup",
      ],
    },
    {
      stepNumber: 4,
      title: "Zero-Downtime Deployment",
      description:
        "Rolling blue-green cloud deployments with automated canary health checks, data backups, and monitoring SLAs.",
      deliverables: [
        "Cloud Infrastructure as Code",
        "Runbooks",
        "Operational Handoff",
      ],
    },
  ],
  stack: [
    { name: "Node.js & Go", category: "Backend Runtimes" },
    { name: "PostgreSQL", category: "Primary Database" },
    { name: "Redis", category: "In-Memory Cache & Queues" },
    { name: "Docker & Kubernetes", category: "Container Orchestration" },
    { name: "AWS & GCP", category: "Cloud Infrastructure" },
    { name: "OpenTelemetry", category: "Observability" },
  ],
  faqs: [
    {
      question:
        "How do you ensure zero downtime during legacy system migrations?",
      answer:
        "We employ the strangler-fig pattern, routing traffic progressively through a reverse proxy. New services run in parallel with legacy systems, verifying data parity before cutover, ensuring zero interruption to live operations.",
    },
    {
      question: "What throughput and latency can your custom backends sustain?",
      answer:
        "Our architectures regularly process thousands of requests per second with p99 latencies under 50ms, leveraging intelligent caching, indexed database queries, and lightweight asynchronous worker queues.",
    },
    {
      question: "Do you provide Infrastructure as Code (IaC)?",
      answer:
        "Yes. All cloud resources are provisioned with Terraform or Pulumi, ensuring reproducible, version-controlled infrastructure that can be spun up across any region in minutes.",
    },
  ],
  relatedWorkSlugs: ["apex-fintech-pipeline", "cloudscale-saas-platform"],
  accentColorToken: "paper",
});
