import type { Metadata } from "next";

import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { OfferSection } from "@/components/home/OfferSection";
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

      {/* 1. New Hero & Single Offer */}
      <HeroSection content={homeContent.hero} />

      {/* 2. Offer Section: What You Get + 3-Step How Sprint Works */}
      <OfferSection offer={homeContent.sprintOffer} />

      {/* 3. Tech Marquee */}
      <TechMarqueeSection items={homeContent.marquee} />

      {/* 4. Services: AI Automation featured + others in smaller section */}
      <ServicesGridSection services={homeContent.services} />

      {/* 5. Selected Work (Drafts and unverified items excluded) */}
      <SelectedWorkSection work={selectedWork} />

      {/* 6. How We Work */}
      <HowWeWorkSection steps={homeContent.howWeWork} />

      {/* 7. Industries Chips */}
      <IndustriesSection industries={homeContent.industries} />

      {/* 8. Proof Section (Factual trust signals when unverified claims are hidden) */}
      <ProofSection proof={homeContent.proof} />

      {/* 9. FAQ Accordion */}
      <FaqSection faqs={homeContent.faqs} />

      {/* 10. Final CTA Block */}
      <FinalCtaSection cta={homeContent.finalCta} />
    </>
  );
}
