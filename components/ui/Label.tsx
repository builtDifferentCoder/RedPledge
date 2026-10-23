"use client";

import * as LabelPrimitive from "@radix-ui/react-label";
import type {
  ComponentPropsWithoutRef,
  ElementRef,
  HTMLAttributes,
} from "react";
import { forwardRef } from "react";

import { cn } from "@/lib/utils";

export const Label = forwardRef<
  ElementRef<typeof LabelPrimitive.Root>,
  ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & { required?: boolean }
>(({ className, children, required, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(
      "text-ink flex items-center gap-1 font-mono text-xs font-bold tracking-wider uppercase select-none",
      className
    )}
    {...props}
  >
    {children}
    {required && (
      <span className="text-red font-black" aria-hidden="true">
        *
      </span>
    )}
  </LabelPrimitive.Root>
));
Label.displayName = LabelPrimitive.Root.displayName;

export const FieldError = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  if (!children) return null;
  return (
    <p
      ref={ref}
      role="alert"
      className={cn(
        "text-red mt-1 flex items-center gap-1 font-mono text-xs font-semibold",
        className
      )}
      {...props}
    >
      <span aria-hidden="true" className="font-bold">
        ⚠
      </span>
      {children}
    </p>
  );
});
FieldError.displayName = "FieldError";
