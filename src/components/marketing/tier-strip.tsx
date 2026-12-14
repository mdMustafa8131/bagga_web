import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TIERS, site } from "@/config/site";
import { eur } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function TierStrip() {
  return (
    <section className="container-x py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">Sette categorie</p>
          <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">Scegli la durata giusta</h2>
        </div>
        <p className="max-w-sm text-[14px] text-ink/60">
          La tassa governativa è fissa per categoria. La nostra assistenza è sempre {eur(site.studioFeeEur)} e include verifica documentale completa.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TIERS.map((t) => (
          <Link
            key={t.id}
            href={`/richiesta?tier=${t.id}`}
            className={cn(
              "group relative flex flex-col justify-between rounded-lg border border-line bg-white/60 p-5 transition-all duration-200 hover:-translate-y-1 hover:border-clay/40 hover:shadow-lift",
              t.badge && "border-clay/40 bg-clay/4",
            )}
          >
            {t.badge && (
              <span className="absolute -top-2.5 left-5 rounded-full bg-clay px-2 py-0.5 text-[9.5px] font-extrabold uppercase tracking-wider text-bone">
                {t.badge}
              </span>
            )}
            <div>
              <p className="text-[14.5px] font-bold leading-snug">{t.title}</p>
              <p className="mt-1.5 text-[12px] text-ink/50">{t.stay} · {t.entries}</p>
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="font-display text-[26px] font-extrabold leading-none">{eur(t.allInEur)}</p>
                <p className="mt-1 text-[10.5px] text-ink/45">gov. ${t.govUsd} + {eur(site.studioFeeEur)}</p>
              </div>
              <ArrowUpRight className="size-4 text-ink/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-clay" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}