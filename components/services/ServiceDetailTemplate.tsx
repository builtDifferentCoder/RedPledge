import { AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
import { Badge, type BadgeVariant } from "@/components/ui/Badge";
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
import type {
  AccentColorToken,
  ServiceDetail,
} from "@/content/services/schema";
import { siteConfig } from "@/content/site";

const serviceBadgeVariantMap: Record<AccentColorToken, BadgeVariant> = {
  sun: "sun",
  mint: "mint",
  blush: "blush",
  paper: "sun",
  maroon: "maroon",
  coral: "sun",
  pink: "pink",
  red: "red",
};

interface ServiceDetailTemplateProps {
  service: ServiceDetail;
}

export function ServiceDetailTemplate({ service }: ServiceDetailTemplateProps) {
  return (
    <>
      {/* 1. Hero Header */}
      <Section variant="paper" className="py-16 sm:py-24">
        <Container size="lg">
          <div className="flex max-w-4xl flex-col items-start gap-6">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 font-mono text-xs">
                <li>
                  <Link
                    href="/services"
                    className="text-maroon focus-visible:outline-ink font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    Services
                  </Link>
                </li>
                <li aria-hidden="true" className="text-ink/60">
                  /
                </li>
                <li>
                  <span
                    aria-current="page"
                    className="text-ink/80 font-semibold"
                  >
                    {service.title}
                  </span>
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant={serviceBadgeVariantMap[service.accentColorToken]}
                pill
              >
                Division Overview
              </Badge>
              <Sticker variant="sun" tilt="slight-right">
                Direct Engineering Squad
              </Sticker>
            </div>

            {/* Exactly ONE h1 landmark on page */}
            <Heading
              level={1}
              className="text-ink text-4xl leading-[1.08] font-black tracking-tight sm:text-6xl lg:text-7xl"
            >
              {service.title}
            </Heading>

            <p className="font-body text-ink/85 max-w-3xl text-xl leading-relaxed font-medium sm:text-2xl">
              {service.oneLinePitch}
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

      {/* 2. Problem Statement */}
      <Section variant="blush" diagonal="top" className="py-20 sm:py-24">
        <Container size="lg">
          <div className="flex max-w-4xl flex-col gap-8">
            <div>
              <span className="text-maroon mb-2 block font-mono text-xs font-bold tracking-wider uppercase">
                The Bottleneck
              </span>
              <Heading level={2} className="text-3xl font-black sm:text-4xl">
                {service.problem.headline}
              </Heading>
              <p className="font-body text-ink/85 mt-4 text-lg leading-relaxed">
                {service.problem.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {service.problem.painPoints.map((point) => (
                <div
                  key={point}
                  className="border-ink shadow-hard-xs flex items-start gap-3 rounded-lg border-[2px] bg-white p-4"
                >
                  <AlertCircle
                    className="text-maroon mt-0.5 h-5 w-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-body text-ink text-sm font-semibold">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. What We Build */}
      <Section variant="paper" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-14 flex flex-col items-start gap-4">
            <Badge variant="mint">Deliverables</Badge>
            <Heading level={2} className="text-4xl font-black sm:text-5xl">
              What We Build & Deliver
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              Production-ready systems architected with strict type safety, zero
              legacy bloat, and automated CI pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {service.whatWeBuild.map((item, index) => (
              <Card
                key={item.title}
                variant="paper"
                className="flex flex-col justify-between"
              >
                <div>
                  <CardHeader>
                    <span className="text-maroon mb-1 block font-mono text-xs font-bold">
                      Capability 0{index + 1}
                    </span>
                    <CardTitle className="font-display text-2xl font-bold">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-ink/85 mt-2 text-sm leading-relaxed">
                      {item.description}
                    </CardDescription>
                  </CardHeader>

                  {item.features && item.features.length > 0 && (
                    <CardContent className="border-ink/10 border-t pt-2">
                      <span className="text-ink/80 mb-2 block font-mono text-xs font-bold tracking-wider uppercase">
                        Features Included
                      </span>
                      <ul className="text-ink/85 flex flex-col gap-2 font-mono text-xs">
                        {item.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <CheckCircle2
                              className="text-maroon h-4 w-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* 4. Process Steps (Node-line motif) */}
      <Section variant="sun" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-14 flex flex-col items-start gap-4">
            <Badge variant="maroon">Milestone Delivery</Badge>
            <Heading level={2} className="text-4xl font-black sm:text-5xl">
              Our Division Execution Process
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              From initial audit to hardened deployment, our sprints move fast
              with total transparency.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step) => (
              <div key={step.stepNumber} className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="border-ink bg-paper text-ink shadow-hard-xs flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[2.5px] font-mono text-sm font-black">
                    0{step.stepNumber}
                  </div>
                  <span className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
                    Phase {step.stepNumber}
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
                    <CardDescription className="text-ink/85 text-sm leading-relaxed">
                      {step.description}
                    </CardDescription>
                  </CardHeader>

                  {step.deliverables && step.deliverables.length > 0 && (
                    <CardContent className="border-ink/10 border-t pt-2">
                      <span className="text-ink/80 mb-1 block font-mono text-xs font-bold tracking-wider uppercase">
                        Deliverables:
                      </span>
                      <ul className="text-ink/85 flex flex-col gap-1 font-mono text-xs">
                        {step.deliverables.map((del) => (
                          <li key={del} className="flex items-center gap-1.5">
                            <span
                              className="bg-red h-1.5 w-1.5 shrink-0 rounded-full"
                              aria-hidden="true"
                            />
                            <span>{del}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  )}
                </Card>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Tech Stack */}
      <Section variant="paper" className="py-20 sm:py-24">
        <Container size="lg">
          <div className="mb-12 flex flex-col items-center gap-4 text-center">
            <Badge variant="ink">Engineering Tools</Badge>
            <Heading level={2} className="text-3xl font-black sm:text-4xl">
              Technologies & Frameworks We Deploy
            </Heading>
            <p className="font-body text-ink/80 max-w-xl text-base">
              Modern, battle-tested toolchains selected for maintainability,
              developer speed, and longevity.
            </p>
          </div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            {service.stack.map((item) => (
              <div
                key={item.name}
                className="border-ink shadow-hard-xs flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-lg border-[2.5px] bg-white px-5 py-3 sm:justify-start"
              >
                <span className="font-display text-ink text-base font-bold">
                  {item.name}
                </span>
                <Badge variant="mint" pill>
                  {item.category}
                </Badge>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 6. Division FAQs */}
      <Section variant="mint" diagonal="top" className="py-20 sm:py-28">
        <Container size="md">
          <div className="mb-14 flex flex-col items-center gap-4 text-center">
            <Badge variant="ink">FAQ</Badge>
            <Heading level={2} className="text-4xl font-black sm:text-5xl">
              Questions About {service.title}
            </Heading>
            <p className="font-body text-ink/80 max-w-xl text-lg">
              Clear answers about scope, deployment architecture, and code
              ownership.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {service.faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`faq-${index}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </Section>

      {/* 7. Final Start a Project CTA (No pricing anywhere!) */}
      <Section variant="paper" className="py-20 sm:py-28">
        <Container size="lg">
          <Card
            variant="blush"
            className="border-ink shadow-hard-lg relative overflow-hidden border-[2.5px] p-8 text-center sm:p-14"
          >
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
              <Badge variant="maroon">Take The Next Step</Badge>

              <Heading
                level={2}
                className="text-ink text-4xl leading-tight font-black sm:text-5xl"
              >
                Ready to Deploy {service.title}?
              </Heading>

              <p className="font-body text-ink/85 text-lg font-medium sm:text-xl">
                Contact our engineering leadership to review your specifications
                or schedule a technical discovery session.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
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
