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
  title: "Terms of Service",
  description:
    "Standard terms of technical engagement, intellectual property transfer, and delivery governance with RedPledge Agency Ltd.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: `Terms of Service | ${siteConfig.name}`,
    description:
      "Standard terms of technical engagement, intellectual property transfer, and delivery governance with RedPledge Agency Ltd.",
    url: "/terms",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Terms of Service | ${siteConfig.name}`,
    description:
      "Standard terms of technical engagement, intellectual property transfer, and delivery governance with RedPledge Agency Ltd.",
  },
};

export default function TermsPage() {
  const breadcrumbJsonLd = generateBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Terms of Service", path: "/terms" },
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
              Terms of Service
            </Heading>
            <p className="text-ink/70 font-mono text-xs font-semibold">
              Last Updated: October 2026 • RedPledge Agency Ltd
            </p>
          </div>

          <LegalTodoBanner />

          <Card variant="paper" className="flex flex-col gap-8 p-6 sm:p-10">
            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                1. Scope of Engagement
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                These Terms of Service govern all technical development,
                consulting, and maintenance agreements between RedPledge Agency
                Ltd and the client. Project specifications, deliverables, and
                timelines are codified in individual Statements of Work (SOWs)
                or sprint milestone agreements.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                2. Complete Intellectual Property Transfer
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                Upon final invoice settlement for a completed milestone,
                RedPledge transfers 100% of the custom source code,
                documentation, schema diagrams, and deployment configurations
                created specifically for the client. Any standard open-source
                libraries utilized remain subject to their respective permissive
                licenses (e.g., MIT, Apache 2.0).
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                3. Engineering Rigor & Delivery Standards
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                All delivered code must pass automated quality gates including
                strict TypeScript checking, zero &ldquo;any&rdquo; types,
                automated accessibility scans (WCAG 2.1 AA), and Playwright
                end-to-end suites. We provide a 30-day post-launch warranty
                during which any defect failing the approved specification is
                remediated at zero additional cost.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                4. Client Responsibilities & Staging Access
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                The client agrees to provide timely access to third-party APIs,
                sandbox credentials, and staging environments necessary for
                project completion. Milestone reviews and feedback should be
                delivered within five business days to maintain continuous
                deployment velocity.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                5. Confidentiality & Non-Disclosure
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                Both parties agree to protect proprietary technical
                specifications, trade secrets, and internal data with strict
                confidentiality. Mutual non-disclosure provisions remain in
                force indefinitely following contract termination.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                6. Governing Law
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                These terms are governed by and construed in accordance with the
                laws of the United Kingdom and relevant commercial arbitration
                jurisdictions.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <Heading level={2} className="text-ink text-2xl font-bold">
                7. Legal Inquiries
              </Heading>
              <p className="font-body text-ink/85 text-base leading-relaxed">
                For questions regarding engagement contracts or bespoke Master
                Services Agreements (MSAs), please contact:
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
