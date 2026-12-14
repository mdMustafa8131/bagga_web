export const site = {
  brand: "IndiPass",
  brandLegal: "IndiPass S.R.L.",
  domain: "indipass.it",
  locale: "it-IT",
  phone: "+39 327 000 0000",
  phoneRaw: "+393270000000",
  email: "ciao@indipass.it",
  address: "Via Piemonte 121, 00187 Roma",
  vat: "IT00000000000",
  studioFeeEur: 49,
  whatsapp: "https://wa.me/393270000000",
} as const;

export type TierId =
  | "tourist-30-low" | "tourist-30-peak" | "tourist-1yr" | "tourist-5yr"
  | "business-1yr" | "medical-60d" | "assistance-only";

export type Tier = {
  id: TierId; govUsd: number; govEur: number; allInEur: number;
  title: string; stay: string; entries: string; badge?: string; category: "tourist" | "business" | "medical" | "assistance";
};

export const TIERS: readonly Tier[] = [
  { id: "tourist-30-low", govUsd: 10, govEur: 9.5, allInEur: 59, title: "Turistico 30 giorni (apr–giu)", stay: "30 giorni dall'arrivo", entries: "Doppio ingresso", category: "tourist" },
  { id: "tourist-30-peak", govUsd: 25, govEur: 23, allInEur: 72, title: "Turistico 30 giorni (lug–mar)", stay: "30 giorni dall'arrivo", entries: "Doppio ingresso", badge: "Più scelto", category: "tourist" },
  { id: "tourist-1yr", govUsd: 40, govEur: 37, allInEur: 86, title: "Turistico 1 anno", stay: "90 giorni per visita", entries: "Ingressi multipli", category: "tourist" },
  { id: "tourist-5yr", govUsd: 80, govEur: 74, allInEur: 123, title: "Turistico 5 anni", stay: "90 giorni per visita · 180/anno", entries: "Ingressi multipli", category: "tourist" },
  { id: "business-1yr", govUsd: 80, govEur: 74, allInEur: 123, title: "Affari 1 anno", stay: "180 giorni per visita", entries: "Ingressi multipli", category: "business" },
  { id: "medical-60d", govUsd: 80, govEur: 74, allInEur: 123, title: "Medico 60 giorni", stay: "60 giorni dall'arrivo", entries: "Triplo ingresso", category: "medical" },
  { id: "assistance-only", govUsd: 0, govEur: 0, allInEur: 49, title: "Solo assistenza", stay: "Verifica documenti + e-Arrival", entries: "—", category: "assistance" },
] as const;

export const tierById = (id: string): Tier | undefined => TIERS.find((t) => t.id === id);