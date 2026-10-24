import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Label } from "@/components/ui/Label";
import { Textarea } from "@/components/ui/Textarea";

describe("Textarea Component", () => {
  it("renders with associated label and allows typing", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Label htmlFor="message-box">Project Scope</Label>
        <Textarea id="message-box" placeholder="Tell us about your project" />
      </div>
    );

    const textarea = screen.getByLabelText("Project Scope");
    expect(textarea).toBeInTheDocument();

    await user.type(textarea, "Autonomous penetration testing platform");
    expect(textarea).toHaveValue("Autonomous penetration testing platform");
  });

  it("sets aria-invalid and error styling when error is true", () => {
    render(
      <div>
        <Label htmlFor="error-area">Feedback</Label>
        <Textarea id="error-area" error />
      </div>
    );

    const textarea = screen.getByLabelText("Feedback");
    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(textarea).toHaveClass("border-red");
  });

  it("handles disabled state properly", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Label htmlFor="disabled-area">Disabled Notes</Label>
        <Textarea id="disabled-area" disabled defaultValue="Static" />
      </div>
    );

    const textarea = screen.getByLabelText("Disabled Notes");
    expect(textarea).toBeDisabled();

    await user.type(textarea, "Cannot edit");
    expect(textarea).toHaveValue("Static");
  });

  it("passes vitest-axe check with no accessibility violations", async () => {
    const { container } = render(
      <div>
        <Label htmlFor="accessible-textarea">Details</Label>
        <Textarea id="accessible-textarea" />
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
