import type { Metadata } from "next";
import Link from "next/link";

import { generateBreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sticker } from "@/components/ui/Sticker";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "About Us & Engineering Leadership",
  description:
    "Learn about RedPledge's engineering ethos, our founder Hamza, and the 5-Day Automation Sprint methodology.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About Us & Engineering Leadership | ${siteConfig.name}`,
    description:
      "Learn about RedPledge's engineering ethos, our founder Hamza, and the 5-Day Automation Sprint methodology.",
    url: "/about",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `About Us & Engineering Leadership | ${siteConfig.name}`,
    description:
      "Learn about RedPledge's engineering ethos, our founder Hamza, and the 5-Day Automation Sprint methodology.",
  },
};

const missionPillars = [
  {
    title: "Senior Engineering Only",
    badge: "No Hand-offs",
    description:
      "We do not pass your requirements to junior sub-contractors. Every repository line and deployment script is authored by senior technologists who have shipped at enterprise scale.",
    variant: "sun" as const,
  },
  {
    title: "Zero 'Any' & Rigorous CI",
    badge: "Strict Typing",
    description:
      "We build with strict TypeScript, automated accessibility audits (vitest-axe), and cross-browser Playwright suites. If code fails verification, it never hits production.",
    variant: "mint" as const,
  },
  {
    title: "Complete Code & IP Ownership",
    badge: "100% Sovereign",
    description:
      "No proprietary platform lock-in. You own 100% of the repository, deployment configurations, and infrastructure blueprints from day one.",
    variant: "blush" as const,
  },
];

const teamPlaceholders = [
  {
    name: "Engineering Leadership",
    role: "Head of Technology & Systems",
    bio: "Specializes in high-throughput distributed systems, secure data pipelines, and infrastructure architecture across AWS and GCP.",
    skills: ["Go", "Node.js", "PostgreSQL", "Kubernetes"],
    cardVariant: "paper" as const,
  },
  {
    name: "AI & Workflow Squad",
    role: "Automation Architect",
    bio: "Focuses on self-hosted n8n clusters, LLM document extraction pipelines, CRM synchronization, and dead-letter queue resilience.",
    skills: ["n8n", "Python", "FastAPI", "Redis"],
    cardVariant: "sun" as const,
  },
  {
    name: "Frontend & UI Systems",
    role: "Design Systems Director",
    bio: "Champions Next.js App Router architectures, zero-layout-shift rendering, Radix accessibility primitives, and micro-interactions.",
    skills: ["Next.js", "TypeScript", "Tailwind CSS", "Playwright"],
    cardVariant: "mint" as const,
  },
  {
    name: "Mobile & Offline Apps",
    role: "Cross-Platform Mobile Lead",
    bio: "Builds 120Hz Flutter apps and native iOS/Android modules with optimistic SQLite sync engines for low-connectivity environments.",
    skills: ["Flutter", "Dart", "Swift", "SQLite"],
    cardVariant: "blush" as const,
  },
];

