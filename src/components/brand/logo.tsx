import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="9" className="fill-ink" />
        <path d="M11 9h3.4v14H11z" className="fill-bone" />
        <path d="M18 9h3.4v9.2c0 3-1.9 4.9-4.9 4.9h-.9v-3.3h.7c1.1 0 1.7-.6 1.7-1.8z" className="fill-clay" />
        <circle cx="24" cy="10.4" r="1.9" className="fill-jade" />
      </svg>
      <span className="font-display text-[19px] font-extrabold leading-none tracking-[-0.045em]">
        Indi<span className="text-clay">Pass</span>
      </span>
    </span>
  );
}