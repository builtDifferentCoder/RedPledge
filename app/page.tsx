import Link from "next/link";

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

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <Section variant="paper" className="py-20 md:py-28">
        <Container size="lg" className="flex flex-col items-start gap-8">
          <div className="flex flex-wrap items-center gap-3">
            <Sticker variant="mint" tilt="left">
              International Delivery • US & UK
            </Sticker>
            <Badge variant="sun">Zero Fluff • Pure Engineering</Badge>
          </div>

          <Heading
            level={1}
            className="max-w-4xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl"
          >
            Engineering High-Impact AI, Web & Mobile Systems.
          </Heading>

          <p className="font-body text-ink/80 max-w-2xl text-xl leading-relaxed font-medium">
            {siteConfig.description}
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
        </Container>
      </Section>

      {/* 5 Divisions Highlight */}
      <Section variant="blush" diagonal="top" className="py-20">
        <Container size="lg">
          <div className="mb-12">
            <span className="text-maroon font-mono text-xs font-bold tracking-widest uppercase">
              Core Divisions
            </span>
            <Heading
              level={2}
              className="mt-2 text-3xl font-extrabold sm:text-4xl"
            >
              Five Disciplines, Unified Delivery
            </Heading>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.footer.divisions.links.map((division) => (
              <Card key={division.label} variant="paper" className="h-full">
                <CardHeader>
                  <CardTitle className="font-display text-xl font-bold">
                    {division.label}
                  </CardTitle>
                  <CardDescription>
                    End-to-end architecture, implementation, and production
                    hardening.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link
                    href={division.href}
                    className="text-red hover:text-ink focus-visible:outline-ink font-mono text-xs font-bold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    Explore Division →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
