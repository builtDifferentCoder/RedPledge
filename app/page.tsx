import type { Metadata } from "next";

import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ProofSection } from "@/components/home/ProofSection";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { ServicesGridSection } from "@/components/home/ServicesGridSection";
import { TechMarqueeSection } from "@/components/home/TechMarqueeSection";
import { generateOrganizationJsonLd, JsonLd } from "@/components/seo/JsonLd";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";
import { getHomepageSelectedWork } from "@/content/work";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} | ${siteConfig.tagline}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

export default function Home() {
  const selectedWork = getHomepageSelectedWork();
  const organizationJsonLd = generateOrganizationJsonLd();

  return (
    <>
      <JsonLd data={organizationJsonLd} />

      {/* 1. Hero */}
      <HeroSection content={homeContent.hero} />

      {/* 2. Tech Marquee */}
      <TechMarqueeSection items={homeContent.marquee} />

      {/* 3. Services Grid */}
      <ServicesGridSection services={homeContent.services} />

      {/* 4. Selected Work (Drafts excluded unless preview flag is set) */}
      <SelectedWorkSection work={selectedWork} />

      {/* 5. How We Work */}
      <HowWeWorkSection steps={homeContent.howWeWork} />

      {/* 6. Industries Chips */}
      <IndustriesSection industries={homeContent.industries} />

      {/* 7. Proof Section (Honesty rule enforced) */}
      <ProofSection proof={homeContent.proof} />

      {/* 8. FAQ Accordion */}
      <FaqSection faqs={homeContent.faqs} />

      {/* 9. Final CTA Block */}
      <FinalCtaSection cta={homeContent.finalCta} />
    </>
  );
}
