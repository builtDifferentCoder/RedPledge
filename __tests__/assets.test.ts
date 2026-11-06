import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const MAX_SIZE_BYTES = 30 * 1024; // 30 KB limit

describe("Brand Assets Audit", () => {
  const brandDir = path.join(process.cwd(), "public", "brand");

  it("ensures public/brand directory exists and contains required assets", () => {
    expect(fs.existsSync(brandDir)).toBe(true);
    const files = fs.readdirSync(brandDir);
    expect(files.length).toBeGreaterThan(0);

    const requiredFiles = [
      "redledge-logo-full.svg",
      "redPledge-logo-full.svg",
      "redPledge-mark-mono.svg",
      "redPledge-mark.png",
    ];

    for (const req of requiredFiles) {
      expect(files).toContain(req);
    }
  });

  it("fails if any file in public/brand exceeds 30 KB", () => {
    const files = fs.readdirSync(brandDir);
    const oversizedFiles: { file: string; sizeKb: string }[] = [];

    for (const file of files) {
      const filePath = path.join(brandDir, file);
      const stat = fs.statSync(filePath);
      if (stat.size > MAX_SIZE_BYTES) {
        oversizedFiles.push({
          file,
          sizeKb: (stat.size / 1024).toFixed(2),
        });
      }
    }

    expect(oversizedFiles).toEqual([]);
  });

  it("fails if any SVG in public/brand contains embedded metadata or C2PA blocks", () => {
    const files = fs.readdirSync(brandDir);
    const metadataPatterns = [
      /<metadata/i,
      /c2pa/i,
      /xmlns:c2pa/i,
      /<x:xmpmeta/i,
      /<rdf:RDF/i,
    ];

    const violations: { file: string; matchedPattern: string }[] = [];

    for (const file of files) {
      if (!file.endsWith(".svg")) continue;
      const content = fs.readFileSync(path.join(brandDir, file), "utf8");

      for (const pattern of metadataPatterns) {
        if (pattern.test(content)) {
          violations.push({
            file,
            matchedPattern: pattern.toString(),
          });
          break;
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it("ensures app/icon.svg and Apple touch icon exist and are valid", () => {
    const rootDir = process.cwd();
    const appIcon = path.join(rootDir, "app", "icon.svg");
    const appleIcon = path.join(rootDir, "public", "apple-touch-icon.png");

    expect(fs.existsSync(appIcon)).toBe(true);
    expect(fs.existsSync(appleIcon)).toBe(true);

    const appIconStat = fs.statSync(appIcon);
    const appleIconStat = fs.statSync(appleIcon);

    expect(appIconStat.size).toBeLessThan(MAX_SIZE_BYTES);
    expect(appleIconStat.size).toBeLessThan(MAX_SIZE_BYTES);
  });
});
