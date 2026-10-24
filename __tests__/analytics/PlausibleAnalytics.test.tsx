import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { PlausibleAnalytics } from "@/components/analytics/PlausibleAnalytics";

// Mock next/script
vi.mock("next/script", () => ({
  default: ({
    src,
    strategy,
    "data-domain": dataDomain,
  }: {
    src: string;
    strategy: string;
    "data-domain": string;
  }) => (
    <div
      data-testid="mock-plausible-script"
      data-src={src}
      data-strategy={strategy}
      data-domain={dataDomain}
    />
  ),
}));

describe("PlausibleAnalytics Component", () => {
  it("renders non-blocking script with lazyOnload strategy and correct domain", () => {
    const { getByTestId } = render(
      <PlausibleAnalytics domain="testdomain.com" />
    );
    const script = getByTestId("mock-plausible-script");

    expect(script).toBeInTheDocument();
    expect(script).toHaveAttribute(
      "data-src",
      "https://plausible.io/js/script.js"
    );
    expect(script).toHaveAttribute("data-strategy", "lazyOnload");
    expect(script).toHaveAttribute("data-domain", "testdomain.com");
  });

  it("defaults to environment domain or redpledge.com when domain prop is omitted", () => {
    const { getByTestId } = render(<PlausibleAnalytics />);
    const script = getByTestId("mock-plausible-script");

    expect(script).toBeInTheDocument();
    expect(script).toHaveAttribute("data-domain", "redpledge.com");
  });
});
