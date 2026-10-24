import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { FieldError, Label } from "@/components/ui/Label";

describe("Label and FieldError Components", () => {
  it("renders Label with required asterisk indicator", () => {
    render(<Label required>Work Email</Label>);
    expect(screen.getByText("Work Email")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("renders FieldError with role='alert'", () => {
    render(<FieldError>Please provide a valid company email</FieldError>);
    const error = screen.getByRole("alert");
    expect(error).toBeInTheDocument();
    expect(error).toHaveTextContent("Please provide a valid company email");
  });

  it("renders nothing when FieldError has no children", () => {
    const { container } = render(<FieldError>{null}</FieldError>);
    expect(container.firstChild).toBeNull();
  });

  it("passes vitest-axe check with no accessibility violations", async () => {
    const { container } = render(
      <div>
        <Label htmlFor="demo-id" required>
          Full Name
        </Label>
        <input id="demo-id" aria-describedby="demo-error" />
        <FieldError id="demo-error">Name is required</FieldError>
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
