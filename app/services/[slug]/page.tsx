import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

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
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return homeContent.services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = homeContent.services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | ${siteConfig.name}`,
    description: service.shortDescription,
  };
}

export default async function ServiceDivisionPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = homeContent.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <Section variant="paper" className="py-20 md:py-28">
      <Container size="lg" className="flex flex-col gap-10">
        <div className="flex flex-col items-start gap-4">
          <Link
            href="/services"
            className="text-red hover:text-ink focus-visible:outline-ink font-mono text-xs font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            ← All Services
          </Link>
          <Badge
            variant={
              service.cardVariant === "white" ? "paper" : service.cardVariant
            }
          >
            {service.badge}
          </Badge>
          <Heading
            level={1}
            className="text-4xl font-black sm:text-5xl lg:text-6xl"
          >
            {service.title}
          </Heading>
          <p className="font-body text-ink/80 max-w-2xl text-xl leading-relaxed">
            {service.shortDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 pt-4 md:grid-cols-2">
          <Card variant="paper">
            <CardHeader>
              <CardTitle className="font-display text-2xl font-bold">
                Core Capabilities
              </CardTitle>
              <CardDescription>
                Engineered solutions delivered with strict quality controls.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="font-body flex flex-col gap-3 text-base">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2">
                    <span
                      className="bg-red h-2 w-2 rounded-full"
                      aria-hidden="true"
                    />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card
            variant={
              service.cardVariant === "white" ? "paper" : service.cardVariant
            }
            className="flex flex-col justify-between"
          >
            <CardHeader>
              <CardTitle className="font-display text-2xl font-bold">
                Engage This Division
              </CardTitle>
              <CardDescription>
                Partner with our dedicated team of senior specialists.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="font-body text-sm">
                Available for standalone project delivery, architecture reviews,
                or embedded capacity integration.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                <Button asChild variant="primary" size="md">
                  <Link href={siteConfig.cta.primary.href}>
                    {siteConfig.cta.primary.label}
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="md">
                  <Link href={siteConfig.cta.secondary.href}>
                    {siteConfig.cta.secondary.label}
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
