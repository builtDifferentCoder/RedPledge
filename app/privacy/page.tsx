import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "RedPledge privacy policy and data governance practices.",
};

export default function PrivacyPage() {
  return (
    <Section variant="paper" className="py-20">
      <Container size="lg">
        <Heading level={1} className="text-4xl font-black sm:text-5xl">
          Privacy Policy
        </Heading>
        <p className="font-body text-ink/80 mt-4 max-w-2xl text-base">
          RedPledge prioritizes client confidentiality and data minimization. We
          do not sell user data.
        </p>
      </Container>
    </Section>
  );
}
