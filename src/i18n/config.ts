export const LOCALES = ["it", "en", "hi", "pa", "ur"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "it";

export const RTL: ReadonlySet<Locale> = new Set(["ur"]);

export const LOCALE_LABEL: Record<Locale, string> = {
  it: "Italiano", en: "English", hi: "हिंदी", pa: "ਪੰਜਾਬੀ", ur: "اردو",
};

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);