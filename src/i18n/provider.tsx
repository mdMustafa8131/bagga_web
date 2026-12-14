"use client";
import { createContext, useContext, useMemo } from "react";
import type { Dict } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

type Ctx = { locale: Locale; t: (k: keyof Dict, vars?: Record<string, string>) => string };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ locale, dict, children }: { locale: Locale; dict: Dict; children: React.ReactNode }) {
  const value = useMemo<Ctx>(
    () => ({
      locale,
      t: (k, vars) => {
        let s = dict[k] ?? String(k);
        if (vars) for (const [n, v] of Object.entries(vars)) s = s.replaceAll(`{${n}}`, v);
        return s;
      },
    }),
    [locale, dict],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n fuori dal provider");
  return c;
}