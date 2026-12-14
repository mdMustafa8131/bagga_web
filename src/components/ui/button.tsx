"use client";
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const styles = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[transform,background,color,box-shadow] duration-200 active:scale-[.97] disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay",
  {
    variants: {
      variant: {
        primary: "bg-clay text-bone shadow-[0_10px_24px_-10px_rgb(180_69_31/.6)] hover:bg-clay-2",
        ink: "bg-ink text-bone hover:bg-ink-2",
        outline: "border-2 border-line bg-transparent text-ink hover:border-clay hover:text-clay",
        ghost: "text-ink hover:bg-bone-2",
        danger: "bg-red-700 text-white hover:bg-red-800",
      },
      size: { sm: "h-10 px-4 text-sm", md: "h-12 px-6 text-[15px]", lg: "h-14 px-8 text-base" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof styles> & { asChild?: boolean };

export function Button({ className, variant, size, asChild, ...props }: ButtonProps) {
  const C = asChild ? Slot : "button";
  return <C className={cn(styles({ variant, size }), className)} {...props} />;
}