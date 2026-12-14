import { AIRPORT_TAGS } from "@/lib/ports";

export function Airports() {
  return (
    <section className="container-x py-20">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">Frontiere</p>
      <h2 className="max-w-2xl text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">Ingresso solo da 31 aeroporti e 5 porti</h2>
      <p className="mt-3 max-w-2xl text-[14px] text-ink/60">
        L&apos;e-Visa non vale alle frontiere terrestri. L&apos;uscita invece è libera da qualsiasi valico autorizzato.
      </p>
      <div className="mt-8 flex flex-wrap gap-1.5">
        {AIRPORT_TAGS.map((t) => (
          <span key={t} className="rounded-md border border-line bg-white/70 px-2.5 py-1 font-mono text-[12px] font-bold text-ink/70">{t}</span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {["Cochin", "Mormugao", "New Mangalore", "Mumbai", "Chennai"].map((p) => (
          <span key={p} className="rounded-md border border-jade/30 bg-jade/6 px-2.5 py-1 text-[12px] font-semibold text-jade">Porto · {p}</span>
        ))}
      </div>
    </section>
  );
}