import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description: "Recent case studies and deliverables from RedPledge.",
};

export default function WorkPage() {
  return (
    <Section variant="paper" className="py-20">
      <Container size="lg">
        <Heading level={1} className="text-4xl font-black sm:text-5xl">
          Our Work
        </Heading>
        <p className="font-body text-ink/80 mt-4 max-w-2xl text-lg">
          Selected client projects delivered across the US, UK, and
          international markets.
        </p>
      </Container>
    </Section>
  );
}
