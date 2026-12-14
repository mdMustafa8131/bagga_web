import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: getDict(locale)["status.title"] };
}

export default async function StatusPage({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<{ ref?: string }> }) {
  const [{ locale }, { ref }] = await Promise.all([params, searchParams]);
  const d = getDict(locale);
  return (
    <>
      <SiteHeader />
      <main className="container-x max-w-xl py-16">
        <h1 className="text-3xl font-extrabold">{d["status.title"]}</h1>
        <form className="mt-6 flex gap-2" action={`/${locale}/stato`} method="get">
          <input name="ref" defaultValue={ref ?? ""} placeholder="IP-XXXXXXXX" className="h-11 flex-1 rounded-md border border-line bg-white px-3 font-mono text-[14px] outline-none focus:border-clay" />
          <button className="h-11 rounded-full bg-ink px-5 text-[14px] font-semibold text-bone">{d["status.search"]}</button>
        </form>
        {ref && <p className="mt-6 rounded-md border border-line bg-white/60 p-4 font-mono text-[13.5px]">{ref}</p>}
      </main>
      <SiteFooter />
    </>
  );
}