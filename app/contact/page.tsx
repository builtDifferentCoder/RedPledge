import { Clock, ShieldCheck, Zap } from "lucide-react";
import type { Metadata } from "next";

import { CalEmbed } from "@/components/contact/CalEmbed";
import { ContactForm } from "@/components/contact/ContactForm";
import { generateBreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { Sticker } from "@/components/ui/Sticker";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Start a Project",
  description:
    "Connect directly with Hamza (Founder & Technical Lead) for workflow automation, full-stack web and mobile apps, and custom software.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact & Start a Project | ${siteConfig.name}`,
    description:
      "Connect directly with Hamza (Founder & Technical Lead) for workflow automation, full-stack web and mobile apps, and custom software.",
    url: "/contact",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact & Start a Project | ${siteConfig.name}`,
    description:
      "Connect directly with Hamza (Founder & Technical Lead) for workflow automation, full-stack web and mobile apps, and custom software.",
  },
};

const valuePoints = [
  {
    icon: Clock,
    title: "24-Hour Technical Response",
    text: "Your inquiry is directly reviewed by senior software architects, not commission-based sales reps.",
  },
  {
    icon: ShieldCheck,
    title: "Mutual NDA by Default",
    text: "We execute non-disclosure agreements before reviewing proprietary architectures and codebase repos.",
  },
  {
    icon: Zap,
    title: "Rapid Scoping & Roadmap",
    text: "We deliver concrete project estimates, architecture specifications, and implementation milestones.",
  },
];

export default function ContactPage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <Section
        variant="paper"
        className="border-ink border-b-[2.5px] py-16 sm:py-24"
      >
        <Container size="lg">
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="maroon">Direct Engineering Access</Badge>
              <Sticker tilt="slight-left" variant="sun" className="text-xs">
                Response in &lt; 24h
              </Sticker>
            </div>

            <Heading
              level={1}
              className="max-w-3xl text-4xl font-black sm:text-5xl lg:text-6xl"
            >
              Start a Project with Our Senior Squad
            </Heading>

            <p className="font-body text-ink/80 mt-2 max-w-2xl text-lg leading-relaxed sm:text-xl">
              Tell us about your automation, web, mobile, or enterprise software
              challenges. We do not do junior hand-offs or vanity proposals.
            </p>

            {/* Who you'll talk to pill */}
            <div className="border-ink/20 shadow-hard-xs text-ink mt-2 inline-flex items-center gap-2 rounded-md border bg-white px-4 py-2 font-mono text-xs font-semibold">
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

          {/* Quick value trust badges */}
          <div className="mt-12 mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {valuePoints.map((point) => {
              const Icon = point.icon;
              return (
                <div
                  key={point.title}
                  className="border-ink shadow-hard-xs flex flex-col justify-start rounded-lg border-[2.5px] bg-white p-5"
                >
                  <div className="border-ink bg-blush text-maroon mb-3 flex h-10 w-10 items-center justify-center rounded-md border-[2px]">
                    <Icon className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
                  </div>
                  <h2 className="font-display text-ink mb-1 text-base font-bold">
                    {point.title}
                  </h2>
                  <p className="font-body text-ink/80 text-xs leading-relaxed">
                    {point.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* The Contact Form */}
          <div className="mx-auto max-w-3xl">
            <ContactForm />
          </div>
        </Container>
      </Section>

      {/* Direct Booking Section with Lazy-Loaded Cal.com */}
      <Section
        id="discovery-calendar"
        variant="white"
        className="py-16 sm:py-20"
      >
        <Container size="lg">
          <div className="mx-auto max-w-3xl">
            <CalEmbed />
          </div>
        </Container>
      </Section>
    </>
  );
}
