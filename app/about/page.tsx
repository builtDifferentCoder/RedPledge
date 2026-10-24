import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about the team and engineering principles behind RedPledge.",
};

export default function AboutPage() {
  return (
    <Section variant="paper" className="py-20">
      <Container size="lg">
        <Heading level={1} className="text-4xl font-black sm:text-5xl">
          About RedPledge
        </Heading>
        <p className="font-body text-ink/80 mt-4 max-w-2xl text-lg">
          A full-service technical partner delivering battle-tested engineering,
          design rigor, and transparent execution.
        </p>
      </Container>
    </Section>
  );
}
