import Link from "next/link";
import type { z } from "zod";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sticker } from "@/components/ui/Sticker";
import type { FinalCtaSchema } from "@/content/home";
import { siteConfig } from "@/content/site";

type FinalCta = z.infer<typeof FinalCtaSchema>;

interface FinalCtaSectionProps {
  cta: FinalCta;
}

export function FinalCtaSection({ cta }: FinalCtaSectionProps) {
  return (
    <Section variant="paper" className="py-20 sm:py-28">
      <Container size="lg">
        <Card
          variant="blush"
          className="border-ink shadow-hard-lg relative overflow-hidden border-[2.5px] p-8 text-center sm:p-14"
        >
          <div className="absolute top-4 right-4 hidden sm:block">
            <Sticker variant="sun" tilt="right">
              Fast Response
            </Sticker>
          </div>

          <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
            <Badge variant="maroon">{cta.eyebrow}</Badge>

            <Heading
              level={2}
              className="text-ink text-4xl leading-tight font-black sm:text-5xl lg:text-6xl"
            >
              {cta.title}
            </Heading>

            <p className="font-body text-ink/80 text-lg font-medium sm:text-xl">
              {cta.description}
            </p>

            {/* Who you'll talk to near the CTA */}
            <div className="border-ink/20 text-ink rounded-md border bg-white/70 px-4 py-2 font-mono text-xs font-semibold">
              Who you&apos;ll talk to:{" "}
              <span className="text-maroon font-bold">
                {siteConfig.founder.name}
              </span>{" "}
              ({siteConfig.founder.role}) —{" "}
              <a
                href={siteConfig.founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-maroon hover:text-ink underline underline-offset-2 focus-visible:outline-2"
              >
                LinkedIn Profile
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button asChild variant="primary" size="lg">
                <Link href={cta.primaryCta.href}>{cta.primaryCta.label}</Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href={cta.secondaryCta.href}>
                  {cta.secondaryCta.label}
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </Container>
    </Section>
  );
}
