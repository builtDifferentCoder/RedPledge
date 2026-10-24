import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import ErrorBoundary from "@/app/error";
import NotFound from "@/app/not-found";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SkipLink } from "@/components/SkipLink";
import { siteConfig } from "@/content/site";

describe("Application Shell Components", () => {
  describe("SkipLink", () => {
    it("renders skip link with correct target and accessible text", () => {
      render(<SkipLink />);
      const link = screen.getByRole("link", { name: /skip to main content/i });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "#main-content");
    });

    it("passes vitest-axe check", async () => {
      const { container } = render(<SkipLink />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe("Navbar", () => {
    it("renders site logo and all main navigation links from siteConfig", () => {
      render(<Navbar />);

      expect(
        screen.getByRole("link", { name: `${siteConfig.name} - Home` })
      ).toBeInTheDocument();

      for (const item of siteConfig.nav) {
        expect(
          screen.getByRole("link", { name: new RegExp(item.label, "i") })
        ).toBeInTheDocument();
      }

      expect(
        screen.getByRole("link", { name: siteConfig.cta.primary.label })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: siteConfig.cta.secondary.label })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("button", { name: /open menu/i })
      ).toBeInTheDocument();
    });

    it("passes vitest-axe check", async () => {
      const { container } = render(<Navbar />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe("Footer", () => {
    it("renders brand description, email link, socials, and legal groups", () => {
      render(<Footer />);

      expect(screen.getByText(siteConfig.contactEmail)).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: siteConfig.contactEmail })
      ).toHaveAttribute("href", `mailto:${siteConfig.contactEmail}`);

      for (const link of siteConfig.footer.divisions.links) {
        expect(
          screen.getAllByRole("link", { name: link.label }).length
        ).toBeGreaterThanOrEqual(1);
      }

      for (const social of siteConfig.socials) {
        expect(
          screen.getByRole("link", { name: social.label })
        ).toBeInTheDocument();
      }
    });

    it("passes vitest-axe check", async () => {
      const { container } = render(<Footer />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe("NotFound Page", () => {
    it("renders 404 heading and return home button", () => {
      render(<NotFound />);
      expect(
        screen.getByRole("heading", { name: /page not found/i })
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: /back to homepage/i })
      ).toBeInTheDocument();
    });

    it("passes vitest-axe check", async () => {
      const { container } = render(<NotFound />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });

  describe("ErrorBoundary Page", () => {
    it("renders error state and triggers reset when retry is clicked", () => {
      const resetMock = vi.fn();
      const consoleErrorSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});

      render(
        <ErrorBoundary
          error={new Error("Simulated failure")}
          reset={resetMock}
        />
      );

      expect(
        screen.getByRole("heading", { name: /something went wrong/i })
      ).toBeInTheDocument();

      const retryBtn = screen.getByRole("button", { name: /try again/i });
      fireEvent.click(retryBtn);
      expect(resetMock).toHaveBeenCalledTimes(1);

      consoleErrorSpy.mockRestore();
    });

    it("passes vitest-axe check", async () => {
      const resetMock = vi.fn();
      const consoleErrorSpy = vi
        .spyOn(console, "error")
        .mockImplementation(() => {});

      const { container } = render(
        <ErrorBoundary
          error={new Error("Simulated failure")}
          reset={resetMock}
        />
      );

      const results = await axe(container);
      expect(results).toHaveNoViolations();

      consoleErrorSpy.mockRestore();
    });
  });
});
