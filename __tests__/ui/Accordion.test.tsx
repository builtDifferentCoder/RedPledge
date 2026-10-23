import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";

describe("Accordion Component", () => {
  it("tests open, close, and toggling behavior", async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single" collapsible defaultValue="item-1">
        <AccordionItem value="item-1">
          <AccordionTrigger>What is RedPledge?</AccordionTrigger>
          <AccordionContent>
            A full-service technical engineering agency.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Which regions do you serve?</AccordionTrigger>
          <AccordionContent>
            Primarily US, UK, and international enterprises.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const trigger1 = screen.getByRole("button", { name: "What is RedPledge?" });
    const trigger2 = screen.getByRole("button", {
      name: "Which regions do you serve?",
    });

    // Item 1 should be open initially
    expect(
      screen.getByText("A full-service technical engineering agency.")
    ).toBeInTheDocument();
    expect(trigger1).toHaveAttribute("aria-expanded", "true");
    expect(trigger2).toHaveAttribute("aria-expanded", "false");

    // Close item 1 by clicking
    await user.click(trigger1);
    expect(trigger1).toHaveAttribute("aria-expanded", "false");

    // Open item 2 by clicking
    await user.click(trigger2);
    expect(trigger2).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText("Primarily US, UK, and international enterprises.")
    ).toBeInTheDocument();
  });

  it("tests arrow-key navigation behavior across accordion triggers", async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="q1">
          <AccordionTrigger>Question 1</AccordionTrigger>
          <AccordionContent>Answer 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="q2">
          <AccordionTrigger>Question 2</AccordionTrigger>
          <AccordionContent>Answer 2</AccordionContent>
        </AccordionItem>
        <AccordionItem value="q3">
          <AccordionTrigger>Question 3</AccordionTrigger>
          <AccordionContent>Answer 3</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const trigger1 = screen.getByRole("button", { name: "Question 1" });
    const trigger2 = screen.getByRole("button", { name: "Question 2" });
    const trigger3 = screen.getByRole("button", { name: "Question 3" });

    trigger1.focus();
    expect(trigger1).toHaveFocus();

    // Arrow down moves to Question 2
    await user.keyboard("{ArrowDown}");
    expect(trigger2).toHaveFocus();

    // Arrow down moves to Question 3
    await user.keyboard("{ArrowDown}");
    expect(trigger3).toHaveFocus();

    // Arrow up moves back to Question 2
    await user.keyboard("{ArrowUp}");
    expect(trigger2).toHaveFocus();
  });

  it("supports disabled accordion items", () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="disabled-item" disabled>
          <AccordionTrigger>Locked Section</AccordionTrigger>
          <AccordionContent>Cannot be opened</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const trigger = screen.getByRole("button", { name: "Locked Section" });
    expect(trigger).toBeDisabled();
  });

  it("passes vitest-axe accessibility audit without violations", async () => {
    const { container } = render(
      <Accordion type="single" collapsible defaultValue="a1">
        <AccordionItem value="a1">
          <AccordionTrigger>Section One</AccordionTrigger>
          <AccordionContent>Content for section one.</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
