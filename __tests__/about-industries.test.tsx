import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import AboutPage from "@/app/about/page";
import IndustriesPage from "@/app/industries/page";
import PrivacyPage from "@/app/privacy/page";
import TermsPage from "@/app/terms/page";
import { getAllWorkEntries } from "@/content/work";

describe("About Page Unit & Accessibility Tests", () => {
  it("renders AboutPage with single h1, mission pillars, process, team, and passes axe check", async () => {
    const { container } = render(
      <main id="main-content">
        <AboutPage />
      </main>
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(
      "Engineering Rigor Without the Corporate Overhead"
    );

    expect(screen.getByText("Senior Engineering Only")).toBeInTheDocument();
    expect(
      screen.getByText("Complete Code & IP Ownership")
    ).toBeInTheDocument();

    expect(screen.getByText("How We Deliver Projects")).toBeInTheDocument();
    expect(
      screen.getByText("Requirements & Architecture Audit")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Senior Engineering Disciplines")
    ).toBeInTheDocument();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

describe("Industries Page Unit & Accessibility Tests", () => {
  it("renders only industries with published work, hiding industries with 0 published work, and passes axe check", async () => {
    const publishedWork = getAllWorkEntries({ includeDrafts: false });
    const publishedIndustries = new Set(
      publishedWork.map((w) => w.industry).filter(Boolean)
    );

    const { container } = render(
      <main id="main-content">
        <IndustriesPage />
      </main>
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent("Industries & Domains We Engineer For");

    // "Health & Life Sciences" is the industry of nexus-health-portal (published)
    if (publishedIndustries.has("Health & Life Sciences")) {
      expect(
        screen.getByRole("heading", {
          level: 2,
          name: /Active Industry Specializations/i,
        })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("heading", {
          level: 3,
          name: "Health & Life Sciences",
        })
      ).toBeInTheDocument();
    }

    // "Developer Infrastructure" or other industries without published work must NOT be rendered as active cards
    expect(screen.queryByText("Developer Infrastructure")).toBeNull();

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

describe("Privacy and Terms Pages Unit & Accessibility Tests", () => {
  it("renders PrivacyPage with single h1 and passes axe check", async () => {
    const { container } = render(
      <main id="main-content">
        <PrivacyPage />
      </main>
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent("Privacy Policy");

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("renders TermsPage with single h1 and passes axe check", async () => {
    const { container } = render(
      <main id="main-content">
        <TermsPage />
      </main>
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent("Terms of Service");

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
