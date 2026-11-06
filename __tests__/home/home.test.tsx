import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import Home from "@/app/page";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HowWeWorkSection } from "@/components/home/HowWeWorkSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { OfferSection } from "@/components/home/OfferSection";
import { ProofSection } from "@/components/home/ProofSection";
import { RotatingWord } from "@/components/home/RotatingWord";
import { SelectedWorkSection } from "@/components/home/SelectedWorkSection";
import { ServicesGridSection } from "@/components/home/ServicesGridSection";
import { TechMarqueeSection } from "@/components/home/TechMarqueeSection";
import { homeContent } from "@/content/home";

describe("Homepage Sections Unit Tests", () => {
  describe("RotatingWord Component", () => {
    it("renders the initial word in default mode", () => {
      render(
        <RotatingWord words={["automation", "websites", "apps", "software"]} />
      );
      const el = screen.getByTestId("rotating-word");
      expect(el).toHaveTextContent("automation");
    });

    it("rotating word shows a static value under reduced motion", () => {
      // Mock prefers-reduced-motion: reduce
      const originalMatchMedia = window.matchMedia;
      window.matchMedia = vi.fn().mockImplementation((query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      render(
        <RotatingWord words={["automation", "websites", "apps", "software"]} />
      );
      const el = screen.getByTestId("rotating-word");
      expect(el).toHaveTextContent("automation");

      window.matchMedia = originalMatchMedia;
    });
  });

  describe("HeroSection", () => {
    it("renders headline, description, CTAs, and stickers from content", () => {
      render(<HeroSection content={homeContent.hero} />);

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        homeContent.hero.headlinePrefix
      );
      expect(
        screen.getByText(homeContent.hero.description)
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: homeContent.hero.primaryCta.label })
      ).toHaveAttribute("href", homeContent.hero.primaryCta.href);
      expect(
        screen.getByRole("link", { name: homeContent.hero.secondaryCta.label })
      ).toHaveAttribute("href", homeContent.hero.secondaryCta.href);

      for (const sticker of homeContent.hero.stickers) {
        expect(screen.getByText(sticker.text)).toBeInTheDocument();
      }

      for (const flow of homeContent.hero.exampleWorkflows) {
        expect(screen.getByText(flow.title)).toBeInTheDocument();
      }
    });
  });

  describe("OfferSection", () => {
    it("renders sprint offer deliverables, {{PRICE}} placeholder, and how it works steps", () => {
      render(<OfferSection offer={homeContent.sprintOffer} />);

      expect(
        screen.getByRole("heading", { name: homeContent.sprintOffer.title })
      ).toBeInTheDocument();
      expect(screen.getByText("{{PRICE}}")).toBeInTheDocument();
      for (const item of homeContent.sprintOffer.deliverables) {
        expect(screen.getByText(item.title)).toBeInTheDocument();
      }
      for (const step of homeContent.sprintOffer.howItWorks) {
        expect(screen.getByText(step.title)).toBeInTheDocument();
      }
    });
  });

  describe("TechMarqueeSection", () => {
    it("renders technology items", () => {
      render(<TechMarqueeSection items={homeContent.marquee} />);
      for (const item of homeContent.marquee.slice(0, 4)) {
        expect(screen.getAllByText(item.name).length).toBeGreaterThanOrEqual(1);
      }
    });
  });

  describe("ServicesGridSection", () => {
    it("renders 5 color-blocked service cards linking to /services/[slug]", () => {
      render(<ServicesGridSection services={homeContent.services} />);
      expect(homeContent.services).toHaveLength(5);

      for (const service of homeContent.services) {
        expect(
          screen.getByRole("heading", { name: service.title })
        ).toBeInTheDocument();
        const escapedTitle = service.title.replace(
          /[.*+?^${}()|[\]\\]/g,
          "\\$&"
        );
        const link = screen.getByRole("link", {
          name: new RegExp(`Explore Division.*${escapedTitle}`, "i"),
        });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute("href", `/services/${service.slug}`);
      }
    });
  });

  describe("SelectedWorkSection", () => {
    it("renders 3 work cards with client and metric", () => {
      render(<SelectedWorkSection work={homeContent.selectedWork} />);
      expect(homeContent.selectedWork).toHaveLength(3);

      for (const work of homeContent.selectedWork) {
        expect(
          screen.getByRole("heading", { name: work.title })
        ).toBeInTheDocument();
        expect(screen.getByText(work.metric)).toBeInTheDocument();
      }
    });
  });

  describe("HowWeWorkSection", () => {
    it("renders all four steps with deliverables", () => {
      render(<HowWeWorkSection steps={homeContent.howWeWork} />);

      for (const step of homeContent.howWeWork) {
        expect(
          screen.getByRole("heading", { name: step.title })
        ).toBeInTheDocument();
        expect(screen.getByText(step.subtitle)).toBeInTheDocument();
      }
    });
  });

  describe("IndustriesSection", () => {
    it("renders industry chips", () => {
      render(<IndustriesSection industries={homeContent.industries} />);

      for (const ind of homeContent.industries) {
        expect(screen.getByText(ind.label)).toBeInTheDocument();
      }
    });
  });

  describe("ProofSection Honesty Rule", () => {
    it("renders proof section when real metrics and testimonials exist", () => {
      render(<ProofSection proof={homeContent.proof} />);
      expect(screen.getByTestId("proof-section")).toBeInTheDocument();
      expect(screen.getByText(homeContent.proof.title)).toBeInTheDocument();
    });

    it("proof section absent with empty data", () => {
      const emptyProof = {
        eyebrow: "Empty",
        title: "No Data",
        description: "Empty",
        testimonials: [],
        metrics: [],
      };

      const { container } = render(<ProofSection proof={emptyProof} />);
      expect(screen.queryByTestId("proof-section")).toBeNull();
      expect(container.firstChild).toBeNull();
    });
  });

  describe("FaqSection", () => {
    it("renders FAQ questions in accordion", () => {
      render(<FaqSection faqs={homeContent.faqs} />);

      for (const faq of homeContent.faqs) {
        expect(screen.getByText(faq.question)).toBeInTheDocument();
      }
    });
  });

  describe("FinalCtaSection", () => {
    it("renders final CTA headline and action buttons", () => {
      render(<FinalCtaSection cta={homeContent.finalCta} />);

      expect(
        screen.getByRole("heading", { name: homeContent.finalCta.title })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", {
          name: homeContent.finalCta.primaryCta.label,
        })
      ).toBeInTheDocument();
    });
  });

  describe("Full Home Page Smoke & Accessibility", () => {
    it("renders within main landmark and passes vitest-axe check", async () => {
      const { container } = render(
        <main id="main-content">
          <Home />
        </main>
      );

      expect(screen.getByRole("main")).toBeInTheDocument();
      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();

      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
});
