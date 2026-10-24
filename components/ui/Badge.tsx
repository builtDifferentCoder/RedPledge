import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

export type BadgeVariant =
  "sun" | "mint" | "blush" | "pink" | "red" | "maroon" | "ink" | "paper";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  pill?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "sun", pill = false, children, ...props }, ref) => {
    const variantStyles: Record<BadgeVariant, string> = {
      sun: "bg-sun text-ink",
      mint: "bg-mint text-ink",
      blush: "bg-blush text-ink",
      pink: "bg-pink text-ink",
      red: "bg-red text-ink",
      maroon: "bg-maroon text-white",
      ink: "bg-ink text-paper",
      paper: "bg-paper text-ink",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider uppercase",
          "border-ink border-[2px] select-none",
          pill ? "rounded-full" : "rounded-md",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Badge.displayName = "Badge";
