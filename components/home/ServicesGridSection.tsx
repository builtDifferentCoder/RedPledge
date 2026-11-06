import { CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { ServiceDivision } from "@/content/home";

interface ServicesGridSectionProps {
  services: ServiceDivision[];
}

export function ServicesGridSection({ services }: ServicesGridSectionProps) {
  const featuredService =
    services.find((s) => s.slug === "ai-automation") || services[0];
  const secondaryServices = services.filter(
    (s) => s.slug !== featuredService.slug
  );

  return (
    <Section variant="paper" className="py-20 sm:py-28">
      <Container size="lg">
        {/* Section Header */}
        <div className="mb-14 flex flex-col items-start gap-4">
          <Badge variant="red">Technical Capabilities</Badge>
          <Heading level={2} className="text-4xl font-black sm:text-5xl">
            Engineering Practice Areas
          </Heading>
          <p className="font-body text-ink/80 max-w-2xl text-lg">
            Our primary focus is rapid workflow automation sprints, supported by
            deep full-stack engineering disciplines across web, mobile, and
            distributed systems.
          </p>
        </div>

        {/* 1. FEATURED SERVICE: AI & Workflow Automation */}
        <div className="mb-16">
          <Card
            variant={featuredService.cardVariant}
            className="border-ink shadow-hard-lg overflow-hidden border-[3px] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="flex flex-col gap-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="ink" pill>
                    {featuredService.badge}
                  </Badge>
                  <span className="border-ink text-ink inline-flex items-center gap-1 rounded-md border-[2px] bg-white px-2.5 py-0.5 font-mono text-xs font-bold">
                    <Sparkles
                      className="text-maroon h-3 w-3"
                      aria-hidden="true"
                    />
                    Core Agency Specialty
                  </span>
                </div>

                <CardTitle className="font-display text-3xl font-black sm:text-4xl">
                  {featuredService.title}
                </CardTitle>

                <CardDescription className="text-ink/85 text-base leading-relaxed sm:text-lg">
                  {featuredService.shortDescription}
                </CardDescription>

                <div className="pt-2">
                  <span className="text-maroon mb-2 block font-mono text-xs font-bold tracking-wider uppercase">
                    Core Capabilities
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {featuredService.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="border-ink/15 text-ink flex items-center gap-2 rounded border bg-white/70 px-3 py-1.5 font-mono text-xs font-medium"
                      >
                        <CheckCircle2
                          className="text-maroon h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-ink/20 flex flex-col justify-between gap-4 lg:col-span-5 lg:border-l lg:pl-8">
                <div className="border-ink shadow-hard-xs rounded-lg border-[2px] bg-white p-4">
                  <span className="text-ink font-display mb-1 block text-sm font-bold">
                    The 5-Day Automation Sprint
                  </span>
                  <p className="font-body text-ink/75 mb-3 text-xs leading-relaxed">
                    We scope and automate one painful bottleneck in 5 days.
                    Fixed fee. If it doesn&apos;t work, you don&apos;t pay.
                  </p>
                  <Button
                    asChild
                    variant="primary"
                    size="sm"
                    className="w-full"
                  >
                    <Link href="/book-a-call">Book a Free Workflow Review</Link>
                  </Button>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/services/${featuredService.slug}`}
                    className="group font-display text-maroon hover:text-ink focus-visible:outline-ink inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span>Explore Division</span>
                    <span className="sr-only"> of {featuredService.title}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* 2. DEMOTED SERVICES: "Also available when you need more" */}
        <div className="border-ink/15 border-t pt-14">
          <div className="mb-8 flex flex-col items-start gap-2">
            <span className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
              Extended Disciplines
            </span>
            <Heading level={3} className="text-2xl font-black sm:text-3xl">
              Also available when you need more
            </Heading>
            <p className="font-body text-ink/80 max-w-xl text-sm">
              Beyond workflow automation, our engineering squads build
              accessible web platforms, mobile applications, custom APIs, and
              provide ongoing SLA support.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {secondaryServices.map((service, index) => (
              <Card
                key={service.slug}
                variant={service.cardVariant}
                className="flex flex-col justify-between transition-transform hover:-translate-y-1"
              >
                <div>
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <Badge variant="ink" pill className="text-[10px]">
                        {service.badge}
                      </Badge>
                      <span className="text-ink/80 font-mono text-xs font-bold">
                        0{index + 2}
                      </span>
                    </div>
                    <CardTitle className="font-display text-xl font-bold">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-ink/80 mt-1 text-xs leading-relaxed">
                      {service.shortDescription}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <ul className="text-ink/90 flex flex-col gap-1.5 pt-1 font-mono text-xs">
                      {service.capabilities.slice(0, 3).map((cap) => (
                        <li key={cap} className="flex items-center gap-1.5">
                          <span
                            className="bg-red h-1.5 w-1.5 shrink-0 rounded-full"
                            aria-hidden="true"
                          />
                          <span className="truncate">{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                <CardFooter className="border-ink/10 border-t pt-3">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group font-display text-maroon hover:text-ink focus-visible:outline-ink inline-flex items-center gap-1.5 text-xs font-bold underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span>Explore Division</span>
                    <span className="sr-only"> of {service.title}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
