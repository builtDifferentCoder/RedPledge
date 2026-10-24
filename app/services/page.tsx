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
  type CardVariant,
} from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sticker } from "@/components/ui/Sticker";
import { type AccentColorToken, getAllServices } from "@/content/services";
import { siteConfig } from "@/content/site";

const serviceCardVariantMap: Record<AccentColorToken, CardVariant> = {
  sun: "sun",
  mint: "mint",
  blush: "blush",
  paper: "white",
  maroon: "maroon",
  coral: "white",
  pink: "blush",
  red: "white",
};

export const metadata: Metadata = {
  title: "Technology Services & Engineering Divisions",
  description:
    "Explore RedPledge's five core engineering divisions: AI automation, web development, mobile apps, custom software, and ongoing maintenance.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Technology Services & Engineering Divisions | ${siteConfig.name}`,
    description:
      "Explore RedPledge's five core engineering divisions: AI automation, web development, mobile apps, custom software, and ongoing maintenance.",
    url: "/services",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Technology Services & Engineering Divisions | ${siteConfig.name}`,
    description:
      "Explore RedPledge's five core engineering divisions: AI automation, web development, mobile apps, custom software, and ongoing maintenance.",
  },
};

export default function ServicesOverviewPage() {
  const services = getAllServices();
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      {/* Hero Header */}
      <Section variant="paper" className="py-16 sm:py-24">
        <Container size="lg">
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="red" pill>
                Full-Service Capabilities
              </Badge>
              <Sticker variant="mint" tilt="left">
                Senior Engineering Only
              </Sticker>
            </div>

            <Heading
              level={1}
              className="text-ink text-4xl leading-tight font-black tracking-tight sm:text-6xl"
            >
              Our Engineering Services & Divisions
            </Heading>

            <p className="font-body text-ink/85 text-xl leading-relaxed">
              We operate across five specialized disciplines to deliver
              resilient AI automation, modern web platforms, offline-first
              mobile apps, and 24/7 infrastructure support.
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

      {/* Services Grid */}
      <Section variant="blush" diagonal="top" className="py-20 sm:py-28">
        <Container size="lg">
          <div className="mb-14 flex flex-col items-start gap-4">
            <Badge variant="maroon">Specialized Squads</Badge>
            <Heading level={2} className="text-3xl font-black sm:text-4xl">
              Five Dedicated Technology Divisions
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              Each division is staffed by dedicated senior specialists with deep
              domain mastery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const isFullWidthOnMd = index === 4;
              return (
                <Card
                  key={service.slug}
                  variant={serviceCardVariantMap[service.accentColorToken]}
                  className={`flex flex-col justify-between transition-transform hover:-translate-y-1 ${
                    isFullWidthOnMd ? "md:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div>
                    <CardHeader>
                      <div className="mb-2 flex items-center justify-between gap-2 font-mono text-xs">
                        <Badge variant="ink" pill>
                          Division 0{index + 1}
                        </Badge>
                        <span className="text-maroon font-bold">
                          {service.stack[0]?.name}
                        </span>
                      </div>
                      <CardTitle className="font-display text-2xl font-bold">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-ink/85 mt-2 text-sm leading-relaxed">
                        {service.oneLinePitch}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="border-ink/10 border-t pt-2">
                      <span className="text-ink/80 mb-2 block font-mono text-xs font-bold tracking-wider uppercase">
                        Core Focus Areas
                      </span>
                      <ul className="text-ink/85 flex flex-col gap-1.5 font-mono text-xs">
                        {service.whatWeBuild.map((item) => (
                          <li
                            key={item.title}
                            className="flex items-center gap-2"
                          >
                            <span
                              className="bg-red h-1.5 w-1.5 shrink-0 rounded-full"
                              aria-hidden="true"
                            />
                            <span>{item.title}</span>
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
                      <Link href={`/services/${service.slug}`}>
                        <span>Explore Division Spec</span>
                        <span className="sr-only"> for {service.title}</span>
                        <span aria-hidden="true"> →</span>
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Final Start a Project CTA (No pricing sections!) */}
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
                Have a Complex Technical Project in Mind?
              </Heading>

              <p className="font-body text-ink/85 text-lg font-medium sm:text-xl">
                Our engineering leadership is ready to review your requirements,
                de-risk scope, and outline an architectural delivery roadmap.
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
