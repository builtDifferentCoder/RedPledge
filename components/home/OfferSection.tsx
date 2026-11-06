import { CheckCircle2, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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
import type { SprintOffer } from "@/content/home";

interface OfferSectionProps {
  offer: SprintOffer;
}

export function OfferSection({ offer }: OfferSectionProps) {
  return (
    <Section
      id="how-it-works"
      variant="white"
      diagonal="top"
      className="py-20 sm:py-28"
    >
      <Container size="lg">
        {/* Section Header */}
        <div className="mb-14 flex flex-col items-start gap-4">
          <Badge variant="mint">{offer.eyebrow}</Badge>
          <div className="flex flex-col gap-2">
            <Heading level={2} className="text-4xl font-black sm:text-5xl">
              {offer.title}
            </Heading>
            <p className="font-body text-ink/80 max-w-2xl text-lg">
              {offer.description}
            </p>
          </div>
        </div>

        {/* Pricing & Guarantee Banner */}
        <div className="border-ink bg-sun shadow-hard mb-12 rounded-lg border-[2.5px] p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="ink" pill>
                  Fixed Sprint Pricing
                </Badge>
                <span className="text-ink/80 font-mono text-xs font-bold">
                  Zero Hourly Billing
                </span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-maroon font-mono text-4xl font-black sm:text-5xl">
                  {offer.price}
                </span>
                <span className="font-body text-ink/80 text-sm font-semibold">
                  all-inclusive single sprint fee
                </span>
              </div>
              <div className="text-ink flex items-center gap-2 text-xs font-bold">
                <ShieldCheck
                  className="text-maroon h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>{offer.priceSubtext}</span>
              </div>
            </div>

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="primary" size="lg">
                <Link href="/book-a-call">
                  Book a free 15-minute workflow review
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Deliverables 4-Card Grid */}
        <div className="mb-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offer.deliverables.map((item, idx) => (
            <Card
              key={item.title}
              variant="paper"
              className="flex flex-col justify-between"
            >
              <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                  <Badge variant="maroon" pill>
                    {item.badge}
                  </Badge>
                  <span className="text-ink/80 font-mono text-xs font-bold">
                    0{idx + 1}
                  </span>
                </div>
                <CardTitle className="font-display text-xl font-bold">
                  {item.title}
                </CardTitle>
                <CardDescription className="text-ink/85 mt-2 text-sm leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="border-ink/10 border-t pt-3">
                <div className="text-maroon flex items-center gap-1.5 font-mono text-xs font-bold">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  <span>Guaranteed Deliverable</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 3-Step Process: How the Sprint Works */}
        <div className="border-ink/15 border-t pt-16">
          <div className="mb-12 flex flex-col items-start gap-3">
            <Badge variant="sun">Sprint Protocol</Badge>
            <Heading level={3} className="text-3xl font-black sm:text-4xl">
              How the 5-Day Sprint Works
            </Heading>
            <p className="font-body text-ink/80 max-w-xl text-base">
              A streamlined, low-overhead process engineered to take you from a
              manual bottleneck to autonomous execution in 5 working days.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {offer.howItWorks.map((step) => (
              <div
                key={step.title}
                className="border-ink bg-paper shadow-hard flex flex-col justify-between rounded-lg border-[2.5px] p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="border-ink bg-sun text-ink shadow-hard-xs flex h-8 items-center justify-center rounded-md border-[2px] px-3 font-mono text-xs font-black">
                      {step.dayLabel}
                    </span>
                    <span className="text-ink/80 font-mono text-xs font-bold">
                      Step 0{step.stepNumber + 1}
                    </span>
                  </div>

                  <h4 className="font-display text-ink text-xl font-bold">
                    {step.title}
                  </h4>
                  <p className="font-body text-ink/85 mt-2 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="border-ink/10 mt-6 border-t pt-3">
                  <span className="text-maroon font-mono text-xs font-semibold">
                    {step.stepNumber === 0
                      ? "Zero commitment diagnostic"
                      : step.stepNumber === 1
                        ? "Active development & testing"
                        : "Post-launch guarantee active"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Action trigger below steps */}
          <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
            <Button asChild variant="primary" size="lg">
              <Link href="/book-a-call">
                Book a free 15-minute workflow review &rarr;
              </Link>
            </Button>
            <p className="font-body text-ink/75 text-xs font-medium">
              Direct consultation with Hamza (Founder). No pushy sales reps.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