const processSteps = [
  {
    number: "01",
    phase: "Discover",
    title: "Requirements & Architecture Audit",
    description:
      "We dissect current bottlenecks, map out data contracts, inspect integration points, and formulate a de-risked delivery scope.",
  },
  {
    number: "02",
    phase: "Design",
    title: "Design Tokens & Type Contracts",
    description:
      "We establish accessible component systems, database ERDs, and end-to-end API type schemas before writing implementation code.",
  },
  {
    number: "03",
    phase: "Build",
    title: "Test-Driven Sprint Delivery",
    description:
      "Two-week delivery cycles with continuous integration, unit test coverage, and automated staging preview environments.",
  },
  {
    number: "04",
    phase: "Support",
    title: "Hardened Launch & SLA SLAs",
    description:
      "Zero-downtime production deployment, real-time error telemetry, security patch automation, and guaranteed response SLAs.",
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      {/* 1. Hero Section */}
      <Section variant="paper" className="py-16 sm:py-24">
        <Container size="lg">
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="maroon">About The Agency</Badge>
              <Sticker variant="sun" tilt="slight-right">
                Global Delivery
              </Sticker>
            </div>

            <Heading
              level={1}
              className="text-ink text-4xl font-black tracking-tight sm:text-6xl"
            >
              Engineering Rigor Without the Corporate Overhead
            </Heading>

            <p className="font-body text-ink/85 text-xl leading-relaxed font-medium sm:text-2xl">
              RedPledge is a specialized technical agency founded by senior
              engineers. We build robust AI automation, high-performance web
              platforms, offline-first apps, and custom software for
              international partners.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild variant="primary" size="lg">
                <Link href={siteConfig.cta.primary.href}>
                  {siteConfig.cta.primary.label}
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={siteConfig.cta.secondary.href}>
                  {siteConfig.cta.secondary.label}
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Mission & Core Ethos */}
      <Section variant="blush" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-14 flex flex-col items-start gap-4">
            <Badge variant="ink">Our Philosophy</Badge>
            <Heading level={2} className="text-3xl font-black sm:text-4xl">
              What Sets RedPledge Apart
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              We reject bloated agency hand-offs, low-effort codebases, and
              fragile integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {missionPillars.map((pillar) => (
              <Card
                key={pillar.title}
                variant={pillar.variant}
                className="flex flex-col justify-between"
              >
                <CardHeader>
                  <div className="mb-2">
                    <Badge variant="ink" pill>
                      {pillar.badge}
                    </Badge>
                  </div>
                  <CardTitle className="font-display text-2xl font-bold">
                    {pillar.title}
                  </CardTitle>
                  <CardDescription className="text-ink/85 mt-2 text-base leading-relaxed">
                    {pillar.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 3. Founder Leadership Block */}
      <Section variant="white" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-12 flex flex-col items-start gap-4">
            <Badge variant="maroon">Agency Leadership</Badge>
            <Heading level={2} className="text-4xl font-black sm:text-5xl">
              Meet the Founder
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              RedPledge is founder-led. You communicate directly with senior
              engineering leadership, not account managers.
            </p>
          </div>

          <Card
            variant="paper"
            className="border-ink shadow-hard-lg max-w-3xl overflow-hidden border-[2.5px] p-6 sm:p-10"
          >
            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              {/* Photo placeholder */}
              <div className="flex shrink-0 flex-col items-center gap-2">
                <div
                  className="border-ink bg-sun shadow-hard text-ink flex h-36 w-36 items-center justify-center rounded-2xl border-[2.5px] font-mono text-xs font-bold"
                  aria-label="Founder photo placeholder"
                >
                  <span className="text-maroon font-mono text-xs font-black">
                    {"{{FOUNDER_PHOTO}}"}
                  </span>
                </div>
                <span className="text-ink/80 font-mono text-[11px] font-semibold">
                  Direct Technical Lead
                </span>
              </div>

              {/* Founder Details */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="mint" pill>
                    {siteConfig.founder.role}
                  </Badge>
                  <span className="text-ink/70 font-mono text-xs font-bold">
                    Hands-On Engineering
                  </span>
                </div>

                <Heading level={3} className="text-2xl font-black sm:text-3xl">
                  {siteConfig.founder.name}
                </Heading>

                <p className="font-body text-ink/85 text-base leading-relaxed">
                  Specializing in n8n automation pipelines, AI agent
                  architectures, and mission-critical software systems. Hamza
                  works directly with founders and operations leaders to
                  diagnose bottlenecks, engineer custom workflows, and deliver
                  the 5-Day Automation Sprint.
                </p>

                <div className="pt-2">
                  <a
                    href={siteConfig.founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-ink text-ink hover:bg-sun shadow-hard-xs inline-flex items-center gap-2 rounded-md border-[2px] bg-white px-4 py-2 font-mono text-xs font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span>Connect on LinkedIn</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* 4. Delivery Process */}
      <Section variant="sun" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-14 flex flex-col items-start gap-4">
            <Badge variant="maroon">Methodology</Badge>
            <Heading level={2} className="text-4xl font-black sm:text-5xl">
              How We Deliver Projects
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              A systematic four-phase framework designed for predictability,
              transparent milestones, and zero regressions.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.number} className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="border-ink bg-paper text-ink shadow-hard-xs flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[2.5px] font-mono text-sm font-black">
                    {step.number}
                  </div>
                  <span className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
                    {step.phase}
                  </span>
                </div>

                <Card
                  variant="paper"
                  className="flex h-full flex-col justify-between"
                >
                  <CardHeader>
                    <CardTitle className="font-display text-xl font-bold">
                      {step.title}
                    </CardTitle>
                    <CardDescription className="text-ink/85 mt-2 text-sm leading-relaxed">
                      {step.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Team & Squad Leadership */}
      <Section variant="mint" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-14 flex flex-col items-start gap-4">
            <Badge variant="ink">Specialist Squads</Badge>
            <Heading level={2} className="text-4xl font-black sm:text-5xl">
              Senior Engineering Disciplines
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              Dedicated specialists bringing deep subject-matter mastery across
              our practice areas.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {teamPlaceholders.map((member) => (
              <Card
                key={member.role}
                variant={member.cardVariant}
                className="flex flex-col justify-between"
              >
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                    <Badge variant="maroon" pill>
                      {member.role}
                    </Badge>
                    <span className="text-ink/75 font-bold">{member.name}</span>
                  </div>
                  <CardTitle className="font-display text-2xl font-bold">
                    {member.role}
                  </CardTitle>
                  <CardDescription className="text-ink/85 mt-2 text-base leading-relaxed">
                    {member.bio}
                  </CardDescription>
                </CardHeader>

                <CardContent className="border-ink/10 border-t pt-3">
                  <span className="text-maroon mb-2 block font-mono text-xs font-bold tracking-wider uppercase">
                    Core Toolchains
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill) => (
                      <Badge key={skill} variant="ink" pill>
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Closing Conversion CTA with "Who you'll talk to" */}
      <Section variant="paper" className="py-20 sm:py-28">
        <Container size="lg">
          <Card
            variant="blush"
            className="border-ink shadow-hard-lg relative overflow-hidden border-[2.5px] p-8 text-center sm:p-14"
          >
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
              <Badge variant="maroon">Start a Dialogue</Badge>

              <Heading
                level={2}
                className="text-ink text-4xl leading-tight font-black sm:text-5xl"
              >
                Let&apos;s Automate Your Business Operations
              </Heading>

              <p className="font-body text-ink/85 text-lg font-medium sm:text-xl">
                Ready to eliminate manual triage, automate lead ingestion, or
                build custom software? Book a direct review with our founder.
              </p>

              {/* "Who you'll talk to" line */}
              <div className="border-ink/20 text-ink rounded-md border bg-white/70 px-4 py-2 font-mono text-xs font-semibold">
                Who you&apos;ll talk to:{" "}
                <span className="text-maroon font-bold">
                  {siteConfig.founder.name}
                </span>{" "}
                ({siteConfig.founder.role}) —{" "}
                <a
                  href={siteConfig.founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-maroon hover:text-ink underline underline-offset-2"
                >
                  LinkedIn Profile
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Button asChild variant="primary" size="lg">
                  <Link href={siteConfig.cta.primary.href}>
                    {siteConfig.cta.primary.label}
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href={siteConfig.cta.secondary.href}>
                    {siteConfig.cta.secondary.label}
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
