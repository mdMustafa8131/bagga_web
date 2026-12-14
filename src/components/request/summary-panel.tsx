"use client";
import { CalendarClock } from "lucide-react";
import { site, tierById } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { businessDaysFrom, eur } from "@/lib/utils";

export function SummaryPanel({ tier, travelDate }: { tier: string; travelDate?: string }) {
  const { t, locale } = useI18n();
  const x = tierById(tier);
  const eta = businessDaysFrom(new Date(), 3).toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "long" });

  return (
    <aside className="rounded-lg border border-line bg-white/70 p-5">
      <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-clay">{t("form.summary")}</p>
      <p className="mt-2 text-[14px] font-bold leading-snug">{x?.title ?? "—"}</p>
      {x && <p className="mt-1 text-[12px] text-ink/50">{x.stay} · {x.entries}</p>}
      <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-[12.5px]">
        <div className="flex justify-between"><dt className="text-ink/55">{t("hero.gov")}</dt><dd className="font-semibold">{x ? `$${x.govUsd}` : "—"}</dd></div>
        <div className="flex justify-between"><dt className="text-ink/55">{t("hero.studio")}</dt><dd className="font-semibold">{eur(site.studioFeeEur)}</dd></div>
      </dl>
      <div className="mt-3 flex items-baseline justify-between border-t border-line pt-3">
        <span className="text-[12px] font-bold uppercase tracking-wider text-ink/60">{t("form.total")}</span>
        <span className="font-display text-[26px] font-extrabold leading-none">{eur(x?.allInEur ?? 0)}</span>
      </div>
      <p className="mt-3 flex items-start gap-1.5 rounded-md bg-jade/8 p-2.5 text-[11.5px] leading-snug text-jade">
        <CalendarClock className="mt-px size-3.5 shrink-0" />{t("form.eta")} {eta} · {travelDate ? `${t("form.depart")} ${travelDate}` : t("form.noDate")}
      </p>
    </aside>
  );
}