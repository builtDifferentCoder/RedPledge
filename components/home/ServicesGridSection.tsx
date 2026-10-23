import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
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
  return (
    <Section variant="paper" className="py-20 sm:py-28">
      <Container size="lg">
        <div className="mb-14 flex flex-col items-start gap-4">
          <Badge variant="red">Core Capabilities</Badge>
          <Heading level={2} className="text-4xl font-black sm:text-5xl">
            Five Dedicated Tech Divisions
          </Heading>
          <p className="font-body text-ink/80 max-w-2xl text-lg">
            Specialized squads delivering battle-tested engineering,
            high-throughput automation, and ongoing production guarantees.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const isFullWidthOnMd = index === 4; // 5th card spans nicely
            return (
              <Card
                key={service.slug}
                variant={service.cardVariant}
                className={`flex flex-col justify-between transition-transform hover:-translate-y-1 ${
                  isFullWidthOnMd ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <Badge variant="ink" pill>
                        {service.badge}
                      </Badge>
                      <span className="text-ink/60 font-mono text-xs font-bold">
                        0{index + 1}
                      </span>
                    </div>
                    <CardTitle className="font-display text-2xl font-bold">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-ink/80 text-sm">
                      {service.shortDescription}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <ul className="text-ink/90 flex flex-col gap-2 pt-2 font-mono text-xs">
                      {service.capabilities.map((cap) => (
                        <li key={cap} className="flex items-center gap-2">
                          <span
                            className="bg-red h-1.5 w-1.5 shrink-0 rounded-full"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </div>

                <CardFooter className="border-ink/10 border-t pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group font-display text-maroon hover:text-ink focus-visible:outline-ink inline-flex items-center gap-1.5 text-sm font-bold underline underline-offset-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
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
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
