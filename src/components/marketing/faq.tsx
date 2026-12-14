import { Accordion, AccordionItem } from "@/components/ui/accordion";

export const FAQS = [
  ["Posso richiedere il visto dall'Italia?", "Sì, se hai un passaporto di un paese ammesso all'e-Visa. Serve permesso di soggiorno o cedolino valido se non sei cittadino UE."],
  ["Quanto costa davvero?", "Tassa governativa da 10 a 80 dollari secondo la categoria, più 49 euro di assistenza fissa. Il totale è sempre mostrato prima del pagamento, in euro."],
  ["Perché 49 euro se posso farlo da solo?", "Perché il portale ufficiale rifiuta carte europee e blocca la pratica dopo tre tentativi. Noi paghiamo in euro e ricontrolliamo i file prima dell'invio."],
  ["In quanto tempo arriva?", "La media è 24–72 ore. Consigliamo 3–5 giorni di margine: il governo non vende corsie rapide."],
  ["Ho origini pakistane, posso usare l'e-Visa?", "No. La sezione 14 del Foreigners Act 1946 esclude fino ai nonni: serve visto cartaceo su appuntamento a Roma o Milano."],
  ["Cosa succede se mi rifiutano?", "La tassa governativa non torna, la nostra assistenza sì: se il rifiuto dipende da un nostro errore rimborsiamo i 49 euro."],
] as const;

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section id="faq" className="container-x max-w-3xl py-20">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">Domande frequenti</p>
      <h2 className="text-[clamp(1.7rem,3.4vw,2.5rem)] font-extrabold">Le risposte che cercavi</h2>
      <div className="mt-8">
        <Accordion type="single" collapsible>
          {FAQS.map(([q, a], i) => (
            <AccordionItem key={q} value={`f${i}`} q={q} a={a} />
          ))}
        </Accordion>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}