"use client";

import { Pause, Play } from "lucide-react";
import type { HTMLAttributes } from "react";
import { forwardRef, useState } from "react";

import { cn } from "@/lib/utils";

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  speed?: number; // duration in seconds
  pauseOnHover?: boolean;
  pauseOnFocus?: boolean;
  showControls?: boolean;
  repeat?: number;
}

export const Marquee = forwardRef<HTMLDivElement, MarqueeProps>(
  (
    {
      className,
      children,
      speed = 25,
      pauseOnHover = true,
      pauseOnFocus = true,
      showControls = false,
      repeat = 4,
      ...props
    },
    ref
  ) => {
    const [isPaused, setIsPaused] = useState(false);

    return (
      <div
        ref={ref}
        aria-label="Scrolling ticker"
        className={cn(
          "border-ink bg-paper relative flex overflow-hidden border-y-[2.5px] py-3 select-none",
          className
        )}
        {...props}
      >
        <div
          data-testid="marquee-track"
          style={{
            animationDuration: `${speed}s`,
            animationPlayState: isPaused ? "paused" : undefined,
          }}
          className={cn(
            "animate-marquee flex min-w-full shrink-0 items-center justify-around gap-8",
            pauseOnHover && "hover:[animation-play-state:paused]",
            pauseOnFocus && "focus-within:[animation-play-state:paused]",
            "motion-reduce:[animation:none] motion-reduce:[animation-play-state:paused]"
          )}
        >
          {Array.from({ length: repeat }).map((_, i) => (
            <div
              key={i}
              className="flex shrink-0 items-center gap-8"
              aria-hidden={i > 0}
            >
              {children}
            </div>
          ))}
        </div>

        {showControls && (
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            aria-label={
              isPaused ? "Resume marquee animation" : "Pause marquee animation"
            }
            className="bg-paper border-ink shadow-hard-xs hover:bg-sun focus-visible:ring-ink absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded border-[2px] p-1.5 focus-visible:ring-2 focus-visible:outline-none"
          >
            {isPaused ? (
              <Play className="text-ink h-3.5 w-3.5 stroke-[3]" />
            ) : (
              <Pause className="text-ink h-3.5 w-3.5 stroke-[3]" />
            )}
          </button>
        )}
      </div>
    );
  }
);
Marquee.displayName = "Marquee";
