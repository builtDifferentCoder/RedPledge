import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

export type StickerVariant =
  "sun" | "mint" | "red" | "blush" | "pink" | "paper";
export type StickerTilt =
  "left" | "right" | "slight-left" | "slight-right" | "none";

export interface StickerProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: StickerVariant;
  tilt?: StickerTilt;
}

export const Sticker = forwardRef<HTMLSpanElement, StickerProps>(
  (
    { className, variant = "sun", tilt = "left", children, style, ...props },
    ref
  ) => {
    const variantStyles: Record<StickerVariant, string> = {
      sun: "bg-sun text-ink",
      mint: "bg-mint text-ink",
      red: "bg-red text-ink",
      blush: "bg-blush text-ink",
      pink: "bg-pink text-ink",
      paper: "bg-paper text-ink",
    };

    const tiltStyles: Record<StickerTilt, string> = {
      left: "-rotate-3",
      right: "rotate-3",
      "slight-left": "-rotate-1",
      "slight-right": "rotate-1",
      none: "rotate-0",
    };

    return (
      <span
        ref={ref}
        style={style}
        className={cn(
          "inline-flex items-center justify-center px-3 py-1 font-mono text-xs font-black tracking-wider uppercase",
          "border-ink shadow-hard-xs rounded border-[2px] transition-transform select-none",
          "motion-reduce:transform-none",
          variantStyles[variant],
          tiltStyles[tilt],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);
Sticker.displayName = "Sticker";
