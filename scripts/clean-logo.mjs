import fs from "node:fs";
import path from "node:path";

import { optimize } from "svgo";

export function cleanLogo() {
  const rootDir = process.cwd();
  const candidates = [
    path.join(rootDir, "redPledge-logo.svg"),
    path.join(rootDir, "redplege_logo.svg"),
    path.join(rootDir, "redpledge_logo.svg"),
  ];

  let rawSvg = "";
  for (const file of candidates) {
    if (fs.existsSync(file)) {
      rawSvg = fs.readFileSync(file, "utf8");
      break;
    }
  }

  if (!rawSvg) {
    throw new Error("Could not find source logo SVG file.");
  }

  // 1. Strip C2PA and all metadata blocks
  let svg = rawSvg.replace(/<metadata[\s\S]*?<\/metadata>/gi, "");

  // 2. Strip XML declaration, comments, and white background path
  svg = svg.replace(/<\?xml[\s\S]*?\?>/gi, "");
  svg = svg.replace(/<!--[\s\S]*?-->/gi, "");
  svg = svg.replace(/<path[^>]*d="M0 0L1024 0L1024 1024L0 0Z"[^>]*\/>/gi, "");
  svg = svg.replace(/<path[^>]*fill="white"[^>]*\/>/gi, "");
  svg = svg.replace(/<path[^>]*fill="#fff"[^>]*\/>/gi, "");

  // 3. Crop viewBox to the gem's real bounds (minX: 205.5, minY: 317.7, width: 612.7, height: 414.6)
  svg = svg.replace(/viewBox="[^"]*"/i, 'viewBox="205 317 614 416"');
  svg = svg.replace(/\s(width|height)="[^"]*"/gi, "");

  // 4. Optimize with SVGO (ensures under 30 KB limit and strips any remaining metadata/comments)
  const svgoResult = optimize(svg, {
    multipass: true,
    floatPrecision: 0,
    plugins: [
      {
        name: "preset-default",
        params: {
          overrides: {
            removeMetadata: true,
            removeComments: true,
            removeDesc: true,
            removeUselessDefs: true,
            cleanupIds: false,
            convertPathData: {
              floatPrecision: 0,
              transformPrecision: 0,
              curveSmoothShorthands: true,
              makePathsRelative: true,
              straightCurves: true,
            },
          },
        },
      },
      "removeDimensions",
    ],
  });

  const outputDir = path.join(rootDir, "public", "brand");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const primaryOutput = path.join(outputDir, "redledge-logo-full.svg");
  const aliasOutput = path.join(outputDir, "redPledge-logo-full.svg");

  fs.writeFileSync(primaryOutput, svgoResult.data, "utf8");
  fs.writeFileSync(aliasOutput, svgoResult.data, "utf8");

  const stat = fs.statSync(primaryOutput);
  console.log(`✓ Generated ${primaryOutput} (${stat.size} bytes)`);

  return { size: stat.size, path: primaryOutput };
}

cleanLogo();
