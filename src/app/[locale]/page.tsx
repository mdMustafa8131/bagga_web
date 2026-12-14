import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/marketing/hero";
import { TierStrip, TrustStats, HowItWorks, Documents, Airports, ProvinceSelector, Faq, ClosingCta } from "@/components/marketing/sections";
import { MobileCta } from "@/components/marketing/mobile-cta";
import { site, TIERS } from "@/config/site";
import { LOCALES, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDict(locale);
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return {
    title: `${d["meta.homeTitle"]} | ${site.brand}`,
    description: d["meta.homeDesc"],
    alternates: {
      canonical: `${base}/${locale}`,
      languages: Object.fromEntries(LOCALES.map((l) => [l, `${base}/${l}`])),
    },
  };
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfessionalService", name: site.brandLegal, telephone: site.phone, vatID: site.vat, areaServed: { "@type": "Country", name: "Italia" } },
      { "@type": "Service", name: site.brand, offers: TIERS.map((t) => ({ "@type": "Offer", name: t.title, price: t.allInEur.toFixed(2), priceCurrency: "EUR" })) },
    ],
  };
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <TrustStats />
        <TierStrip />
        <HowItWorks />
        <Documents />
        <Airports />
        <ProvinceSelector />
        <Faq />
        <ClosingCta />
      </main>
      <SiteFooter />
      <MobileCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}