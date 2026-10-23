import type { z } from "zod";

import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { IndustryChipSchema } from "@/content/home";

type Industry = z.infer<typeof IndustryChipSchema>;

interface IndustriesSectionProps {
  industries: Industry[];
}

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  return (
    <Section variant="sun" diagonal="top" className="py-16 sm:py-20">
      <Container
        size="lg"
        className="flex flex-col items-center gap-8 text-center"
      >
        <div>
          <span className="text-maroon mb-2 block font-mono text-xs font-bold tracking-wider uppercase">
            Domain Expertise
          </span>
          <Heading level={2} className="text-3xl font-black sm:text-4xl">
            Industries We Accelerate
          </Heading>
          <p className="font-body text-ink/80 mx-auto mt-3 max-w-xl text-base">
            We adapt our engineering playbooks to strict regulatory, compliance,
            and throughput requirements.
          </p>
        </div>

        <div className="flex max-w-3xl flex-wrap items-center justify-center gap-3">
          {industries.map((ind) => (
            <div
              key={ind.label}
              className="border-ink bg-paper shadow-hard-xs rounded-lg border-[2.5px] px-4 py-2 transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2">
                <Badge variant={ind.badgeVariant} pill>
                  Sector
                </Badge>
                <span className="font-display text-ink text-base font-bold">
                  {ind.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
