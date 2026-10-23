import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const fullSvgPath = path.join(
  rootDir,
  "public",
  "brand",
  "redledge-logo-full.svg"
);
const fullSvg = fs.readFileSync(fullSvgPath, "utf8");

// Extract inner content of full SVG
const fullInner = fullSvg
  .replace(/<svg[^>]*>/, "")
  .replace(/<\/svg>/, "")
  .replace(/stop-color=/g, "stopColor=")
  .replace(/stop-opacity=/g, "stopOpacity=")
  .replace(/fill-opacity=/g, "fillOpacity=")
  .replace(/stroke-width=/g, "strokeWidth=")
  .replace(/clip-path=/g, "clipPath=")
  .replace(/xlink:href=/g, "href=");

const componentContent = `import { type SVGProps, useId } from "react";

export type LogoVariant = "full" | "mark" | "mono";

export interface LogoProps extends Omit<SVGProps<SVGSVGElement>, "size"> {
  variant?: LogoVariant;
  size?: number | string;
  accessibleName?: string;
  className?: string;
}

export function Logo({
  variant = "full",
  size = 32,
  accessibleName = "RedPledge logo",
  className = "",
  id,
  style,
  ...props
}: LogoProps) {
  const dimension = typeof size === "number" ? \`\${size}px\` : size;
  const reactId = useId();
  const titleId = id || \`redpledge-logo-\${variant}-\${reactId.replace(/:/g, "")}\`;

  if (variant === "mark") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={dimension}
        height={dimension}
        fill="none"
        role="img"
        aria-labelledby={titleId}
        aria-label={accessibleName}
        className={className}
        style={{ display: "inline-block", verticalAlign: "middle", ...style }}
        {...props}
      >
        <title id={titleId}>{accessibleName}</title>
        <polygon points="7,3 17,3 15,8 9,8" fill="#fad5db" />
        <polygon points="7,3 9,8 2,8" fill="#fb0f0c" />
        <polygon points="17,3 22,8 15,8" fill="#fc4344" />
        <polygon points="9,8 15,8 12,21" fill="#fb0f0c" />
        <polygon points="2,8 9,8 12,21" fill="#630000" />
        <polygon points="22,8 15,8 12,21" fill="#630000" />
      </svg>
    );
  }

  if (variant === "mono") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={dimension}
        height={dimension}
        fill="none"
        role="img"
        aria-labelledby={titleId}
        aria-label={accessibleName}
        className={className}
        style={{ display: "inline-block", verticalAlign: "middle", ...style }}
        {...props}
      >
        <title id={titleId}>{accessibleName}</title>
        <polygon points="7,3 17,3 15,8 9,8" fill="currentColor" fillOpacity={0.35} />
        <polygon points="7,3 9,8 2,8" fill="currentColor" fillOpacity={0.75} />
        <polygon points="17,3 22,8 15,8" fill="currentColor" fillOpacity={0.65} />
        <polygon points="9,8 15,8 12,21" fill="currentColor" fillOpacity={0.85} />
        <polygon points="2,8 9,8 12,21" fill="currentColor" fillOpacity={1} />
        <polygon points="22,8 15,8 12,21" fill="currentColor" fillOpacity={0.95} />
      </svg>
    );
  }

  // variant === "full"
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="205 317 614 416"
      width={dimension}
      height={dimension}
      role="img"
      aria-labelledby={titleId}
      aria-label={accessibleName}
      className={className}
      style={{ display: "inline-block", verticalAlign: "middle", ...style }}
      {...props}
    >
      <title id={titleId}>{accessibleName}</title>
      ${fullInner.trim()}
    </svg>
  );
}

export default Logo;
`;

const componentsDir = path.join(rootDir, "components");
if (!fs.existsSync(componentsDir))
  fs.mkdirSync(componentsDir, { recursive: true });
fs.writeFileSync(
  path.join(componentsDir, "Logo.tsx"),
  componentContent,
  "utf8"
);

const appComponentsDir = path.join(rootDir, "app", "components");
if (!fs.existsSync(appComponentsDir))
  fs.mkdirSync(appComponentsDir, { recursive: true });
fs.writeFileSync(
  path.join(appComponentsDir, "Logo.tsx"),
  componentContent,
  "utf8"
);

console.log("✓ Logo component updated with useId()");
