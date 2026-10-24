import type { Metadata } from "next";

import { CalEmbed } from "@/components/contact/CalEmbed";
import { generateBreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sticker } from "@/components/ui/Sticker";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Book a Discovery Call",
  description:
    "Schedule a 30-minute direct consultation with RedPledge technical leadership to scope your project.",
  alternates: {
    canonical: "/book-a-call",
  },
  openGraph: {
    title: `Book a Discovery Call | ${siteConfig.name}`,
    description:
      "Schedule a 30-minute direct consultation with RedPledge technical leadership to scope your project.",
    url: "/book-a-call",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Book a Discovery Call | ${siteConfig.name}`,
    description:
      "Schedule a 30-minute direct consultation with RedPledge technical leadership to scope your project.",
  },
};

export default function BookCallPage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Book a Call", path: "/book-a-call" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <Section variant="paper" className="py-16 sm:py-24">
        <Container size="lg">
          <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center">
            <div className="mb-4 flex items-center gap-3">
              <Badge variant="mint">30-Min Strategy Call</Badge>
              <Sticker tilt="slight-right" variant="sun" className="text-xs">
                No Pushy Sales
              </Sticker>
            </div>

            <Heading
              level={1}
              className="text-4xl font-black sm:text-5xl lg:text-6xl"
            >
              Book a Technical Consultation
            </Heading>

            <p className="font-body text-ink/80 mt-4 max-w-xl text-lg leading-relaxed sm:text-xl">
              Pick a time that works for your team. We will review your
              architecture, assess feasibility, and outline immediate action
              items.
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <CalEmbed initialLoaded={false} />
          </div>
        </Container>
      </Section>
    </>
  );
}
