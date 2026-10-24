import fs from "node:fs";
import path from "node:path";

const MAX_SIZE_BYTES = 30 * 1024; // 30 KB

export function checkAssets() {
  const brandDir = path.join(process.cwd(), "public", "brand");

  if (!fs.existsSync(brandDir)) {
    console.error(`❌ Directory not found: ${brandDir}`);
    process.exit(1);
  }

  const files = fs.readdirSync(brandDir);
  if (files.length === 0) {
    console.error(`❌ No brand assets found in: ${brandDir}`);
    process.exit(1);
  }

  const errors = [];
  console.log(`Auditing ${files.length} assets in public/brand...\n`);

  for (const file of files) {
    const fullPath = path.join(brandDir, file);
    const stat = fs.statSync(fullPath);

    // 1. Check file size limit (<= 30 KB)
    if (stat.size > MAX_SIZE_BYTES) {
      errors.push(
        `[SIZE EXCEEDED] ${file} is ${(stat.size / 1024).toFixed(2)} KB (limit: 30 KB)`
      );
    } else {
      console.log(`✓ ${file}: ${(stat.size / 1024).toFixed(2)} KB (<= 30 KB)`);
    }

    // 2. Check metadata in SVG files
    if (file.endsWith(".svg")) {
      const content = fs.readFileSync(fullPath, "utf8");
      const metadataPatterns = [
        /<metadata/i,
        /c2pa/i,
        /xmlns:c2pa/i,
        /<x:xmpmeta/i,
        /<rdf:RDF/i,
      ];

      for (const pattern of metadataPatterns) {
        if (pattern.test(content)) {
          errors.push(
            `[METADATA DETECTED] ${file} contains metadata matching ${pattern}`
          );
          break;
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error("\n❌ Asset checks failed:");
    errors.forEach((err) => console.error(`  - ${err}`));
    process.exit(1);
  }

  console.log(
    "\n✅ All brand assets in public/brand are under 30 KB and free of metadata."
  );
}

checkAssets();
