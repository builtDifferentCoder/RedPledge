import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Book a Discovery Call",
  description:
    "Schedule a 30-minute discovery consultation with RedPledge technical leadership.",
};

export default function BookCallPage() {
  return (
    <Section variant="paper" className="py-20">
      <Container size="lg">
        <Heading level={1} className="text-4xl font-black sm:text-5xl">
          Book a Discovery Call
        </Heading>
        <p className="font-body text-ink/80 mt-4 max-w-2xl text-lg">
          Select a time that suits your team for a direct strategy session.
        </p>
      </Container>
    </Section>
  );
}
