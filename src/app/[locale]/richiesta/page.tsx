import { Suspense } from "react";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { RequestForm } from "@/components/request/request-form";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDict(locale);
  return { title: d["form.title"], description: d["form.sub"] };
}

export default async function RequestPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const d = getDict(locale);
  return (
    <>
      <SiteHeader />
      <main className="container-x py-10">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-clay">{d["form.kicker"]}</p>
          <h1 className="text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold">{d["form.title"]}</h1>
          <p className="mt-3 text-[15px] text-ink/65">{d["form.sub"]}</p>
        </div>
        <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-bone-2" />}>
          <RequestForm />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}