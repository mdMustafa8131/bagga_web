import Link from "next/link";
import { Check, AlertTriangle } from "lucide-react";

const DOCS = [
  "Passaporto con almeno 6 mesi di validità dall'arrivo e 2 pagine libere",
  "Fototessera quadrata 51×51 mm, sfondo bianco, senza occhiali",
  "Passaporto in PDF a pagina singola, tra 10 e 300 KB, righe MRZ nitide",
  "Volo di andata e ritorno e indirizzo di soggiorno in India",
];

export function Documents() {
  return (
    <section className="border-y border-line bg-white/50 py-20">
      <div className="container-x grid gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">Checklist</p>
          <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">Cosa ci serve da te</h2>
          <ul className="mt-6 space-y-3">
            {DOCS.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/75">
                <Check className="mt-0.5 size-4 shrink-0 text-jade" />{d}
              </li>
            ))}
          </ul>
          <Link href="/strumenti/foto-51x51" className="mt-6 inline-block text-[13.5px] font-bold text-clay underline underline-offset-4">
            Converti la foto 35×45 mm in 51×51 mm gratis
          </Link>
        </div>
        <div className="rounded-lg border border-amber-300/60 bg-amber-50 p-6">
          <p className="flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-wider text-amber-900">
            <AlertTriangle className="size-4" />Obbligatorio da ottobre 2025
          </p>
          <h3 className="mt-3 text-[17px] font-bold leading-snug text-amber-950">e-Arrival Card entro 72 ore dal volo</h3>
          <p className="mt-2 text-[13.5px] leading-relaxed text-amber-900/80">
            La dichiarazione digitale è gratuita ma obbligatoria. La compiliamo per te insieme alla pratica, senza costi aggiuntivi.
          </p>
        </div>
      </div>
    </section>
  );
}