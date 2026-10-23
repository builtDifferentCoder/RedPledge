import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardVariant,
} from "@/components/ui/Card";

describe("Card Component", () => {
  const variants: CardVariant[] = [
    "white",
    "paper",
    "blush",
    "sun",
    "mint",
    "maroon",
  ];

  variants.forEach((variant) => {
    it(`renders card variant '${variant}'`, () => {
      render(
        <Card variant={variant} data-testid={`card-${variant}`}>
          <CardHeader>
            <CardTitle>Card Title {variant}</CardTitle>
            <CardDescription>Description for {variant}</CardDescription>
          </CardHeader>
          <CardContent>Content body</CardContent>
          <CardFooter>Footer info</CardFooter>
        </Card>
      );

      const card = screen.getByTestId(`card-${variant}`);
      expect(card).toBeInTheDocument();
      expect(screen.getByText(`Card Title ${variant}`)).toBeInTheDocument();
      expect(
        screen.getByText(`Description for ${variant}`)
      ).toBeInTheDocument();
      expect(screen.getByText("Content body")).toBeInTheDocument();
      expect(screen.getByText("Footer info")).toBeInTheDocument();
    });
  });

  it("passes vitest-axe accessibility audit without violations", async () => {
    const { container } = render(
      <Card variant="paper">
        <CardHeader>
          <CardTitle>Accessible Card</CardTitle>
          <CardDescription>Safe description</CardDescription>
        </CardHeader>
        <CardContent>Details inside card.</CardContent>
      </Card>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
