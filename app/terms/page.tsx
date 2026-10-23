import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing engagement and services with RedPledge Agency Ltd.",
};

export default function TermsPage() {
  return (
    <Section variant="paper" className="py-20">
      <Container size="lg">
        <Heading level={1} className="text-4xl font-black sm:text-5xl">
          Terms of Service
        </Heading>
        <p className="font-body text-ink/80 mt-4 max-w-2xl text-base">
          Standard terms of engagement for agency services, project
          deliverables, and software maintenance.
        </p>
      </Container>
    </Section>
  );
}
