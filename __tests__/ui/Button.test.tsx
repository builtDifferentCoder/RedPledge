import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/ui/Button";

describe("Button Component", () => {
  const variants: ButtonVariant[] = ["primary", "secondary", "ghost"];
  const sizes: ButtonSize[] = ["sm", "md", "lg"];

  variants.forEach((variant) => {
    it(`renders variant '${variant}' correctly`, () => {
      render(<Button variant={variant}>Action {variant}</Button>);
      const button = screen.getByRole("button", { name: `Action ${variant}` });
      expect(button).toBeInTheDocument();
    });
  });

  sizes.forEach((size) => {
    it(`renders size '${size}' correctly`, () => {
      render(<Button size={size}>Size {size}</Button>);
      const button = screen.getByRole("button", { name: `Size ${size}` });
      expect(button).toBeInTheDocument();
    });
  });

  it("handles keyboard interaction (Enter and Space triggering click)", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Submit</Button>);

    const button = screen.getByRole("button", { name: "Submit" });
    button.focus();
    expect(button).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(handleClick).toHaveBeenCalledTimes(1);

    await user.keyboard(" ");
    expect(handleClick).toHaveBeenCalledTimes(2);
  });

  it("handles disabled state correctly", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        Disabled Button
      </Button>
    );

    const button = screen.getByRole("button", { name: "Disabled Button" });
    expect(button).toBeDisabled();

    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("passes vitest-axe accessibility check without violations", async () => {
    const { container } = render(
      <div>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
