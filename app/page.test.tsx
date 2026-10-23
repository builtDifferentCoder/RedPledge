import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import Home from "./page";

describe("Home Page Smoke Test", () => {
  it("renders the main landmark and heading", () => {
    const { container } = render(
      <main id="main-content">
        <Home />
      </main>
    );

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(container).toBeDefined();
  });

  it("passes basic accessibility checks with vitest-axe", async () => {
    const { container } = render(
      <main id="main-content">
        <Home />
      </main>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
