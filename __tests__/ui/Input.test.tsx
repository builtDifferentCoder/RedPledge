import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";

describe("Input Component", () => {
  it("renders with associated label and handles typing", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Label htmlFor="email-input">Email Address</Label>
        <Input id="email-input" placeholder="you@domain.com" />
      </div>
    );

    const input = screen.getByLabelText("Email Address");
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("placeholder", "you@domain.com");

    await user.type(input, "test@redpledge.tech");
    expect(input).toHaveValue("test@redpledge.tech");
  });

  it("sets aria-invalid and error styling when error is true", () => {
    render(
      <div>
        <Label htmlFor="error-input">Username</Label>
        <Input id="error-input" error />
      </div>
    );

    const input = screen.getByLabelText("Username");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveClass("border-red");
  });

  it("handles disabled state properly", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Label htmlFor="disabled-input">Disabled Field</Label>
        <Input id="disabled-input" disabled defaultValue="Initial" />
      </div>
    );

    const input = screen.getByLabelText("Disabled Field");
    expect(input).toBeDisabled();

    await user.type(input, "Blocked");
    expect(input).toHaveValue("Initial");
  });

  it("passes vitest-axe check with no accessibility violations", async () => {
    const { container } = render(
      <div>
        <Label htmlFor="accessible-field">Full Name</Label>
        <Input id="accessible-field" name="fullName" />
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
