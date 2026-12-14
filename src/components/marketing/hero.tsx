"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, ShieldCheck, Clock3, FileCheck2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/marketing/marquee";
import { TIERS, site } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { eur } from "@/lib/utils";

const featured = TIERS[1]!;

export function Hero() {
  const { t, locale } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 140, damping: 18 });

  function move(e: React.MouseEvent<HTMLDivElement>) {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <section className="grain relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_8%,rgb(180_69_31/.10),transparent_46%),radial-gradient(circle_at_88%_88%,rgb(14_107_79/.10),transparent_46%)]" />
      <div className="container-x grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.06fr_.94fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Badge><span className="size-1.5 rounded-full bg-clay" />{t("hero.badge")}</Badge>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.06 }} className="mt-5 text-[clamp(2.3rem,6.2vw,4.15rem)] font-extrabold">
            {t("hero.t1")}
            <span className="relative mx-2 inline-block whitespace-nowrap text-clay">
              {t("hero.t2")}
              <svg viewBox="0 0 300 14" className="absolute -bottom-1.5 left-0 w-full" aria-hidden="true">
                <path d="M2 10C60 3 140 3 298 8" className="fill-none stroke-gold" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            <br className="hidden sm:block" />
            {t("hero.t3")}
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.14 }} className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-ink/70">
            {t("hero.sub")}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href={`/${locale}/richiesta`}>{t("hero.c1")} <ArrowRight className="size-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link href={`/${locale}/costi`}>{t("hero.c2")}</Link></Button>
          </motion.div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-semibold text-ink/60">
            <li className="flex items-center gap-1.5"><ShieldCheck className="size-4 text-jade" />{t("hero.p1")}</li>
            <li className="flex items-center gap-1.5"><Clock3 className="size-4 text-jade" />{t("hero.p2")}</li>
            <li className="flex items-center gap-1.5"><FileCheck2 className="size-4 text-jade" />{t("hero.p3")}</li>
          </ul>
        </div>

        <div ref={ref} onMouseMove={move} onMouseLeave={() => { mx.set(0); my.set(0); }} className="[perspective:1400px]">
          <motion.div style={{ rotateX: rx, rotateY: ry }} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative mx-auto w-full max-w-[400px] rounded-xl bg-ink p-6 text-bone shadow-deep [transform-style:preserve-3d]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-bone/40">{t("hero.kicker")}</p>
                <p className="mt-1 font-display text-[46px] font-extrabold leading-none tracking-[-0.04em]">{eur(featured.allInEur)}</p>
              </div>
              <span className="rounded-full bg-clay px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider">{t("hero.badgeCard")}</span>
            </div>
            <p className="mt-3 text-[13.5px] text-bone/65">{featured.title}</p>
            <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[12.5px]">
              <div className="flex justify-between"><dt className="text-bone/50">{t("hero.gov")}</dt><dd className="font-semibold">${featured.govUsd}</dd></div>
              <div className="flex justify-between"><dt className="text-bone/50">{t("hero.studio")}</dt><dd className="font-semibold">{eur(site.studioFeeEur)}</dd></div>
              <div className="flex justify-between"><dt className="text-bone/50">{t("hero.stay")}</dt><dd className="font-semibold">{featured.stay}</dd></div>
            </dl>
            <div className="mt-5 rounded-md bg-bone/5 p-3">
              <p className="font-mono text-[10px] leading-relaxed tracking-[0.16em] text-bone/35">
                IP&lt;&lt;IND&lt;VISTO&lt;E-VISA&lt;ITALIA<br />{featured.id.toUpperCase().replaceAll("-", "&lt;")}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
              </p>
            </div>
            <Button asChild className="mt-5 w-full"><Link href={`/${locale}/richiesta`}>{t("hero.cardCta")}</Link></Button>
            <p className="mt-3 text-center text-[11px] text-bone/35">{t("hero.cardNote")}</p>
          </motion.div>
        </div>
      </div>

      <Marquee items={[t("hero.p1"), t("hero.p2"), t("hero.p3"), t("air.title"), t("stats.3")]} />
    </section>
  );
}