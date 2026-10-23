import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Logo } from "./Logo";

describe("Logo Component", () => {
  it("renders the 'full' variant with the right accessible name", async () => {
    const accessibleName = "RedPledge primary agency logo";
    const { container } = render(
      <Logo variant="full" accessibleName={accessibleName} />
    );

    const svg = screen.getByRole("img", { name: accessibleName });
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-label", accessibleName);
    expect(svg.querySelector("title")).toHaveTextContent(accessibleName);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("renders the 'mark' variant (simplified 6-polygon mark) with the right accessible name", async () => {
    const accessibleName = "RedPledge gem mark";
    const { container } = render(
      <Logo variant="mark" size={24} accessibleName={accessibleName} />
    );

    const svg = screen.getByRole("img", { name: accessibleName });
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("width", "24px");
    expect(svg).toHaveAttribute("height", "24px");
    expect(svg.querySelector("title")).toHaveTextContent(accessibleName);

    const polygons = svg.querySelectorAll("polygon");
    expect(polygons.length).toBe(6);

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("renders the 'mono' variant using currentColor with the right accessible name", async () => {
    const accessibleName = "RedPledge monochrome mark";
    const { container } = render(
      <div style={{ color: "#1a0505" }}>
        <Logo variant="mono" size={32} accessibleName={accessibleName} />
      </div>
    );

    const svg = screen.getByRole("img", { name: accessibleName });
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("width", "32px");
    expect(svg).toHaveAttribute("height", "32px");
    expect(svg.querySelector("title")).toHaveTextContent(accessibleName);

    const polygons = svg.querySelectorAll("polygon");
    expect(polygons.length).toBe(6);
    polygons.forEach((poly) => {
      expect(poly).toHaveAttribute("fill", "currentColor");
    });

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
