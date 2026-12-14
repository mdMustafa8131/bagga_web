"use client";
import * as A from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const Accordion = A.Root;

export function AccordionItem({ value, q, a }: { value: string; q: string; a: string }) {
  return (
    <A.Item value={value} className="border-b border-line">
      <A.Header>
        <A.Trigger className="group flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-bold hover:text-clay">
          {q}
          <Plus className="size-4 shrink-0 text-ink/40 transition-transform duration-200 group-data-[state=open]:rotate-45" />
        </A.Trigger>
      </A.Header>
      <A.Content className={cn("overflow-hidden text-[14px] leading-relaxed text-ink/70 data-[state=closed]:animate-[acc-up_.2s_ease] data-[state=open]:animate-[acc-down_.2s_ease]")}>
        <p className="pb-4 pr-8">{a}</p>
      </A.Content>
    </A.Item>
  );
}