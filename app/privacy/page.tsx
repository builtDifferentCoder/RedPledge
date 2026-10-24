import type { Metadata } from "next";
import Link from "next/link";

import { LegalTodoBanner } from "@/components/legal/LegalTodoBanner";
import { generateBreadcrumbJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "RedPledge Agency privacy policy, data protection governance, and client confidentiality standards.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.name}`,
    description:
      "RedPledge Agency privacy policy, data protection governance, and client confidentiality standards.",
    url: "/privacy",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Privacy Policy | ${siteConfig.name}`,
    description:
      "RedPledge Agency privacy policy, data protection governance, and client confidentiality standards.",
  },
};

export default function PrivacyPage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy" },
  ]);

  return (
    <Section variant="paper" className="py-16 sm:py-24">
      <JsonLd data={breadcrumbJsonLd} />
      <Container size="md">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-start gap-4">
            <Badge variant="maroon">Legal Governance</Badge>
            <Heading
              level={1}
              className="text-ink text-4xl font-black tracking-tight sm:text-5xl"
            >
              Privacy Policy
            </Heading>
            <p className="text-ink/70 font-mono text-xs font-semibold">
              Last Updated: October 2026 • RedPledge Agency Ltd
            </p>
          </div>

          <LegalTodoBanner />

          <Card variant="paper" className="flex flex-col gap-8 p-6 sm:p-10">
            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                1. Overview & Commitment to Confidentiality
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                RedPledge Agency Ltd (&ldquo;RedPledge&rdquo;, &ldquo;we&rdquo;,
                &ldquo;our&rdquo;, or &ldquo;us&rdquo;) provides full-service
                technical engineering, workflow automation, and custom software
                development. We respect client confidentiality and operate on
                strict principles of data minimization and security.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                2. Information We Collect
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                We only collect information directly provided by prospective and
                active clients:
              </p>
              <ul className="font-body text-ink/85 list-disc space-y-2 pl-6 text-base">
                <li>
                  <strong>Contact Inquiries:</strong> Name, work email address,
                  company name, and technical project specifications submitted
                  via our intake forms.
                </li>
                <li>
                  <strong>Discovery Consultations:</strong> Meeting notes,
                  scheduling details via Cal.com, and architectural requirements
                  discussed during intake.
                </li>
                <li>
                  <strong>Anonymous Analytics:</strong> Privacy-focused,
                  cookieless metrics via Plausible Analytics to monitor page
                  traffic without tracking individual users or cross-site
                  identities.
                </li>
              </ul>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                3. Zero Data Sale & Monetization Guarantee
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                We do not sell, rent, lease, or broker your personal information
                or technical requirements to any third party under any
                circumstances. Inbound communications are solely used to
                evaluate project feasibility and deliver agreed-upon engineering
                services.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                4. Client Code & Intellectual Property Sovereignty
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                Client repositories, schema designs, API credentials, and
                internal workflows remain the exclusive intellectual property of
                the client. We do not use proprietary client code or business
                data to train public artificial intelligence models.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                5. International Data Governance & GDPR Compliance
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                For international partners operating in the United Kingdom and
                European Union, we process data in compliance with the UK Data
                Protection Act 2018 and the General Data Protection Regulation
                (GDPR). Clients retain the right to inspect, correct, export, or
                permanently delete any stored communications upon request.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                6. Contact & Data Protection Inquiries
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                For questions regarding this privacy policy or to request data
                deletion, contact our engineering leadership directly at:
              </p>
              <p className="text-maroon font-mono text-sm font-bold">
                <Link
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="underline-offset-4 hover:underline"
                >
                  {siteConfig.contactEmail}
                </Link>
              </p>
            </section>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
