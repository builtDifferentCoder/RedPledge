import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Badge, type BadgeVariant } from "@/components/ui/Badge";

describe("Badge Component", () => {
  const variants: BadgeVariant[] = [
    "sun",
    "mint",
    "blush",
    "pink",
    "red",
    "maroon",
    "ink",
    "paper",
  ];

  variants.forEach((variant) => {
    it(`renders badge variant '${variant}'`, () => {
      render(<Badge variant={variant}>Badge {variant}</Badge>);
      expect(screen.getByText(`Badge ${variant}`)).toBeInTheDocument();
    });
  });

  it("renders pill format correctly", () => {
    render(<Badge pill>Pill Badge</Badge>);
    const badge = screen.getByText("Pill Badge");
    expect(badge).toHaveClass("rounded-full");
  });

  it("passes vitest-axe accessibility checks", async () => {
    const { container } = render(
      <div>
        <Badge variant="mint">Active</Badge>
        <Badge variant="sun" pill>
          Warning
        </Badge>
      </div>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
