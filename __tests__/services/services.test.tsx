import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import ServicesOverviewPage from "@/app/services/page";
import { ServiceDetailTemplate } from "@/components/services/ServiceDetailTemplate";
import {
  aiAutomationService,
  appDevelopmentService,
  customSoftwareService,
  getAllServices,
  getServiceBySlug,
  ServiceDetailSchema,
  supportMaintenanceService,
  webDevelopmentService,
} from "@/content/services";
import { getAllWorkSlugs } from "@/content/work";

describe("Services Content & Schema Validation", () => {
  const allServices = [
    aiAutomationService,
    webDevelopmentService,
    appDevelopmentService,
    customSoftwareService,
    supportMaintenanceService,
  ];

  it("validates that all 5 service files strictly adhere to ServiceDetailSchema", () => {
    expect(allServices).toHaveLength(5);
    for (const service of allServices) {
      const parsed = ServiceDetailSchema.safeParse(service);
      expect(parsed.success).toBe(true);
      if (parsed.success) {
        expect(parsed.data.slug).toBeTruthy();
        expect(parsed.data.title).toBeTruthy();
        expect(parsed.data.oneLinePitch).toBeTruthy();
        expect(parsed.data.problem.painPoints.length).toBeGreaterThan(0);
        expect(parsed.data.whatWeBuild.length).toBeGreaterThan(0);
        expect(parsed.data.processSteps.length).toBeGreaterThan(0);
        expect(parsed.data.stack.length).toBeGreaterThan(0);
        expect(parsed.data.faqs.length).toBeGreaterThan(0);
        expect(Array.isArray(parsed.data.relatedWorkSlugs)).toBe(true);
      }
    }
  });

  it("ensures all service slugs are strictly unique", () => {
    const slugs = getAllServices().map((s) => s.slug);
    expect(slugs).toHaveLength(5);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(5);
    expect(uniqueSlugs).toEqual(
      new Set([
        "ai-automation",
        "web-development",
        "app-development",
        "custom-software",
        "support-maintenance",
      ])
    );
  });

  it("fails schema validation if required fields are missing", () => {
    const invalidService = {
      slug: "invalid-service",
      title: "Missing Fields Service",
      // missing oneLinePitch, problem, whatWeBuild, etc.
    };
    const parsed = ServiceDetailSchema.safeParse(invalidService);
    expect(parsed.success).toBe(false);
  });

  it("fails schema validation if slug format is invalid", () => {
    const invalidService = {
      ...aiAutomationService,
      slug: "Invalid_Slug_With_Uppercase",
    };
    const parsed = ServiceDetailSchema.safeParse(invalidService);
    expect(parsed.success).toBe(false);
  });

  it("retrieves service by slug correctly via getServiceBySlug", () => {
    const found = getServiceBySlug("ai-automation");
    expect(found).toBeDefined();
    expect(found?.slug).toBe("ai-automation");
    expect(found?.title).toBe("AI & Workflow Automation");

    const notFoundService = getServiceBySlug("nonexistent-service");
    expect(notFoundService).toBeUndefined();
  });

  // Prompt 7 requirement: Turn on the TODO test from Prompt 6 for related work slugs.
  it("validates that every related work slug exists in the /work collection", () => {
    const allWorkSlugs = getAllWorkSlugs({ includeDrafts: true });
    for (const service of allServices) {
      for (const slug of service.relatedWorkSlugs) {
        expect(allWorkSlugs).toContain(slug);
      }
    }
  });

  it("verifies related work slugs are non-empty string arrays in current service definitions", () => {
    for (const service of allServices) {
      expect(Array.isArray(service.relatedWorkSlugs)).toBe(true);
      for (const slug of service.relatedWorkSlugs) {
        expect(typeof slug).toBe("string");
        expect(slug.length).toBeGreaterThan(0);
      }
    }
  });
});

describe("Services Components & Accessibility Unit Tests", () => {
  it("renders ServiceDetailTemplate with exactly one h1 and passes vitest-axe check", async () => {
    const { container } = render(
      <main id="main-content">
        <ServiceDetailTemplate service={aiAutomationService} />
      </main>
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(aiAutomationService.title);

    // Verify sections
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: aiAutomationService.problem.headline,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "What We Build & Deliver",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Our Division Execution Process",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Technologies & Frameworks We Deploy",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: `Questions About ${aiAutomationService.title}`,
      })
    ).toBeInTheDocument();

    // Verify Breadcrumb
    const breadcrumb = screen.getByRole("navigation", { name: "Breadcrumb" });
    expect(breadcrumb).toBeInTheDocument();

    // Verify Axe check
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("renders ServicesOverviewPage with one h1, 5 division cards, and passes axe check", async () => {
    const { container } = render(
      <main id="main-content">
        <ServicesOverviewPage />
      </main>
    );

    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent("Our Engineering Services & Divisions");

    // All 5 services rendered
    for (const service of getAllServices()) {
      expect(
        screen.getByRole("heading", { name: service.title })
      ).toBeInTheDocument();
    }

    // Verify Axe check
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
