import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, Inter_Tight } from "next/font/google";
import { Toaster } from "sonner";
import { site } from "@/config/site";
import { LOCALES, RTL, isLocale, type Locale } from "@/i18n/config";
import { getDict } from "@/i18n/dictionaries";
import { I18nProvider } from "@/i18n/provider";
import "../globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap", weight: ["400","500","600","700","800"] });
const body = Inter_Tight({ subsets: ["latin"], variable: "--font-intertight", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#12100E", width: "device-width", initialScale: 1 };

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const dict = getDict(l);

  return (
    <html lang={l} dir={RTL.has(l) ? "rtl" : "ltr"} className={`${display.variable} ${body.variable}`}>
      <body className="min-h-dvh antialiased">
        <I18nProvider locale={l} dict={dict}>
          {children}
          <Toaster richColors position="top-center" closeButton />
        </I18nProvider>
      </body>
    </html>
  );
}