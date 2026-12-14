import { cn } from "@/lib/utils";

export function Marquee({ items, className }: { items: readonly string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={cn("group relative overflow-hidden border-y border-line bg-bone-2/60", className)}>
      <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-10 py-3 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10 text-[12px] font-bold uppercase tracking-[0.2em] text-ink/45">
            {t}
            <span className="size-1 rounded-full bg-clay" aria-hidden="true" />
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}