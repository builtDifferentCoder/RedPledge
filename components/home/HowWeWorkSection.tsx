import { Badge } from "@/components/ui/Badge";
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
import type { HowWeWorkStep } from "@/content/home";

interface HowWeWorkSectionProps {
  steps: HowWeWorkStep[];
}

export function HowWeWorkSection({ steps }: HowWeWorkSectionProps) {
  return (
    <Section variant="paper" className="py-20 sm:py-28">
      <Container size="lg">
        <div className="mb-16 flex flex-col items-start gap-4">
          <Badge variant="mint">Our Methodology</Badge>
          <Heading level={2} className="text-4xl font-black sm:text-5xl">
            How We Deliver
          </Heading>
          <p className="font-body text-ink/80 max-w-xl text-lg">
            A battle-tested 4-phase delivery system engineered to de-risk scope,
            iterate rapidly, and support at scale.
          </p>
        </div>

        {/* Node-line connecting motif for Desktop */}
        <div className="relative">
          <div
            className="bg-ink absolute top-12 right-8 left-8 -z-0 hidden h-[3px] lg:block"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.stepNumber} className="flex flex-col gap-4">
                {/* Node indicator */}
                <div className="flex items-center gap-3">
                  <div className="border-ink bg-sun text-ink shadow-hard-xs flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[2.5px] font-mono text-sm font-black">
                    0{step.stepNumber}
                  </div>
                  <span className="text-maroon font-mono text-xs font-bold tracking-wider uppercase">
                    {step.subtitle}
                  </span>
                </div>

                <Card
                  variant="white"
                  className="flex h-full flex-col justify-between"
                >
                  <CardHeader>
                    <CardTitle className="font-display text-2xl font-bold">
                      {step.title}
                    </CardTitle>
                    <CardDescription className="text-ink/80 text-sm">
                      {step.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="border-ink/10 border-t pt-2">
                    <span className="text-ink/80 mb-2 block font-mono text-xs font-bold tracking-wider uppercase">
                      Key Deliverables
                    </span>
                    <ul className="text-ink/90 flex flex-col gap-1.5 font-mono text-xs">
                      {step.deliverables.map((del) => (
                        <li key={del} className="flex items-center gap-2">
                          <span
                            className="bg-red h-1.5 w-1.5 shrink-0 rounded-full"
                            aria-hidden="true"
                          />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
