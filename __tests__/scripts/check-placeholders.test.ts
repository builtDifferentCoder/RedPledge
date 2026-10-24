import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";

describe("Placeholder Build Gate (check-placeholders.mjs)", () => {
  it("passes cleanly on the existing codebase", () => {
    expect(() => {
      execSync("node scripts/check-placeholders.mjs", { stdio: "pipe" });
    }).not.toThrow();
  });

  it("fails when a prohibited keyword (TODO or Lorem) is present in published content", () => {
    const tempFile = path.resolve("content/temp-placeholder-test.ts");
    try {
      fs.writeFileSync(
        tempFile,
        'export const placeholder = "TODO: replace this with real production copy";\n'
      );

      let failed = false;
      try {
        execSync("node scripts/check-placeholders.mjs", { stdio: "pipe" });
      } catch (err: unknown) {
        failed = true;
        const execError = err as {
          status?: number;
          stderr?: Buffer;
          stdout?: Buffer;
        };
        expect(execError.status).toBe(1);
        const stderr = execError.stderr
          ? execError.stderr.toString()
          : (execError.stdout?.toString() ?? "");
        expect(stderr).toContain("BUILD GATE FAILED");
        expect(stderr).toContain("TODO");
      }
      expect(failed).toBe(true);
    } finally {
      if (fs.existsSync(tempFile)) {
        fs.unlinkSync(tempFile);
      }
    }
  });

  it("fails when Lorem ipsum is present in published content", () => {
    const tempFile = path.resolve("content/temp-lorem-test.ts");
    try {
      fs.writeFileSync(
        tempFile,
        'export const placeholder = "Lorem ipsum dolor sit amet";\n'
      );

      let failed = false;
      try {
        execSync("node scripts/check-placeholders.mjs", { stdio: "pipe" });
      } catch (err: unknown) {
        failed = true;
        const execError = err as {
          status?: number;
          stderr?: Buffer;
          stdout?: Buffer;
        };
        expect(execError.status).toBe(1);
        const stderr = execError.stderr
          ? execError.stderr.toString()
          : (execError.stdout?.toString() ?? "");
        expect(stderr).toContain("BUILD GATE FAILED");
        expect(stderr).toContain("Lorem");
      }
      expect(failed).toBe(true);
    } finally {
      if (fs.existsSync(tempFile)) {
        fs.unlinkSync(tempFile);
      }
    }
  });
});
