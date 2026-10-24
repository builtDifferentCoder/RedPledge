import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";

import { CalEmbed } from "@/components/contact/CalEmbed";
import { ContactForm } from "@/components/contact/ContactForm";

describe("Contact Form & Booking UI Components", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it("renders all required form controls and strictly omits budget fields", () => {
    render(<ContactForm />);

    expect(screen.getByLabelText(/your name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/company \/ organization/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/services of interest/i)).toBeInTheDocument();
    expect(screen.getByText(/estimated timeline/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/project requirements/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /send project inquiry/i })
    ).toBeInTheDocument();

    // Strict check: No budget inputs or labels anywhere in the form
    expect(screen.queryByLabelText(/budget/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/budget/i)).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/budget/i)).not.toBeInTheDocument();
  });

  it("passes automated axe accessibility checks on initial render", async () => {
    const { container } = render(<ContactForm />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("toggles service multi-selection buttons correctly", async () => {
    render(<ContactForm />);
    const aiButton = screen.getByRole("checkbox", {
      name: /ai & workflow automation/i,
    });
    expect(aiButton).toHaveAttribute("aria-checked", "false");

    await act(async () => {
      fireEvent.click(aiButton);
    });
    expect(aiButton).toHaveAttribute("aria-checked", "true");

    await act(async () => {
      fireEvent.click(aiButton);
    });
    expect(aiButton).toHaveAttribute("aria-checked", "false");
  });

  it("disables submit button during submission to prevent double submits", async () => {
    let resolveSubmit: (val: unknown) => void = () => {};
    const fetchPromise = new Promise((resolve) => {
      resolveSubmit = resolve;
    });

    global.fetch = vi.fn().mockReturnValue(fetchPromise);

    render(<ContactForm defaultValues={{ timeline: "1-3-months" }} />);

    fireEvent.change(screen.getByLabelText(/your name/i), {
      target: { value: "Alan Turing" },
    });
    fireEvent.change(screen.getByLabelText(/work email/i), {
      target: { value: "alan@turing.org" },
    });
    fireEvent.change(screen.getByLabelText(/company \/ organization/i), {
      target: { value: "Bletchley Park" },
    });

    // Select service
    await act(async () => {
      fireEvent.click(
        screen.getByRole("checkbox", { name: /custom software & apis/i })
      );
    });

    // Enter valid message
    fireEvent.change(screen.getByLabelText(/project requirements/i), {
      target: {
        value:
          "We need a custom cryptanalysis workflow engine with robust APIs.",
      },
    });

    const submitBtn = screen.getByRole("button", {
      name: /send project inquiry/i,
    });
    expect(submitBtn).not.toBeDisabled();

    // Trigger submit
    await act(async () => {
      fireEvent.click(submitBtn);
    });

    // Button should be disabled or in submitting state
    expect(submitBtn).toBeDisabled();

    // Cleanup fetch
    await act(async () => {
      resolveSubmit({
        ok: true,
        json: async () => ({ success: true, message: "Received" }),
      });
    });
  });

  it("lazy-loads Cal.com embed only after user interaction", () => {
    render(<CalEmbed calLink="redpledge/discovery-call" />);

    // Initially, iframe is not present
    expect(screen.queryByTestId("cal-iframe")).not.toBeInTheDocument();
    const loadButton = screen.getByTestId("load-cal-embed-button");
    expect(loadButton).toBeInTheDocument();

    // Click to activate
    fireEvent.click(loadButton);

    // Now iframe is loaded
    expect(screen.getByTestId("cal-iframe")).toBeInTheDocument();
    expect(
      screen.getByTitle("RedPledge Discovery Call Calendar")
    ).toBeInTheDocument();
  });
});
