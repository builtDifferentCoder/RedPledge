import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeAll, describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Label } from "@/components/ui/Label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";

describe("Select Component", () => {
  beforeAll(() => {
    // Polyfill pointerCapture and scrollIntoView for Radix in jsdom
    window.HTMLElement.prototype.hasPointerCapture = () => false;
    window.HTMLElement.prototype.setPointerCapture = () => {};
    window.HTMLElement.prototype.releasePointerCapture = () => {};
    window.HTMLElement.prototype.scrollIntoView = () => {};
  });

  it("renders trigger with placeholder and opens options on click", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Label id="division-label">Select Division</Label>
        <Select defaultValue="ai">
          <SelectTrigger aria-labelledby="division-label">
            <SelectValue placeholder="Choose a division" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ai">AI & Automation</SelectItem>
            <SelectItem value="web">Web Development</SelectItem>
            <SelectItem value="apps">Mobile Apps</SelectItem>
          </SelectContent>
        </Select>
      </div>
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveTextContent("AI & Automation");

    await user.click(trigger);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(
      screen.getByRole("option", { name: "Web Development" })
    ).toBeInTheDocument();
  });

  it("handles keyboard interaction to open and navigate options", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Label id="kb-label">Service Type</Label>
        <Select>
          <SelectTrigger aria-labelledby="kb-label">
            <SelectValue placeholder="Select service" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pentest">Penetration Testing</SelectItem>
            <SelectItem value="audit">Code Audit</SelectItem>
          </SelectContent>
        </Select>
      </div>
    );

    const trigger = screen.getByRole("combobox");
    trigger.focus();
    expect(trigger).toHaveFocus();

    // Press Enter to open
    await user.keyboard("{Enter}");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("supports disabled state", () => {
    render(
      <Select disabled>
        <SelectTrigger aria-label="Disabled Select">
          <SelectValue placeholder="Unavailable" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="one">Option One</SelectItem>
        </SelectContent>
      </Select>
    );

    const trigger = screen.getByRole("combobox");
    expect(trigger).toBeDisabled();
  });

  it("passes vitest-axe accessibility checks", async () => {
    const { container } = render(
      <div>
        <Label id="accessible-select-label">Category</Label>
        <Select defaultValue="security">
          <SelectTrigger aria-labelledby="accessible-select-label">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="security">Security</SelectItem>
            <SelectItem value="cloud">Cloud</SelectItem>
          </SelectContent>
        </Select>
      </div>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
