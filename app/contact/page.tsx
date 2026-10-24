import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact & Start a Project",
  description:
    "Reach out to discuss your technical requirements and launch a project.",
};

export default function ContactPage() {
  return (
    <Section variant="paper" className="py-20">
      <Container size="lg">
        <Heading level={1} className="text-4xl font-black sm:text-5xl">
          Start a Project
        </Heading>
        <p className="font-body text-ink/80 mt-4 max-w-2xl text-lg">
          Tell us about your technical goals. We respond to every inquiry within
          24 business hours.
        </p>
      </Container>
    </Section>
  );
}
