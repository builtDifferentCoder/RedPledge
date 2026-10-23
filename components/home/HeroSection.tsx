import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sticker } from "@/components/ui/Sticker";
import type { HeroContent } from "@/content/home";

import { LeadResponseDemo } from "./LeadResponseDemo";
import { NodeNetworkCanvas } from "./NodeNetworkCanvas";
import { RotatingWord } from "./RotatingWord";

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
            {/* Floating stickers */}
            <div className="flex flex-wrap items-center gap-3">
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
              <span>{content.headlinePrefix} </span>
              <RotatingWord words={content.rotatingWords} />{" "}
              <span>{content.headlineSuffix}</span>
            </Heading>

            <p className="font-body text-ink/80 max-w-xl text-lg leading-relaxed font-medium sm:text-xl">
              {content.description}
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
