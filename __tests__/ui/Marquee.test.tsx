import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";

import { Marquee } from "@/components/ui/Marquee";

describe("Marquee Component", () => {
  it("renders content and scrolling ticker", () => {
    render(
      <Marquee>
        AI AUTOMATION • CLOUD INFRASTRUCTURE • PENETRATION TESTING
      </Marquee>
    );
    expect(
      screen.getAllByText(
        "AI AUTOMATION • CLOUD INFRASTRUCTURE • PENETRATION TESTING"
      ).length
    ).toBeGreaterThan(0);
  });

  it("tests that track includes hover and focus pause classes and reduced-motion stops", () => {
    render(
      <Marquee pauseOnHover pauseOnFocus>
        <span>Breaking Announcement</span>
      </Marquee>
    );

    const track = screen.getByTestId("marquee-track");
    expect(track).toBeInTheDocument();

    // Verify hover pause utility
    expect(track.className).toContain("hover:[animation-play-state:paused]");
    // Verify focus pause utility
    expect(track.className).toContain(
      "focus-within:[animation-play-state:paused]"
    );
    // Verify prefers-reduced-motion halts the animation
    expect(track.className).toContain("motion-reduce:[animation:none]");
    expect(track.className).toContain(
      "motion-reduce:[animation-play-state:paused]"
    );
  });

  it("tests that user controls toggle play/pause state for accessibility", async () => {
    const user = userEvent.setup();
    render(
      <Marquee showControls>
        <span>Interactive Ticker</span>
      </Marquee>
    );

    const pauseBtn = screen.getByRole("button", {
      name: "Pause marquee animation",
    });
    expect(pauseBtn).toBeInTheDocument();

    const track = screen.getByTestId("marquee-track");
    expect(track.style.animationPlayState).toBe("");

    // Click pause
    await user.click(pauseBtn);
    expect(track.style.animationPlayState).toBe("paused");
    expect(
      screen.getByRole("button", { name: "Resume marquee animation" })
    ).toBeInTheDocument();

    // Click resume
    const resumeBtn = screen.getByRole("button", {
      name: "Resume marquee animation",
    });
    await user.click(resumeBtn);
    expect(track.style.animationPlayState).toBe("");
  });

  it("passes vitest-axe accessibility audit without violations", async () => {
    const { container } = render(
      <Marquee showControls>
        <span>WCAG Compliant Marquee</span>
      </Marquee>
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
