"use client";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { site } from "@/config/site";
import { useI18n } from "@/i18n/provider";

type Col = { title: string; links: [string, string][] };

export function SiteFooter() {
  const { t, locale } = useI18n();
  const href = (p: string) => `/${locale}${p}`;

  const COLS: Col[] = [
    { title: t("foot.services"), links: [["/visto-india", t("nav.s1")], ["/visto-affari", t("nav.s2")], ["/residenti-extra-ue", t("nav.s3")], ["/strumenti/foto-51x51", t("nav.tools")]] },
    { title: t("foot.resources"), links: [["/costi", t("nav.costs")], ["/faq", t("nav.faq")], ["/blog", "Blog"], ["/chi-siamo", t("nav.about")]] },
    { title: t("foot.legal"), links: [["/privacy", "Privacy"], ["/cookie", "Cookie"], ["/termini", "Termini"], ["/rimborsi", "Rimborsi"]] },
  ];

  return (
    <footer className="mt-24 border-t border-line bg-ink text-bone">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo className="[&_svg_rect]:fill-bone [&_path:first-of-type]:fill-ink [&_span]:text-bone" />
          <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-bone/60">{t("foot.tagline")}</p>
          <p className="mt-4 text-[12.5px] text-bone/45">{site.brandLegal} · P.IVA {site.vat}<br />{site.address}</p>
        </div>
        {COLS.map((c) => (
          <nav key={c.title}>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.16em] text-gold">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map(([h, label]) => (
                <li key={h}><Link href={href(h)} className="text-[13.5px] text-bone/70 hover:text-bone">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-[12px] text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.brandLegal}</p>
          <p>{site.email} · {site.phone}</p>
        </div>
      </div>
    </footer>
  );
}