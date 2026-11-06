import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sticker } from "@/components/ui/Sticker";
import type { HeroContent } from "@/content/home";

import { LeadResponseDemo } from "./LeadResponseDemo";
import { NodeNetworkCanvas } from "./NodeNetworkCanvas";

interface HeroSectionProps {
  content: HeroContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <Section
      variant="paper"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      {/* Signature Node-network canvas background */}
      <NodeNetworkCanvas />

      <Container size="lg" className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Text and Headlines */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            {/* Offer eyebrow badge & floating stickers */}
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="maroon"
                pill
                className="font-mono text-xs font-bold tracking-wider uppercase"
              >
                {content.eyebrow}
              </Badge>
              {content.stickers.map((sticker) => (
                <Sticker
                  key={sticker.text}
                  variant={sticker.variant}
                  tilt={sticker.tilt}
                >
                  {sticker.text}
                </Sticker>
              ))}
            </div>

            <Heading
              level={1}
              className="text-ink text-4xl leading-[1.08] font-black tracking-tight sm:text-6xl xl:text-7xl"
            >
              {content.h1}
            </Heading>

            <p className="font-body text-ink/90 max-w-xl text-lg leading-relaxed font-semibold sm:text-xl">
              {content.subhead}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild variant="primary" size="lg">
                <Link href={content.primaryCta.href}>
                  {content.primaryCta.label}
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={content.secondaryCta.href}>
                  {content.secondaryCta.label}
                </Link>
              </Button>
            </div>

            {/* Row of 3 generic example workflows */}
            <div className="border-ink/20 mt-4 w-full border-t pt-5">
              <span className="text-maroon mb-3 block font-mono text-xs font-bold tracking-wider uppercase">
                Common Automations We Ship in 5 Days:
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {content.exampleWorkflows.map((flow) => (
                  <div
                    key={flow.title}
                    className="border-ink shadow-hard-xs flex flex-col justify-between rounded-lg border-[2px] bg-white p-3"
                  >
                    <div>
                      <Badge
                        variant="ink"
                        pill
                        className="px-2 py-0.5 text-[10px]"
                      >
                        {flow.badge}
                      </Badge>
                      <h2 className="font-display text-ink mt-2 text-sm font-bold">
                        {flow.title}
                      </h2>
                      <p className="font-body text-ink/75 mt-1 text-xs leading-relaxed">
                        {flow.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Automation Demo */}
          <div className="flex justify-center lg:col-span-5">
            <LeadResponseDemo />
          </div>
        </div>
      </Container>
    </Section>
  );
}
