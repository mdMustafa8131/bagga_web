"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone, Globe } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { LOCALES, LOCALE_LABEL, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

type Leaf = { label: string; href: string; items?: undefined };
type Group = { label: string; items: { href: string; label: string; note: string }[]; href?: undefined };
type NavItem = Leaf | Group;

export function SiteHeader() {
  const { t, locale } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const path = pathname.replace(/^\/[a-z]{2}/, "") || "/";
  const href = (p: string) => `/${locale}${p === "/" ? "" : p}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const NAV: NavItem[] = [
    { label: t("nav.visas"), items: [
      { href: "/visto-india", label: t("nav.s1"), note: t("nav.s1n") },
      { href: "/visto-affari", label: t("nav.s2"), note: t("nav.s2n") },
      { href: "/residenti-extra-ue", label: t("nav.s3"), note: t("nav.s3n") },
    ]},
    { label: t("nav.tools"), href: "/strumenti/foto-51x51" },
    { label: t("nav.costs"), href: "/costi" },
    { label: t("nav.faq"), href: "/faq" },
    { label: t("nav.about"), href: "/chi-siamo" },
  ];

  return (
    <>
      <div className="border-b border-white/10 bg-ink text-bone">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[12px]">
          <p className="truncate opacity-80">{t("topbar.text")}</p>
          <a href={`tel:${site.phoneRaw}`} className="hidden shrink-0 items-center gap-1.5 font-semibold hover:text-clay sm:flex">
            <Phone className="size-3.5" /> {site.phone}
          </a>
        </div>
      </div>

      <header className={cn("sticky top-0 z-50 border-b transition-all duration-300", scrolled ? "border-line bg-bone/85 backdrop-blur-xl" : "border-transparent bg-bone")}>
        <div className="container-x flex h-[68px] items-center gap-3">
          <Link href={href("/")} aria-label={site.brand} className="shrink-0"><Logo /></Link>

          <nav aria-label="Main" className="ml-6 hidden items-center gap-1 lg:flex">
            {NAV.map((item) =>
              item.items ? (
                <div key={item.label} className="group relative">
                  <button type="button" className="flex items-center gap-1 rounded-md px-3 py-2 text-[14.5px] font-semibold hover:bg-bone-2">
                    {item.label} <ChevronDown className="size-3.5 opacity-50" />
                  </button>
                  <div className="invisible absolute left-0 top-full w-72 translate-y-1 rounded-lg border border-line bg-white p-2 opacity-0 shadow-deep transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.items.map((s) => (
                      <Link key={s.href} href={href(s.href)} className="block rounded-md px-3 py-2.5 hover:bg-bone-2">
                        <span className="block text-[14px] font-bold">{s.label}</span>
                        <span className="block text-[12px] text-ink/55">{s.note}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link key={item.href} href={href(item.href)} className="rounded-md px-3 py-2 text-[14.5px] font-semibold hover:bg-bone-2">{item.label}</Link>
              ),
            )}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <div className="group relative hidden md:block">
              <button type="button" className="flex items-center gap-1 rounded-md border border-line px-2.5 py-2 text-[12.5px] font-bold hover:border-clay" aria-label="Language">
                <Globe className="size-3.5" />{locale.toUpperCase()}
              </button>
              <div className="invisible absolute end-0 top-full w-40 rounded-lg border border-line bg-white p-1.5 opacity-0 shadow-deep group-hover:visible group-hover:opacity-100">
                {LOCALES.map((l: Locale) => (
                  <Link key={l} href={`/${l}${path}`} className={cn("block rounded px-2.5 py-1.5 text-[13px] hover:bg-bone-2", l === locale && "bg-bone-2 font-bold")}>
                    {LOCALE_LABEL[l]}
                  </Link>
                ))}
              </div>
            </div>
            <Button asChild size="sm" className="hidden sm:inline-flex"><Link href={href("/richiesta")}>{t("nav.cta")}</Link></Button>
            <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-md hover:bg-bone-2 lg:hidden" aria-label={t("nav.open")}>
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>

      <div className={cn("fixed inset-0 z-[60] lg:hidden", open ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-ink/45 backdrop-blur-sm transition-opacity", open ? "opacity-100" : "opacity-0")} />
        <div className={cn("absolute inset-y-0 end-0 flex w-[86%] max-w-sm flex-col bg-bone shadow-deep transition-transform duration-300", open ? "translate-x-0" : "translate-x-full")}>
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <Logo />
            <button type="button" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-md hover:bg-bone-2" aria-label={t("nav.close")}><X className="size-5" /></button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4">
            {NAV.map((item) =>
              item.items ? (
                <div key={item.label} className="mb-1">
                  <p className="px-3 py-2 text-[11px] font-bold uppercase tracking-widest text-ink/40">{item.label}</p>
                  {item.items.map((s) => (
                    <Link key={s.href} href={href(s.href)} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 text-[15px] font-semibold hover:bg-bone-2">{s.label}</Link>
                  ))}
                </div>
              ) : (
                <Link key={item.href} href={href(item.href)} onClick={() => setOpen(false)} className="block rounded-md px-3 py-3 text-[15px] font-semibold hover:bg-bone-2">{item.label}</Link>
              ),
            )}
            <div className="mt-4 border-t border-line pt-3">
              <p className="px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-ink/40">Language</p>
              <div className="flex flex-wrap gap-1.5 px-2 pt-1">
                {LOCALES.map((l: Locale) => (
                  <Link key={l} href={`/${l}${path}`} onClick={() => setOpen(false)} className={cn("rounded-full border border-line px-3 py-1 text-[12px] font-bold", l === locale && "border-clay text-clay")}>
                    {LOCALE_LABEL[l]}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
          <div className="border-t border-line p-4">
            <Button asChild className="w-full" size="lg"><Link href={href("/richiesta")} onClick={() => setOpen(false)}>{t("nav.cta")}</Link></Button>
          </div>
        </div>
      </div>
    </>
  );
}