import type { InputHTMLAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", error = false, disabled, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        disabled={disabled}
        aria-invalid={error ? "true" : undefined}
        className={cn(
          "border-ink font-body text-ink placeholder:text-ink/50 flex h-11 w-full rounded-md border-[2.5px] bg-white px-3.5 py-2 text-sm",
          "shadow-hard-xs transition-colors",
          "focus-visible:ring-ink focus-visible:ring-offset-paper focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
          "disabled:bg-paper/50 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-red ring-red focus-visible:ring-red",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
