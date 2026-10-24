import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Container } from "@/components/ui/Container";
import { Heading, type HeadingLevel } from "@/components/ui/Heading";
import { Section, type SectionVariant } from "@/components/ui/Section";

describe("Container, Section, and Heading Components", () => {
  it("renders Container across sizes", () => {
    const { rerender } = render(
      <Container size="sm" data-testid="c">
        Small
      </Container>
    );
    expect(screen.getByTestId("c")).toHaveClass("max-w-3xl");

    rerender(
      <Container size="lg" data-testid="c">
        Large
      </Container>
    );
    expect(screen.getByTestId("c")).toHaveClass("max-w-7xl");
  });

  const sectionVariants: SectionVariant[] = [
    "paper",
    "white",
    "maroon",
    "red",
    "blush",
    "sun",
    "mint",
  ];

  sectionVariants.forEach((variant) => {
    it(`renders Section with variant '${variant}'`, () => {
      render(
        <Section variant={variant} data-testid={`section-${variant}`}>
          Section {variant}
        </Section>
      );
      expect(screen.getByTestId(`section-${variant}`)).toBeInTheDocument();
    });
  });

  it("renders 45-degree diagonal divider cuts on Section", () => {
    render(
      <Section diagonal="both" data-testid="diagonal-section">
        Angled content
      </Section>
    );

    expect(screen.getByTestId("diagonal-top")).toBeInTheDocument();
    expect(screen.getByTestId("diagonal-bottom")).toBeInTheDocument();
  });

  const headingLevels: HeadingLevel[] = ["h1", "h2", "h3", "h4", "h5", "h6"];
  headingLevels.forEach((level) => {
    it(`renders Heading with semantic <${level}> tag`, () => {
      render(<Heading as={level}>Heading {level}</Heading>);
      const heading = screen.getByRole("heading", {
        level: parseInt(level.slice(1)),
      });
      expect(heading).toBeInTheDocument();
      expect(heading.tagName.toLowerCase()).toBe(level);
    });
  });

  it("passes vitest-axe accessibility check without violations", async () => {
    const { container } = render(
      <Section variant="paper" diagonal="none">
        <Container size="lg">
          <Heading as="h1">Accessible Headline</Heading>
          <p>Section body copy.</p>
        </Container>
      </Section>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
