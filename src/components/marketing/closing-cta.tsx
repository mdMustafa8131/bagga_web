import Link from "next/link";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

export function ClosingCta() {
  return (
    <section className="container-x py-20">
      <div className="grain relative overflow-hidden rounded-xl bg-ink px-6 py-14 text-center text-bone md:px-16">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgb(180_69_31/.35),transparent_60%)]" />
        <h2 className="mx-auto max-w-2xl text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold">Partiamo da qui</h2>
        <p className="mx-auto mt-3 max-w-lg text-[15px] text-bone/65">
          Due minuti per il modulo, poi pensiamo a tutto noi. Se preferisci scrivere, siamo su WhatsApp.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg"><Link href="/richiesta">Avvia la pratica</Link></Button>
          <Button asChild size="lg" variant="outline" className="border-white/25 text-bone hover:border-clay hover:text-clay">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">Scrivici su WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
}