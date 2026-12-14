"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { AlertTriangle, ArrowLeft, ArrowRight, Loader2, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stepper } from "@/components/request/stepper";
import { SummaryPanel } from "@/components/request/summary-panel";
import { orderSchema, STEP_FIELDS, type OrderInput } from "@/lib/schemas/order";
import { preparePhoto, checkPassport, type MediaResult } from "@/lib/media";
import { PORTS } from "@/lib/ports";
import { TIERS, site } from "@/config/site";
import { useI18n } from "@/i18n/provider";
import { cn, eur } from "@/lib/utils";

const inputCls = "h-11 w-full rounded-md border border-line bg-white px-3 text-[14px] outline-none focus:border-clay";

export function RequestForm() {
  const { t, locale } = useI18n();
  const params = useSearchParams();
  const initialTier = params.get("tier") ?? "tourist-30-peak";
  const [step, setStep] = useState(0);
  const [photo, setPhoto] = useState<MediaResult | null>(null);
  const [passport, setPassport] = useState<MediaResult | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState<{ reference: string; amountEur: number } | null>(null);

  const form = useForm<OrderInput>({
    resolver: zodResolver(orderSchema),
    mode: "onTouched",
    defaultValues: {
      tier: initialTier as OrderInput["tier"], pakLineage: "no", port: "",
      passportOk: undefined as unknown as true, residenceOk: undefined as unknown as true,
      photoOk: undefined as unknown as true, mrzOk: undefined as unknown as true, ticketOk: undefined as unknown as true,
      name: "", email: "", phone: "", travelDate: "", notes: "", website: "",
    },
  });

  const tier = form.watch("tier");
  const travelDate = form.watch("travelDate");
  const pakLineage = form.watch("pakLineage");
  const err = form.formState.errors;

  async function next() {
    if (await form.trigger(STEP_FIELDS[step] as never, { shouldFocus: true })) setStep((s) => Math.min(s + 1, 3));
  }

  async function submit(values: OrderInput) {
    setSending(true);
    try {
      const fd = new FormData();
      for (const [k, v] of Object.entries(values)) if (v !== undefined) fd.append(k, String(v));
      if (photo?.ok) fd.append("photo", photo.file);
      if (passport?.ok) fd.append("passport", passport.file);
      const res = await fetch("/api/orders", { method: "POST", body: fd });
      const json = (await res.json()) as { success: boolean; reference?: string; amountEur?: number; error?: string };
      if (!res.ok || !json.success) throw new Error(json.error ?? "Error");
      setDone({ reference: json.reference!, amountEur: json.amountEur ?? 0 });
      toast.success(t("form.done"));
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Network");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-lg border border-jade/30 bg-jade/6 p-7 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-jade">{t("form.done")}</p>
        <p className="mt-3 font-mono text-2xl font-bold">{done.reference}</p>
        <p className="mt-3 text-[14px] text-ink/70">{eur(done.amountEur)} · {t("form.doneNote")}</p>
        <Button asChild className="mt-5" variant="ink"><Link href={`/${locale}/stato?ref=${done.reference}`}>{t("form.check")}</Link></Button>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
      <form onSubmit={form.handleSubmit(submit)} noValidate>
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" {...form.register("website")} />
        <Stepper current={step} onGo={(i) => i < step && setStep(i)} />

        {step === 0 && (
          <fieldset>
            <legend className="mb-4 text-[15px] font-bold">{t("form.q1")}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {TIERS.map((x) => (
                <label key={x.id} className={cn("cursor-pointer rounded-md border p-3.5 transition-colors", tier === x.id ? "border-clay bg-clay/5" : "border-line bg-white/60 hover:border-ink/25")}>
                  <input type="radio" value={x.id} className="sr-only" {...form.register("tier")} />
                  <span className="block text-[13.5px] font-bold leading-snug">{x.title}</span>
                  <span className="mt-1 block text-[11.5px] text-ink/50">{x.stay}</span>
                  <span className="mt-2 block text-[13px] font-extrabold text-clay">{eur(x.allInEur)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset className="space-y-3">
            <legend className="mb-4 text-[15px] font-bold">{t("form.q2")}</legend>
            {(["c1", "c2"] as const).map((c) => (
              <label key={c} className="flex cursor-pointer items-start gap-2.5 rounded-md border border-line bg-white/60 p-3 text-[13.5px]">
                <input type="checkbox" className="mt-0.5 size-4 accent-clay" {...form.register(c === "c1" ? "passportOk" : "residenceOk")} />
                <span>{t(`form.${c}`)}</span>
              </label>
            ))}
            {(err.passportOk || err.residenceOk) && <p className="text-[12px] font-semibold text-red-700">{t("form.c1")}</p>}

            <div className="rounded-md border border-line bg-white/60 p-3">
              <p className="mb-2 text-[12.5px] font-bold">{t("form.pak")}</p>
              <div className="flex flex-wrap gap-3 text-[12.5px]">
                <label className="flex items-center gap-1.5"><input type="radio" value="no" className="accent-clay" {...form.register("pakLineage")} />{t("form.no")}</label>
                <label className="flex items-center gap-1.5"><input type="radio" value="yes" className="accent-clay" {...form.register("pakLineage")} />{t("form.yes")}</label>
              </div>
              {pakLineage === "yes" && (
                <p className="mt-2 flex items-start gap-1.5 rounded bg-amber-100/70 p-2.5 text-[11.5px] leading-snug text-amber-900">
                  <AlertTriangle className="mt-px size-3.5 shrink-0" />{t("form.pakWarn")}
                </p>
              )}
            </div>

            <label className="block">
              <span className="mb-1 block text-[12.5px] font-bold">{t("form.port")}</span>
              <select className={inputCls} {...form.register("port")}>
                <option value="">{t("form.select")}</option>
                {PORTS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
              {err.port && <span className="mt-1 block text-[11.5px] font-semibold text-red-700">{err.port.message}</span>}
            </label>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="space-y-3">
            <legend className="mb-4 text-[15px] font-bold">{t("form.q3")}</legend>
            {(["c3", "c4", "c5"] as const).map((c) => (
              <label key={c} className="flex cursor-pointer items-start gap-2.5 rounded-md border border-line bg-white/60 p-3 text-[13.5px]">
                <input type="checkbox" className="mt-0.5 size-4 accent-clay" {...form.register(c === "c3" ? "photoOk" : c === "c4" ? "mrzOk" : "ticketOk")} />
                <span>{t(`form.${c}`)}</span>
              </label>
            ))}
            <div className="grid gap-2 sm:grid-cols-2">
              <label className="rounded-md border border-dashed border-line bg-white/60 p-3 text-[12px]">
                <span className="flex items-center gap-1.5 font-bold"><Paperclip className="size-3.5" />{t("form.photo")}</span>
                <input type="file" accept="image/jpeg,image/png,image/webp" className="mt-2 w-full text-[11px]" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setPhoto(await preparePhoto(f)); }} />
                {photo && <span className={cn("mt-1.5 block text-[11px]", photo.ok ? "text-jade" : "text-red-700")}>{photo.note}</span>}
                {photo?.ok && photo.preview && <img src={photo.preview} alt="" className="mt-2 size-16 rounded border border-line object-cover" />}
              </label>
              <label className="rounded-md border border-dashed border-line bg-white/60 p-3 text-[12px]">
                <span className="flex items-center gap-1.5 font-bold"><Paperclip className="size-3.5" />{t("form.passport")}</span>
                <input type="file" accept="application/pdf,image/jpeg,image/png,image/webp" className="mt-2 w-full text-[11px]" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setPassport(await checkPassport(f)); }} />
                {passport && <span className={cn("mt-1.5 block text-[11px]", passport.ok ? "text-jade" : "text-red-700")}>{passport.note}</span>}
              </label>
            </div>
            <p className="text-[11.5px] text-ink/45">{t("form.filesNote")}</p>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset className="space-y-3">
            <legend className="mb-4 text-[15px] font-bold">{t("form.q4")}</legend>
            {([["name", "form.name", "Mario Rossi", "text"], ["email", "form.email", "nome@esempio.it", "email"], ["phone", "form.phone", "+39 320 1234567", "tel"], ["travelDate", "form.date", "", "date"]] as const).map(([f, k, ph, type]) => (
              <label key={f} className="block">
                <span className="mb-1 block text-[12.5px] font-bold">{t(k)}</span>
                <input type={type} placeholder={ph} className={inputCls} {...form.register(f)} />
                {err[f] && <span className="mt-1 block text-[11.5px] font-semibold text-red-700">{err[f]?.message}</span>}
              </label>
            ))}
            <label className="block">
              <span className="mb-1 block text-[12.5px] font-bold">{t("form.notes")}</span>
              <textarea rows={3} className="w-full rounded-md border border-line bg-white p-3 text-[14px] outline-none focus:border-clay" {...form.register("notes")} />
            </label>
            <p className="text-[11.5px] text-ink/45">{t("form.legal")}</p>
          </fieldset>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {step > 0 && <Button type="button" variant="outline" onClick={() => setStep((s) => s - 1)}><ArrowLeft className="size-4" /> {t("form.back")}</Button>}
          {step < 3 ? (
            <Button type="button" onClick={next}>{t("form.next")} <ArrowRight className="size-4" /></Button>
          ) : (
            <Button type="submit" disabled={sending}>{sending ? <><Loader2 className="size-4 animate-spin" /> {t("form.sending")}</> : `${t("form.pay")} (${eur(TIERS.find((x) => x.id === tier)?.allInEur ?? 0)})`}</Button>
          )}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="ms-auto self-center text-[12.5px] font-semibold text-ink/55 underline underline-offset-4 hover:text-clay">{t("form.wa")}</a>
        </div>
      </form>

      <div className="lg:sticky lg:top-24 lg:self-start">
        <SummaryPanel tier={tier} travelDate={travelDate} />
      </div>
    </div>
  );
}