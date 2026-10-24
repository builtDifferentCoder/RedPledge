import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

export type SectionVariant =
  "paper" | "white" | "maroon" | "red" | "blush" | "sun" | "mint";
export type SectionDiagonal = "none" | "top" | "bottom" | "both";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: SectionVariant;
  diagonal?: SectionDiagonal;
  dividerColor?: string; // background of adjacent section
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      className,
      variant = "paper",
      diagonal = "none",
      dividerColor,
      children,
      ...props
    },
    ref
  ) => {
    const variantStyles: Record<
      SectionVariant,
      { bg: string; text: string; fill: string }
    > = {
      paper: { bg: "bg-paper", text: "text-ink", fill: "#fff8f3" },
      white: { bg: "bg-white", text: "text-ink", fill: "#ffffff" },
      maroon: { bg: "bg-maroon", text: "text-white", fill: "#630000" },
      red: { bg: "bg-red", text: "text-ink", fill: "#fb0f0c" },
      blush: { bg: "bg-blush", text: "text-ink", fill: "#fad5db" },
      sun: { bg: "bg-sun", text: "text-ink", fill: "#ffd84d" },
      mint: { bg: "bg-mint", text: "text-ink", fill: "#9be8c8" },
    };

    const current = variantStyles[variant];

    return (
      <section
        ref={ref}
        className={cn(
          "relative py-16 sm:py-24",
          current.bg,
          current.text,
          className
        )}
        {...props}
      >
        {/* 45-degree top diagonal cut */}
        {(diagonal === "top" || diagonal === "both") && (
          <div
            data-testid="diagonal-top"
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 left-0 -translate-y-[99%] overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1200 60"
              preserveAspectRatio="none"
              className="block h-10 w-full sm:h-14"
            >
              <polygon points="0,60 1200,0 1200,60" fill={current.fill} />
              <line
                x1="0"
                y1="60"
                x2="1200"
                y2="0"
                stroke="#1a0505"
                strokeWidth="3"
              />
            </svg>
          </div>
        )}

        {children}

        {/* 45-degree bottom diagonal cut */}
        {(diagonal === "bottom" || diagonal === "both") && (
          <div
            data-testid="diagonal-bottom"
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 translate-y-[99%] overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1200 60"
              preserveAspectRatio="none"
              className="block h-10 w-full sm:h-14"
            >
              <polygon
                points="0,0 1200,60 0,60"
                fill={dividerColor || current.fill}
              />
              <line
                x1="0"
                y1="0"
                x2="1200"
                y2="60"
                stroke="#1a0505"
                strokeWidth="3"
              />
            </svg>
          </div>
        )}
      </section>
    );
  }
);
Section.displayName = "Section";
