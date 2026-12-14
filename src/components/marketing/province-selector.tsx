"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { PROVINCES } from "@/lib/provinces";

export function ProvinceSelector() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return PROVINCES.slice(0, 12);
    return PROVINCES.filter((p) => `${p.name} ${p.sigla} ${p.region}`.toLowerCase().includes(s)).slice(0, 24);
  }, [q]);

  return (
    <section className="border-y border-line bg-white/50 py-20">
      <div className="container-x">
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">Tutte le 107 province</p>
        <h2 className="max-w-2xl text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">Parti dalla tua provincia</h2>
        <p className="mt-3 max-w-2xl text-[14px] text-ink/60">Aeroporti di partenza, distanze e sede consolare competente.</p>

        <div className="relative mt-7 max-w-lg">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink/35" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Cerca provincia, sigla o regione…"
            className="h-12 w-full rounded-full border border-line bg-white pl-10 pr-4 text-[14px] outline-none focus:border-clay"
            aria-label="Cerca provincia"
          />
        </div>

        <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <Link key={p.slug} href={`/visto-india/${p.slug}`} className="group flex items-center justify-between rounded-md border border-line bg-bone px-4 py-3 transition-colors hover:border-clay/40">
              <span>
                <span className="block text-[13.5px] font-bold">{p.name} <span className="text-ink/40">({p.sigla})</span></span>
                <span className="block text-[11.5px] text-ink/50">{p.region} · voli via {p.iata} · {p.office}</span>
              </span>
              <span className="text-clay opacity-0 transition-opacity group-hover:opacity-100">→</span>
            </Link>
          ))}
        </div>
        {list.length === 0 && <p className="mt-6 text-[13.5px] text-ink/55">Nessuna provincia trovata.</p>}
      </div>
    </section>
  );
}