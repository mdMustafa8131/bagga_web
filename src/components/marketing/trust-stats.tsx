const STATS = [
  ["24–72h", "Rilascio tipico"],
  ["99%+", "Pratiche accettate"],
  ["31+5", "Aeroporti e porti"],
  ["6", "Lingue assistite"],
] as const;

export function TrustStats() {
  return (
    <section className="border-y border-line bg-ink py-10 text-bone">
      <div className="container-x grid grid-cols-2 gap-6 sm:grid-cols-4">
        {STATS.map(([n, l]) => (
          <div key={l} className="text-center">
            <p className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold leading-none">{n}</p>
            <p className="mt-1.5 text-[12px] text-bone/50">{l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}