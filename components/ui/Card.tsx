import type { HTMLAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

export type CardVariant =
  "paper" | "white" | "blush" | "sun" | "mint" | "maroon";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  shadow?: "none" | "sm" | "md" | "lg";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    { className, variant = "white", shadow = "md", children, ...props },
    ref
  ) => {
    const variantStyles: Record<CardVariant, string> = {
      white: "bg-white text-ink",
      paper: "bg-paper text-ink",
      blush: "bg-blush text-ink",
      sun: "bg-sun text-ink",
      mint: "bg-mint text-ink",
      maroon: "bg-maroon text-white",
    };

    const shadowStyles: Record<string, string> = {
      none: "shadow-none",
      sm: "shadow-hard-sm",
      md: "shadow-hard",
      lg: "shadow-hard-lg",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "border-ink rounded-lg border-[2.5px] p-6 transition-all duration-150",
          variantStyles[variant],
          shadowStyles[shadow],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

export const CardHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("mb-4 flex flex-col space-y-1.5", className)}
    {...props}
  >
    {children}
  </div>
));
CardHeader.displayName = "CardHeader";

export const CardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, children, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "font-display text-2xl leading-none font-black tracking-tight",
      className
    )}
    {...props}
  >
    {children}
  </h3>
));
CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("font-body text-ink/75 text-sm leading-relaxed", className)}
    {...props}
  >
    {children}
  </p>
));
CardDescription.displayName = "CardDescription";

export const CardContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div ref={ref} className={cn("font-body", className)} {...props}>
    {children}
  </div>
));
CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "border-ink/15 mt-4 flex items-center border-t-2 pt-4",
      className
    )}
    {...props}
  >
    {children}
  </div>
));
CardFooter.displayName = "CardFooter";
