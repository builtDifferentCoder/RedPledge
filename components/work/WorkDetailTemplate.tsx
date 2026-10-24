import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sticker } from "@/components/ui/Sticker";
import { MdxContent } from "@/components/work/MdxContent";
import { siteConfig } from "@/content/site";
import type { WorkEntry } from "@/content/work/schema";

interface WorkDetailTemplateProps {
  work: WorkEntry;
  children?: React.ReactNode;
}

export function WorkDetailTemplate({
  work,
  children,
}: WorkDetailTemplateProps) {
  const outcomeText =
    typeof work.outcome === "string"
      ? work.outcome
      : work.outcome?.metric
        ? `${work.outcome.metric}${work.outcome.label ? ` - ${work.outcome.label}` : ""}`
        : null;

  return (
    <>
      {/* 1. Header & Lead */}
      <Section variant="paper" className="py-16 sm:py-24">
        <Container size="lg">
          <div className="flex max-w-4xl flex-col items-start gap-6">
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 font-mono text-xs">
                <li>
                  <Link
                    href="/work"
                    className="text-maroon focus-visible:outline-ink font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    Work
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
                    {work.title}
                  </span>
                </li>
              </ol>
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="mint" pill>
                Case Study
              </Badge>
              {work.draft && (
                <Sticker variant="sun" tilt="slight-left">
                  Draft Preview
                </Sticker>
              )}
              {work.industry && (
                <Badge variant="paper" pill>
                  {work.industry}
                </Badge>
              )}
            </div>

            {/* Exactly ONE h1 on the page */}
            <Heading
              level={1}
              className="text-ink text-4xl leading-[1.08] font-black tracking-tight sm:text-6xl lg:text-7xl"
            >
              {work.title}
            </Heading>

            <p className="font-body text-ink/85 text-xl leading-relaxed font-medium sm:text-2xl">
              {work.summary}
            </p>

            {/* Metadata Chips Bar */}
            <div className="border-ink/15 flex w-full flex-wrap items-center gap-6 border-y-2 py-4 font-mono text-xs">
              <div>
                <span className="text-maroon block font-bold tracking-wider uppercase">
                  Client
                </span>
                <span className="text-ink font-semibold">{work.client}</span>
              </div>
              <div className="bg-ink/15 h-6 w-[2px]" aria-hidden="true" />
              <div>
                <span className="text-maroon block font-bold tracking-wider uppercase">
                  Year
                </span>
                <span className="text-ink font-semibold">{work.year}</span>
              </div>
              <div className="bg-ink/15 h-6 w-[2px]" aria-hidden="true" />
              <div>
                <span className="text-maroon block font-bold tracking-wider uppercase">
                  Services
                </span>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {work.services.map((srv) => (
                    <Badge key={srv} variant="blush">
                      {srv}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Outcome Highlight Callout */}
            {outcomeText && (
              <Card
                variant="sun"
                className="border-ink shadow-hard w-full border-[2.5px] p-6"
              >
                <span className="text-maroon mb-1 block font-mono text-xs font-bold tracking-wider uppercase">
                  Key Production Outcome
                </span>
                <span className="font-display text-ink block text-2xl font-black sm:text-3xl">
                  {outcomeText}
                </span>
              </Card>
            )}
          </div>
        </Container>
      </Section>

      {/* 2. Structured Specifications & Tech Stack */}
      <Section variant="blush" diagonal="top" className="py-12 sm:py-16">
        <Container size="lg">
          <div className="flex flex-col gap-4">
            <span className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
              Core Tech Stack & Tooling
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {work.stack.map((item) => (
                <div
                  key={item}
                  className="border-ink font-display text-ink shadow-hard-xs rounded-lg border-[2px] bg-white px-4 py-2 text-sm font-bold"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Case Study MDX Body (Problem, Solution, Stack, Outcome) */}
      <Section variant="paper" className="py-16 sm:py-24">
        <Container size="md">
          <article className="prose-container max-w-none">
            {children ?? <MdxContent source={work.content} />}
          </article>
        </Container>
      </Section>

      {/* 4. Final Conversion CTA Block (No pricing anywhere!) */}
      <Section variant="mint" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <Card
            variant="paper"
            className="border-ink shadow-hard-lg relative overflow-hidden border-[2.5px] p-8 text-center sm:p-14"
          >
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
              <Badge variant="maroon">Deliverable Impact</Badge>

              <Heading
                level={2}
                className="text-ink text-4xl leading-tight font-black sm:text-5xl"
              >
                Need Similar Outcomes For Your Platform?
              </Heading>

              <p className="font-body text-ink/85 text-lg font-medium sm:text-xl">
                Our senior engineering team designs, builds, and maintains
                custom software with guaranteed execution standards.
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
