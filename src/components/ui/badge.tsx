import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-clay/25 bg-clay/8 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-clay",
        className,
      )}
      {...props}
    />
  );
}