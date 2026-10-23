import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type HeadingSize = "display" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  level?: 1 | 2 | 3 | 4 | 5 | 6 | HeadingLevel;
  size?: HeadingSize;
}

export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, as, level, size, children, ...props }, ref) => {
    let Component: HeadingLevel = "h2";
    if (as) {
      Component = as;
    } else if (level) {
      Component =
        typeof level === "number" ? (`h${level}` as HeadingLevel) : level;
    }

    const sizeMapping: Record<HeadingSize, string> = {
      display: "text-5xl sm:text-7xl font-black tracking-tight leading-none",
      h1: "text-4xl sm:text-6xl font-black tracking-tight leading-tight",
      h2: "text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight",
      h3: "text-2xl sm:text-3xl font-bold tracking-tight leading-snug",
      h4: "text-xl sm:text-2xl font-bold tracking-normal leading-snug",
      h5: "text-lg font-bold tracking-normal",
      h6: "text-base font-semibold tracking-normal",
    };

    const resolvedSize = size || (as as HeadingSize);

    return (
      <Component
        ref={ref}
        className={cn(
          "font-display text-ink select-none",
          sizeMapping[resolvedSize],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
Heading.displayName = "Heading";
