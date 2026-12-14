"use client";
import { Check } from "lucide-react";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function Stepper({ current, onGo }: { current: number; onGo: (i: number) => void }) {
  const { t } = useI18n();
  const L = ["form.step1", "form.step2", "form.step3", "form.step4"] as const;
  return (
    <ol className="mb-7 flex flex-wrap gap-1.5" aria-label="Steps">
      {L.map((k, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={k} className="flex-1">
            <button type="button" onClick={() => onGo(i)} aria-current={active ? "step" : undefined}
              className={cn("flex w-full items-center gap-2 rounded-md border px-3 py-2 text-start text-[12px] font-bold transition-colors",
                active && "border-ink bg-ink text-bone", done && "border-jade/35 bg-jade/8 text-jade",
                !active && !done && "border-line bg-white/50 text-ink/50 hover:border-ink/30")}>
              <span className={cn("grid size-5 shrink-0 place-items-center rounded-full text-[10px]", active ? "bg-bone/20" : done ? "bg-jade text-bone" : "bg-bone-2")}>
                {done ? <Check className="size-3" /> : i + 1}
              </span>
              <span className="truncate">{t(k)}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}