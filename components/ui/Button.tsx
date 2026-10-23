import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      asChild = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    const variantStyles: Record<ButtonVariant, string> = {
      primary:
        "bg-red text-ink border-[2.5px] border-ink shadow-hard hover:bg-coral hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-hard-xs active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
      secondary:
        "bg-paper text-ink border-[2.5px] border-ink shadow-hard hover:bg-sun hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-hard-xs active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
      ghost:
        "bg-transparent text-ink border-[2.5px] border-transparent hover:border-ink hover:bg-paper/70 hover:shadow-hard-xs active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
    };

    const sizeStyles: Record<ButtonSize, string> = {
      sm: "px-3 py-1.5 text-xs font-bold rounded-md",
      md: "px-5 py-2.5 text-sm font-bold rounded-lg",
      lg: "px-7 py-3.5 text-base font-extrabold rounded-lg",
    };

    return (
      <Comp
        ref={ref}
        disabled={disabled}
        className={cn(
          "font-display inline-flex items-center justify-center gap-2 tracking-wider uppercase transition-all duration-150 ease-out select-none",
          "focus-visible:ring-ink focus-visible:ring-offset-paper focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
          "motion-reduce:transform-none motion-reduce:transition-none motion-reduce:hover:transform-none motion-reduce:active:transform-none",
          "disabled:pointer-events-none disabled:translate-x-0 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = "Button";
