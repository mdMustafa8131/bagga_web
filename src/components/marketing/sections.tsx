"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, AlertTriangle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { TIERS, site } from "@/config/site";
import { AIRPORT_TAGS } from "@/lib/ports";
import { PROVINCES } from "@/lib/provinces";
import { useI18n } from "@/i18n/provider";
import { cn, eur } from "@/lib/utils";

export function TrustStats() {
  const { t } = useI18n();
  const S = [["24–72h", t("stats.1")], ["99%+", t("stats.2")], ["31+5", t("stats.3")], ["6", t("stats.4")]] as const;
  return (
    <section className="border-y border-line bg-ink py-10 text-bone">
      <div className="container-x grid grid-cols-2 gap-6 sm:grid-cols-4">
        {S.map(([n, l]) => (
          <div key={l} className="text-center">
            <p className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-none">{n}</p>
            <p className="mt-1.5 text-[12px] text-bone/50">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TierStrip() {
  const { t, locale } = useI18n();
  return (
    <section className="container-x py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{t("tiers.kicker")}</p>
          <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">{t("tiers.title")}</h2>
        </div>
        <p className="max-w-sm text-[14px] text-ink/60">{t("tiers.sub", { fee: eur(site.studioFeeEur) })}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((tier) => (
          <Link key={tier.id} href={`/${locale}/richiesta?tier=${tier.id}`} className={cn("group relative flex flex-col justify-between rounded-lg border border-line bg-white/60 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-clay/40 hover:shadow-lift", tier.badge && "border-clay/40 bg-clay/4")}>
            {tier.badge && <span className="absolute -top-2.5 left-5 rounded-full bg-clay px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-bone">{t("tiers.badge")}</span>}
            <div>
              <p className="text-[14.5px] font-bold leading-snug">{tier.title}</p>
              <p className="mt-1.5 text-[12px] text-ink/50">{tier.stay} · {tier.entries}</p>
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="font-display text-[26px] font-extrabold leading-none">{eur(tier.allInEur)}</p>
                <p className="mt-1 text-[10.5px] text-ink/45">{t("tiers.gov")} ${tier.govUsd} + {eur(site.studioFeeEur)}</p>
              </div>
              <ArrowUpRight className="size-4 text-ink/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useI18n();
  const S = ["1", "2", "3", "4"] as const;
  return (
    <section className="container-x py-20">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{t("how.kicker")}</p>
      <h2 className="max-w-xl text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">{t("how.title")}</h2>
      <div className="mt-10 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-4">
        {S.map((n) => (
          <div key={n} className="bg-bone p-6">
            <p className="font-display text-[13px] font-extrabold text-clay">0{n}</p>
            <h3 className="mt-3 text-[15.5px] font-bold leading-snug">{t(`how.${n}t`)}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/60">{t(`how.${n}d`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Documents() {
  const { t, locale } = useI18n();
  return (
    <section className="border-y border-line bg-white/50 py-20">
      <div className="container-x grid gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{t("docs.kicker")}</p>
          <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">{t("docs.title")}</h2>
          <ul className="mt-6 space-y-3">
            {(["1", "2", "3", "4"] as const).map((n) => (
              <li key={n} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/75"><Check className="mt-0.5 size-4 shrink-0 text-jade" />{t(`docs.${n}`)}</li>
            ))}
          </ul>
          <Link href={`/${locale}/strumenti/foto-51x51`} className="mt-6 inline-block text-[13.5px] font-bold text-clay underline underline-offset-4">{t("docs.link")}</Link>
        </div>
        <div className="rounded-lg border border-amber-300/60 bg-amber-50 p-6">
          <p className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-amber-900"><AlertTriangle className="size-4" />{t("docs.wk")}</p>
          <h3 className="mt-3 text-[17px] font-bold leading-snug text-amber-950">{t("docs.wt")}</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-amber-900/80">{t("docs.wb")}</p>
        </div>
      </div>
    </section>
  );
}

export function Airports() {
  const { t } = useI18n();
  return (
    <section className="container-x py-20">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{t("air.kicker")}</p>
      <h2 className="max-w-2xl text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">{t("air.title")}</h2>
      <p className="mt-3 max-w-2xl text-[14px] text-ink/60">{t("air.sub")}</p>
      <div className="mt-8 flex flex-wrap gap-1.5">
        {AIRPORT_TAGS.map((a) => <span key={a} className="rounded-md border border-line bg-white/70 px-2.5 py-1 font-mono text-[12px] font-bold text-ink/70">{a}</span>)}
      </div>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {["Cochin", "Mormugao", "New Mangalore", "Mumbai", "Chennai"].map((p) => (
          <span key={p} className="rounded-md border border-jade/30 bg-jade/6 px-2.5 py-1 text-[12px] font-semibold text-jade">{t("air.port")} · {p}</span>
        ))}
      </div>
    </section>
  );
}

export function ProvinceSelector() {
  const { t, locale } = useI18n();
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return PROVINCES.slice(0, 12);
    return PROVINCES.filter((p) => `${p.name} ${p.sigla} ${p.region}`.toLowerCase().includes(s)).slice(0, 24);
  }, [q]);

  return (
    <section className="border-y border-line bg-white/50 py-20">
      <div className="container-x">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{t("prov.kicker")}</p>
        <h2 className="max-w-2xl text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">{t("prov.title")}</h2>
        <p className="mt-3 max-w-2xl text-[14px] text-ink/60">{t("prov.sub")}</p>
        <div className="relative mt-7 max-w-lg">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/35" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("prov.search")} aria-label={t("prov.search")} className="h-12 w-full rounded-full border border-line bg-white ps-10 pe-4 text-[14px] outline-none focus:border-clay" />
        </div>
        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <Link key={p.slug} href={`/${locale}/visto-india/${p.slug}`} className="group flex items-center justify-between rounded-md border border-line bg-bone px-4 py-3 transition-colors hover:border-clay/40">
              <span>
                <span className="block text-[13.5px] font-bold">{p.name} <span className="text-ink/40">({p.sigla})</span></span>
                <span className="block text-[11.5px] text-ink/50">{p.region} · {p.iata} · {p.office}</span>
              </span>
              <span className="text-clay opacity-0 transition-opacity group-hover:opacity-100">→</span>
            </Link>
          ))}
        </div>
        {list.length === 0 && <p className="mt-6 text-[13.5px] text-ink/55">{t("prov.empty")}</p>}
      </div>
    </section>
  );
}

export function Faq() {
  const { t } = useI18n();
  const keys = ["1", "2", "3", "4", "5", "6"] as const;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: keys.map((k) => ({ "@type": "Question", name: t(`faq.${k}q`), acceptedAnswer: { "@type": "Answer", text: t(`faq.${k}a`) } })),
  };
  return (
    <section id="faq" className="container-x max-w-3xl py-20">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{t("faq.kicker")}</p>
      <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">{t("faq.title")}</h2>
      <div className="mt-8">
        <Accordion type="single" collapsible>
          {keys.map((k) => <AccordionItem key={k} value={`f${k}`} q={t(`faq.${k}q`)} a={t(`faq.${k}a`)} />)}
        </Accordion>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

export function ClosingCta() {
  const { t, locale } = useI18n();
  return (
    <section className="container-x py-20">
      <div className="grain relative overflow-hidden rounded-xl bg-ink px-6 py-14 text-center text-bone md:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgb(180_69_31/.35),transparent_60%)]" />
        <h2 className="mx-auto max-w-2xl text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold">{t("cta.title")}</h2>
        <p className="mx-auto mt-3 max-w-lg text-[15px] text-bone/65">{t("cta.sub")}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link href={`/${locale}/richiesta`}>{t("cta.b1")}</Link></Button>
          <Button asChild size="lg" variant="outline" className="border-white/25 text-bone hover:border-clay hover:text-clay">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">{t("cta.b2")}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}