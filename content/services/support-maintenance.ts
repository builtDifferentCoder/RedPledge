import { type ServiceDetail, ServiceDetailSchema } from "./schema";

export const supportMaintenanceService: ServiceDetail =
  ServiceDetailSchema.parse({
    slug: "support-maintenance",
    title: "Ongoing Support & Maintenance",
    oneLinePitch:
      "24/7 SLA monitoring, proactive vulnerability patching, performance optimization, and dedicated on-demand engineering.",
    problem: {
      headline:
        "Orphaned Codebases & Neglected Infrastructure Become Massive Liabilities",
      description:
        "Software degrades over time without proactive maintenance. Unpatched dependencies invite security breaches, database queries slow down as data grows, and unmonitored services fail when traffic spikes.",
      painPoints: [
        "Sudden production downtime with no internal engineering team to resolve it",
        "Accumulating technical debt and outdated dependencies blocking security compliance",
        "Slow database query degradation causing user frustration and churn",
        "Lack of formal Service Level Agreements (SLAs) for critical incidents",
      ],
    },
    whatWeBuild: [
      {
        title: "Guaranteed SLA Incident Response",
        description:
          "24/7 pager monitoring and rapid incident triage with contractually guaranteed response times for critical severity issues.",
        features: [
          "15-minute emergency response SLAs",
          "Automated uptime and synthetic transaction pingers",
          "Dedicated emergency escalation on-call rotation",
        ],
      },
      {
        title: "Continuous Security & Dependency Patching",
        description:
          "Weekly automated dependency audits, CVE vulnerability remediation, and framework version upgrades.",
        features: [
          "Automated Dependabot and security scanning",
          "Zero-regression framework updates",
          "SOC 2 and ISO 27001 compliance audit assistance",
        ],
      },
      {
        title: "Performance Tuning & Cost Optimization",
        description:
          "Quarterly architecture reviews to optimize cloud server bills, clean bloated database indices, and refine API response times.",
        features: [
          "Cloud infrastructure spend optimization (AWS/GCP)",
          "PostgreSQL vacuuming and query indexing",
          "Edge caching and CDN efficiency audits",
        ],
      },
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: "System Onboarding & Health Audit",
        description:
          "We review your repository, install observability agents, audit dependency health, and baseline performance metrics.",
        deliverables: [
          "Health Scorecard",
          "Telemetry Dashboard",
          "SLA Escalation Matrix",
        ],
      },
      {
        stepNumber: 2,
        title: "Vulnerability Patching & Triage",
        description:
          "We resolve existing CVE alerts, update end-of-life packages, and configure automated security scanning in CI.",
        deliverables: [
          "Remediated Codebase",
          "Automated CI Security Checks",
          "Backup Verification",
        ],
      },
      {
        stepNumber: 3,
        title: "Proactive 24/7 Monitoring",
        description:
          "Our engineering squad monitors real-time telemetry, error rates, and CPU/memory thresholds to resolve issues before users notice.",
        deliverables: [
          "24/7 Telemetry Alerting",
          "Incident Playbooks",
          "Weekly Health Reports",
        ],
      },
      {
        stepNumber: 4,
        title: "Continuous Iteration & Growth",
        description:
          "Reserved monthly engineering hours dedicated to shipping client feature requests, refactoring bottlenecks, and scaling infrastructure.",
        deliverables: [
          "Monthly Sprint Deliverables",
          "Performance Benchmarks",
          "Quarterly Tech Reviews",
        ],
      },
    ],
    stack: [
      { name: "Datadog / Sentry", category: "Application Monitoring" },
      { name: "AWS CloudWatch", category: "Cloud Telemetry" },
      { name: "PagerDuty", category: "Incident Alerting" },
      { name: "GitHub Actions", category: "Automated Patching CI" },
      { name: "Terraform", category: "Infrastructure Maintenance" },
      { name: "PostgreSQL", category: "Database Administration" },
    ],
    faqs: [
      {
        question: "Can you support software that your agency did not build?",
        answer:
          "Yes. We frequently take over existing codebases in React, Next.js, Node.js, Python, Flutter, and Go after conducting a preliminary architecture and security audit to baseline health.",
      },
      {
        question: "What response times are covered in your SLAs?",
        answer:
          "Our emergency tier offers guaranteed 15-minute response times for critical production outages with dedicated on-call senior engineers. Standard requests are handled within defined business-hour windows.",
      },
      {
        question: "Do unused maintenance hours expire each month?",
        answer:
          "We work closely with clients to prioritize backlogged feature improvements, test automation, or security hardening so your monthly engineering capacity is always maximized toward tangible value.",
      },
    ],
    relatedWorkSlugs: [
      "apex-fintech-pipeline",
      "cloudscale-saas-platform",
      "pulse-field-operations",
    ],
    accentColorToken: "mint",
  });
