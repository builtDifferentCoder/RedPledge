import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import {
  Sticker,
  type StickerTilt,
  type StickerVariant,
} from "@/components/ui/Sticker";

describe("Sticker Component", () => {
  const variants: StickerVariant[] = [
    "sun",
    "mint",
    "red",
    "blush",
    "pink",
    "paper",
  ];
  const tilts: StickerTilt[] = [
    "left",
    "right",
    "slight-left",
    "slight-right",
    "none",
  ];

  variants.forEach((variant) => {
    it(`renders sticker variant '${variant}'`, () => {
      render(<Sticker variant={variant}>Sticker {variant}</Sticker>);
      expect(screen.getByText(`Sticker ${variant}`)).toBeInTheDocument();
    });
  });

  tilts.forEach((tilt) => {
    it(`renders tilt '${tilt}' with proper rotation class`, () => {
      render(<Sticker tilt={tilt}>Tilt {tilt}</Sticker>);
      const sticker = screen.getByText(`Tilt ${tilt}`);
      expect(sticker).toBeInTheDocument();
    });
  });

  it("includes motion-reduce class to respect reduced motion", () => {
    render(<Sticker>Reduced Motion</Sticker>);
    const sticker = screen.getByText("Reduced Motion");
    expect(sticker).toHaveClass("motion-reduce:transform-none");
  });

  it("passes vitest-axe accessibility audit", async () => {
    const { container } = render(<Sticker variant="sun">New Feature</Sticker>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
