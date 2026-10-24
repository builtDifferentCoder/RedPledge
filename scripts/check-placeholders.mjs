#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

/**
 * Scans published application content for disallowed placeholder text:
 * - "TODO"
 * - "Lorem" (or "Lorem ipsum")
 *
 * Failing the build prevents accidental deployment of mock/draft copy to production.
 */

const targetDirs = [path.join(rootDir, "content"), path.join(rootDir, "app")];

const ignoredFiles = new Set([
  path.join(rootDir, "components", "legal", "LegalTodoBanner.tsx"),
  path.join(rootDir, "app", "page.test.tsx"),
]);

const prohibitedPatterns = [
  { pattern: /\btodo\b/i, name: "TODO" },
  { pattern: /\blorem\b/i, name: "Lorem" },
];

function getFilesRecursively(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (
        entry.name === "node_modules" ||
        entry.name === ".next" ||
        entry.name === ".git" ||
        entry.name === "__tests__"
      ) {
        continue;
      }
      results = results.concat(getFilesRecursively(fullPath));
    } else if (entry.isFile()) {
      if (
        (entry.name.endsWith(".ts") ||
          entry.name.endsWith(".tsx") ||
          entry.name.endsWith(".mdx")) &&
        !entry.name.endsWith(".test.ts") &&
        !entry.name.endsWith(".test.tsx") &&
        !entry.name.endsWith(".spec.ts")
      ) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

let violations = [];

for (const dir of targetDirs) {
  const files = getFilesRecursively(dir);
  for (const file of files) {
    if (ignoredFiles.has(file)) continue;

    const content = fs.readFileSync(file, "utf8");
    const lines = content.split("\n");

    lines.forEach((line, index) => {
      // Ignore imports referencing LegalTodoBanner
      if (line.includes("LegalTodoBanner") || line.includes("import")) {
        return;
      }

      for (const { pattern, name } of prohibitedPatterns) {
        if (pattern.test(line)) {
          violations.push({
            file: path.relative(rootDir, file),
            line: index + 1,
            keyword: name,
            snippet: line.trim(),
          });
        }
      }
    });
  }
}

if (violations.length > 0) {
  console.error(
    "\n❌ BUILD GATE FAILED: Prohibited placeholder keywords found in published content:\n"
  );
  for (const v of violations) {
    console.error(`  - ${v.file}:${v.line} [Keyword: ${v.keyword}]`);
    console.error(`    "${v.snippet}"\n`);
  }
  console.error(
    "Please remove or replace all TODO and Lorem text before publishing.\n"
  );
  process.exit(1);
} else {
  console.log(
    "✅ Placeholder check passed: No prohibited keywords (TODO / Lorem) found in published content.\n"
  );
  process.exit(0);
}
