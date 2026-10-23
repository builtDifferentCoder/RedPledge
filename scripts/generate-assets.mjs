import fs from "node:fs";
import path from "node:path";

import sharp from "sharp";

export async function generateBrandAssets() {
  const rootDir = process.cwd();
  const brandDir = path.join(rootDir, "public", "brand");
  const appDir = path.join(rootDir, "app");

  if (!fs.existsSync(brandDir)) fs.mkdirSync(brandDir, { recursive: true });
  if (!fs.existsSync(appDir)) fs.mkdirSync(appDir, { recursive: true });

  // 1. Hand-built simplified mark (6 flat polygons, maroon, red, blush)
  const markSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none">
  <polygon points="7,3 17,3 15,8 9,8" fill="#fad5db" />
  <polygon points="7,3 9,8 2,8" fill="#fb0f0c" />
  <polygon points="17,3 22,8 15,8" fill="#fc4344" />
  <polygon points="9,8 15,8 12,21" fill="#fb0f0c" />
  <polygon points="2,8 9,8 12,21" fill="#630000" />
  <polygon points="22,8 15,8 12,21" fill="#630000" />
</svg>`;

  fs.writeFileSync(path.join(brandDir, "redledge-mark.svg"), markSvg, "utf8");
  fs.writeFileSync(path.join(brandDir, "redPledge-mark.svg"), markSvg, "utf8");

  // 2. Mono mark using currentColor with facet opacity depth
  const monoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none">
  <polygon points="7,3 17,3 15,8 9,8" fill="currentColor" fill-opacity="0.35" />
  <polygon points="7,3 9,8 2,8" fill="currentColor" fill-opacity="0.75" />
  <polygon points="17,3 22,8 15,8" fill="currentColor" fill-opacity="0.65" />
  <polygon points="9,8 15,8 12,21" fill="currentColor" fill-opacity="0.85" />
  <polygon points="2,8 9,8 12,21" fill="currentColor" fill-opacity="1" />
  <polygon points="22,8 15,8 12,21" fill="currentColor" fill-opacity="0.95" />
</svg>`;

  fs.writeFileSync(
    path.join(brandDir, "redledge-mark-mono.svg"),
    monoSvg,
    "utf8"
  );
  fs.writeFileSync(
    path.join(brandDir, "redPledge-mark-mono.svg"),
    monoSvg,
    "utf8"
  );

  // 3. Favicon (app/icon.svg)
  fs.writeFileSync(path.join(appDir, "icon.svg"), markSvg, "utf8");

  // 4. Apple Touch Icon (180x180 PNG with brand paper background and 2.5px neo-brutalist border frame)
  const appleIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="#fff8f3" />
  <rect x="8" y="8" width="164" height="164" rx="28" fill="#fff8f3" stroke="#1a0505" stroke-width="5" />
  <g transform="translate(36, 36) scale(4.5)">
    <polygon points="7,3 17,3 15,8 9,8" fill="#fad5db" />
    <polygon points="7,3 9,8 2,8" fill="#fb0f0c" />
    <polygon points="17,3 22,8 15,8" fill="#fc4344" />
    <polygon points="9,8 15,8 12,21" fill="#fb0f0c" />
    <polygon points="2,8 9,8 12,21" fill="#630000" />
    <polygon points="22,8 15,8 12,21" fill="#630000" />
  </g>
</svg>`;

  const pngBuffer = await sharp(Buffer.from(appleIconSvg)).png().toBuffer();
  fs.writeFileSync(
    path.join(rootDir, "public", "apple-touch-icon.png"),
    pngBuffer
  );
  fs.writeFileSync(path.join(appDir, "apple-icon.png"), pngBuffer);

  console.log("✓ Brand mark and icon assets generated successfully.");
}

generateBrandAssets();
