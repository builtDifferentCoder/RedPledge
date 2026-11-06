import type { Metadata } from "next";
import Link from "next/link";

import { generateBreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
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
import { Sticker } from "@/components/ui/Sticker";
import { siteConfig } from "@/content/site";
import { getAllWorkEntries } from "@/content/work";

export const metadata: Metadata = {
  title: "Case Studies & Delivered Engineering Work",
  description:
    "Explore case studies of production AI automation, web applications, mobile platforms, and custom software systems built by RedPledge.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: `Case Studies & Delivered Engineering Work | ${siteConfig.name}`,
    description:
      "Explore case studies of production AI automation, web applications, mobile platforms, and custom software systems built by RedPledge.",
    url: "/work",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Case Studies & Delivered Engineering Work | ${siteConfig.name}`,
    description:
      "Explore case studies of production AI automation, web applications, mobile platforms, and custom software systems built by RedPledge.",
  },
};

export default function WorkOverviewPage() {
  const workEntries = getAllWorkEntries();
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      {/* 1. Header Hero */}
      <Section variant="paper" className="py-16 sm:py-24">
        <Container size="lg">
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="red" pill>
                Production Deliverables
              </Badge>
              <Sticker variant="mint" tilt="slight-left">
                Production Outcomes
              </Sticker>
            </div>

            <Heading
              level={1}
              className="text-ink text-4xl font-black tracking-tight sm:text-6xl"
            >
              Our Engineering Work & Case Studies
            </Heading>

            <p className="font-body text-ink/85 text-xl leading-relaxed font-medium">
              Explore how we architect, engineer, and support mission-critical
              technology for international partners across the US and UK.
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

      {/* 2. Case Studies Grid */}
      <Section variant="blush" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-14 flex flex-col items-start gap-4">
            <Badge variant="maroon">Deliverables</Badge>
            <Heading level={2} className="text-3xl font-black sm:text-4xl">
              Featured Case Studies
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              Each engagement reflects our focus on type safety, rigorous
              architecture, and measurable client results.
            </p>
          </div>

          {workEntries.length === 0 ? (
            <Card variant="paper" className="p-8 text-center sm:p-12">
              <Heading level={3} className="mb-3 text-2xl font-bold">
                Case Studies In Hardening
              </Heading>
              <p className="font-body text-ink/80 mx-auto mb-6 max-w-xl">
                Our portfolio entries are undergoing client review and
                verification. Reach out directly to receive private architecture
                blueprints and past delivery references.
              </p>
              <Button asChild variant="primary" size="md">
                <Link href="/contact">Request Portfolio Walkthrough</Link>
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {workEntries.map((item) => {
                const outcomeText =
                  typeof item.outcome === "string"
                    ? item.outcome
                    : item.outcome?.metric || null;

                return (
                  <Card
                    key={item.slug}
                    variant="paper"
                    className="flex flex-col justify-between transition-transform hover:-translate-y-1"
                  >
                    <div>
                      <CardHeader>
                        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                          <span className="text-maroon font-bold">
                            {item.client}
                          </span>
                          <span className="text-ink/75 font-semibold">
                            {item.year}
                          </span>
                        </div>
                        <CardTitle className="font-display text-2xl font-bold">
                          {item.title}
                        </CardTitle>
                        <CardDescription className="text-ink/85 mt-2 text-sm leading-relaxed">
                          {item.summary}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="border-ink/10 border-t pt-3">
                        <div className="mb-3 flex flex-wrap gap-1.5">
                          {item.services.map((srv) => (
                            <Badge key={srv} variant="sun" pill>
                              {srv}
                            </Badge>
                          ))}
                        </div>

                        {outcomeText && (
                          <div className="border-ink text-maroon shadow-hard-xs rounded border-[2px] bg-white p-2.5 font-mono text-xs font-bold">
                            ✓ {outcomeText}
                          </div>
                        )}
                      </CardContent>
                    </div>

                    <CardFooter className="border-ink/10 border-t pt-4">
                      <Button
                        asChild
                        variant="primary"
                        size="sm"
                        className="w-full"
                      >
                        <Link href={`/work/${item.slug}`}>
                          <span>Read Case Study</span>
                          <span className="sr-only"> for {item.title}</span>
                          <span aria-hidden="true"> →</span>
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          )}
        </Container>
      </Section>

      {/* 3. Closing Conversion CTA (No pricing anywhere!) */}
      <Section variant="paper" className="py-20 sm:py-28">
        <Container size="lg">
          <Card
            variant="sun"
            className="border-ink shadow-hard-lg relative overflow-hidden border-[2.5px] p-8 text-center sm:p-14"
          >
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
              <Badge variant="maroon">Collaborate With Us</Badge>

              <Heading
                level={2}
                className="text-ink text-4xl leading-tight font-black sm:text-5xl"
              >
                Ready to Build Your Next Milestone?
              </Heading>

              <p className="font-body text-ink/85 text-lg font-medium sm:text-xl">
                Let&apos;s evaluate your requirements, design an execution
                blueprint, and get your project into development.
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
