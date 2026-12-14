"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export function MobileCta() {
  const { t, locale } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className={cn("fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bone/95 p-3 backdrop-blur-xl transition-transform duration-300 sm:hidden", show ? "translate-y-0" : "translate-y-full")}>
      <Button asChild className="w-full" size="lg"><Link href={`/${locale}/richiesta`}>{t("nav.cta")}</Link></Button>
    </div>
  );
}