import { describe, expect, it } from "vitest";

/**
 * Calculates WCAG 2.1 relative luminance for an sRGB hex code.
 * https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
 */
export function getRelativeLuminance(hex: string): number {
  const sanitized = hex.replace("#", "");
  const rgb = sanitized.match(/.{2}/g)?.map((c) => parseInt(c, 16) / 255) ?? [
    0, 0, 0,
  ];

  const [r, g, b] = rgb.map((c) =>
    c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calculates WCAG 2.1 contrast ratio between two colors.
 * https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio
 */
export function getContrastRatio(hex1: string, hex2: string): number {
  const l1 = getRelativeLuminance(hex1);
  const l2 = getRelativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe("WCAG 2.1 Contrast Audits", () => {
  // Brand Palette defined in CLAUDE.md
  const colors = {
    ink: "#1a0505",
    paper: "#fff8f3",
    maroon: "#630000",
    red: "#fb0f0c",
    coral: "#fc4344",
    pink: "#fd6c71",
    blush: "#fad5db",
    sun: "#ffd84d",
    mint: "#9be8c8",
    white: "#ffffff",
  } as const;

  interface ContrastPair {
    name: string;
    text: string;
    background: string;
    minRatio: number;
    description: string;
  }

  const plannedPairs: ContrastPair[] = [
    {
      name: "ink on red",
      text: colors.ink,
      background: colors.red,
      minRatio: 4.5,
      description: "Primary CTA buttons and banner badges (normal text)",
    },
    {
      name: "ink on pink",
      text: colors.ink,
      background: colors.pink,
      minRatio: 4.5,
      description: "Sticker badges and highlighted tags",
    },
    {
      name: "white on maroon",
      text: colors.white,
      background: colors.maroon,
      minRatio: 4.5,
      description: "Dark cards, footer blocks, and inverted UI",
    },
    {
      name: "ink on sun",
      text: colors.ink,
      background: colors.sun,
      minRatio: 4.5,
      description: "Attention badges, alerts, and callout sections",
    },
    {
      name: "ink on mint",
      text: colors.ink,
      background: colors.mint,
      minRatio: 4.5,
      description: "Operational status pills and success indicators",
    },
    {
      name: "ink on paper",
      text: colors.ink,
      background: colors.paper,
      minRatio: 4.5,
      description: "Primary site body text on background",
    },
    {
      name: "ink on blush",
      text: colors.ink,
      background: colors.blush,
      minRatio: 4.5,
      description: "Soft cards and division highlights",
    },
    {
      name: "ink on coral",
      text: colors.ink,
      background: colors.coral,
      minRatio: 4.5,
      description: "Hover state accents and borders",
    },
    {
      name: "white on red (large text only)",
      text: colors.white,
      background: colors.red,
      minRatio: 3.0,
      description: "Large headline text on red (>= 18pt or bold >= 14pt)",
    },
  ];

  plannedPairs.forEach(({ name, text, background, minRatio, description }) => {
    it(`guarantees ${name} meets WCAG threshold of ${minRatio}:1 (${description})`, () => {
      const ratio = getContrastRatio(text, background);
      expect(
        ratio,
        `${name} contrast ratio ${ratio.toFixed(2)}:1 is below the required ${minRatio}:1`
      ).toBeGreaterThanOrEqual(minRatio);
    });
  });

  it("verifies that white on red does not meet standard text requirement (4.5:1), enforcing ink text rule", () => {
    const whiteOnRedRatio = getContrastRatio(colors.white, colors.red);
    // White text on red is ~4.06:1, below 4.5:1 for standard text.
    // This test formally validates the CLAUDE.md convention:
    // 'White text on red is only about 4:1, so use ink text on red unless the text is large.'
    expect(whiteOnRedRatio).toBeLessThan(4.5);
    expect(whiteOnRedRatio).toBeGreaterThanOrEqual(3.0); // Passes large text
  });
});
