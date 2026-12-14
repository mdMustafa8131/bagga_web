const STEPS = [
  ["01", "Ci mandi i documenti", "Foto e passaporto: li controlliamo prima che partano, non dopo."],
  ["02", "Revisione riga per riga", "Nome, MRZ, date e sezione 14. Gli errori che fanno respingere li togliamo qui."],
  ["03", "Presentiamo la domanda", "Carichiamo tutto sul portale ufficiale e paghiamo la tassa per te."],
  ["04", "Ricevi ETA e carta di arrivo", "Il PDF approvato arriva via email. Compiliamo anche la e-Arrival Card."],
] as const;

export function HowItWorks() {
  return (
    <section className="container-x py-20">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">Come funziona</p>
      <h2 className="max-w-xl text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">Quattro passaggi, uno studio dietro</h2>
      <div className="mt-10 grid gap-px overflow-hidden rounded-lg bg-line sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map(([n, t, d]) => (
          <div key={n} className="bg-bone p-6">
            <p className="font-display text-[13px] font-extrabold text-clay">{n}</p>
            <h3 className="mt-3 text-[15.5px] font-bold leading-snug">{t}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-ink/60">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}