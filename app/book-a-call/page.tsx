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
  title: "Book a Free 15-Minute Workflow Review",
  description:
    "Schedule a free 15-minute workflow review directly with Hamza (Founder & Technical Lead) to scope your 5-Day Automation Sprint.",
  alternates: {
    canonical: "/book-a-call",
  },
  openGraph: {
    title: `Book a Free 15-Minute Workflow Review | ${siteConfig.name}`,
    description:
      "Schedule a free 15-minute workflow review directly with Hamza (Founder & Technical Lead) to scope your 5-Day Automation Sprint.",
    url: "/book-a-call",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Book a Free 15-Minute Workflow Review | ${siteConfig.name}`,
    description:
      "Schedule a free 15-minute workflow review directly with Hamza (Founder & Technical Lead) to scope your 5-Day Automation Sprint.",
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
            <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
              <Badge variant="mint">15-Minute Review</Badge>
              <Sticker tilt="slight-right" variant="sun" className="text-xs">
                Zero Pushy Sales
              </Sticker>
            </div>

            <Heading
              level={1}
              className="text-4xl font-black sm:text-5xl lg:text-6xl"
            >
              Book a Free 15-Minute Workflow Review
            </Heading>

            <p className="font-body text-ink/80 mt-4 max-w-xl text-lg leading-relaxed sm:text-xl">
              Pick a time on the calendar below. We will dissect your manual
              bottleneck, evaluate API feasibility, and tell you if we can
              automate it in 5 days under our performance guarantee.
            </p>

            {/* Who you'll talk to banner */}
            <div className="border-ink/20 shadow-hard-xs text-ink mt-6 inline-block max-w-full rounded-md border bg-white/80 px-4 py-2 font-mono text-xs font-semibold">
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
          </div>

          <div className="mx-auto max-w-3xl">
            <CalEmbed initialLoaded={true} />
          </div>
        </Container>
      </Section>
    </>
  );
}
