import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import type { FaqItem } from "@/content/home";

interface FaqSectionProps {
  faqs: FaqItem[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  return (
    <Section variant="paper" className="py-20 sm:py-28">
      <Container size="md">
        <div className="mb-14 flex flex-col items-center gap-4 text-center">
          <Badge variant="sun">Got Questions?</Badge>
          <Heading level={2} className="text-4xl font-black sm:text-5xl">
            Frequently Asked Questions
          </Heading>
          <p className="font-body text-ink/80 max-w-xl text-lg">
            Clear, transparent answers about our engagement framework, technical
            standards, and IP ownership.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </Section>
  );
}
