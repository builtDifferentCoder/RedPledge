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
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";
import { getAllWorkEntries } from "@/content/work";

export const metadata: Metadata = {
  title: "Industries & Sectors We Serve",
  description:
    "Explore technology systems engineered across specialized industries including FinTech, Health Sciences, Logistics, and B2B SaaS.",
  alternates: {
    canonical: "/industries",
  },
  openGraph: {
    title: `Industries & Sectors We Serve | ${siteConfig.name}`,
    description:
      "Explore technology systems engineered across specialized industries including FinTech, Health Sciences, Logistics, and B2B SaaS.",
    url: "/industries",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Industries & Sectors We Serve | ${siteConfig.name}`,
    description:
      "Explore technology systems engineered across specialized industries including FinTech, Health Sciences, Logistics, and B2B SaaS.",
  },
};

export default function IndustriesPage() {
  const publishedWork = getAllWorkEntries();
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
  ]);

  // Hide any industry with no published work
  const activeIndustries = homeContent.industries
    .map((ind) => {
      const relatedWork = publishedWork.filter(
        (work) => work.industry === ind.label
      );
      return {
        ...ind,
        work: relatedWork,
      };
    })
    .filter((ind) => ind.work.length > 0);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      {/* 1. Header Hero */}
      <Section variant="paper" className="py-16 sm:py-24">
        <Container size="lg">
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="mint" pill>
                Domain Expertise
              </Badge>
              <Sticker variant="sun" tilt="slight-left">
                Production Verified
              </Sticker>
            </div>

            <Heading
              level={1}
              className="text-ink text-4xl font-black tracking-tight sm:text-6xl"
            >
              Industries & Domains We Engineer For
            </Heading>

            <p className="font-body text-ink/85 text-xl leading-relaxed font-medium sm:text-2xl">
              We build specialized technology systems tailored to regulatory
              demands, high-throughput loads, and domain workflows.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild variant="primary" size="lg">
                <Link href={siteConfig.cta.primary.href}>
                  {siteConfig.cta.primary.label}
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/work">View All Case Studies</Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Industries List (Hiding any industry without published work) */}
      <Section variant="blush" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-14 flex flex-col items-start gap-4">
            <Badge variant="maroon">Verified Sectors</Badge>
            <Heading level={2} className="text-3xl font-black sm:text-4xl">
              Active Industry Specializations
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              We only highlight industries where we have deployed real,
              verifiable production deliverables.
            </p>
          </div>

          {activeIndustries.length === 0 ? (
            <Card variant="paper" className="p-8 text-center sm:p-12">
              <Heading level={3} className="mb-3 text-2xl font-bold">
                Industry Portfolios Under Verification
              </Heading>
              <p className="font-body text-ink/80 mx-auto mb-6 max-w-xl">
                Our cross-industry case studies are currently being prepared for
                publication. Contact our leadership directly to discuss your
                specific sector requirements.
              </p>
              <Button asChild variant="primary" size="md">
                <Link href="/contact">Inquire for Your Industry</Link>
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {activeIndustries.map((ind) => (
                <Card
                  key={ind.label}
                  variant="paper"
                  className="flex flex-col justify-between transition-transform hover:-translate-y-1"
                >
                  <div>
                    <CardHeader>
                      <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                        <Badge variant={ind.badgeVariant} pill>
                          {ind.label}
                        </Badge>
                        <span className="text-maroon font-bold">
                          {ind.work.length} Case{" "}
                          {ind.work.length === 1 ? "Study" : "Studies"}
                        </span>
                      </div>
                      <CardTitle className="font-display text-2xl font-bold">
                        {ind.label}
                      </CardTitle>
                      <CardDescription className="text-ink/85 mt-2 text-sm leading-relaxed">
                        Production deliverables engineered for partners in the{" "}
                        {ind.label} sector.
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="border-ink/10 border-t pt-3">
                      <span className="text-maroon mb-2 block font-mono text-xs font-bold tracking-wider uppercase">
                        Related Case Studies
                      </span>
                      <ul className="text-ink/85 flex flex-col gap-2 font-mono text-xs">
                        {ind.work.map((w) => (
                          <li key={w.slug}>
                            <Link
                              href={`/work/${w.slug}`}
                              className="text-maroon font-bold underline-offset-2 hover:underline"
                            >
                              → {w.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </div>

                  <CardFooter className="border-ink/10 border-t pt-4">
                    <Button
                      asChild
                      variant="primary"
                      size="sm"
                      className="w-full"
                    >
                      <Link href={`/work/${ind.work[0]?.slug}`}>
                        <span>Explore {ind.label} Work</span>
                        <span aria-hidden="true"> →</span>
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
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
              <Badge variant="maroon">Domain Solutions</Badge>

              <Heading
                level={2}
                className="text-ink text-4xl leading-tight font-black sm:text-5xl"
              >
                Operating in a Regulated or High-Load Sector?
              </Heading>

              <p className="font-body text-ink/85 text-lg font-medium sm:text-xl">
                We handle compliance, zero data leakage constraints, and
                high-throughput reliability across global architectures.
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
