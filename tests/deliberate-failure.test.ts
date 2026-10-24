import { describe, expect, it } from "vitest";

describe("CI Hardening Verification: Deliberate Test Failure", () => {
  it("deliberately fails to verify CI gating and ci-ok block", () => {
    expect("broken-test-pipeline-gate").toBe("expected-pass");
  });
});
