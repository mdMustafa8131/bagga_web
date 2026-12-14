import { NextResponse } from "next/server";
import { orderSchema } from "@/lib/schemas/order";
import { tierById, site } from "@/config/site";
import { createOrder, newReference, saveFiles } from "@/lib/order-store";


export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ success: false, error: "Payload non leggibile." }, { status: 400 });
  }

  if (String(form.get("website") ?? "").length > 0) {
    return NextResponse.json({ success: false, error: "Honeypot attivo." }, { status: 400 });
  }

  const parsed = orderSchema.safeParse({
    tier: form.get("tier"),
    passportOk: form.get("passportOk") === "true",
    residenceOk: form.get("residenceOk") === "true",
    pakLineage: form.get("pakLineage"),
    port: form.get("port"),
    photoOk: form.get("photoOk") === "true",
    mrzOk: form.get("mrzOk") === "true",
    ticketOk: form.get("ticketOk") === "true",
    name: form.get("name"),
    email: form.get("email"),
    phone: form.get("phone"),
    travelDate: form.get("travelDate"),
    notes: form.get("notes") || undefined,
    website: form.get("website") || undefined,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Dati non validi.", issues: parsed.error.flatten().fieldErrors },
      { status: 422 },
    );
  }

  const data = parsed.data;
  const tier = tierById(data.tier);
  if (!tier) return NextResponse.json({ success: false, error: "Categoria sconosciuta." }, { status: 422 });

  const reference = newReference();
  const studioCents = site.studioFeeEur * 100;
  const amountCents = tier.allInEur * 100;

  const photo = form.get("photo");
  const passport = form.get("passport");
  const paths = await saveFiles(reference, {
    photo: photo instanceof File && photo.size > 0 ? photo : undefined,
    passport: passport instanceof File && passport.size > 0 ? passport : undefined,
  });

  await createOrder({
    reference,
    tier: tier.id,
    govUsd: tier.govUsd,
    studioCents,
    amountCents,
    applicantName: data.name,
    email: data.email,
    phone: data.phone,
    travelDate: data.travelDate,
    port: data.port,
    pakLineage: data.pakLineage,
    notes: data.notes,
    ...paths,
  });

  return NextResponse.json({
    success: true,
    mode: "stub",
    reference,
    amountEur: amountCents / 100,
    message: "Pratica registrata. Il pagamento sarÃ  attivato a breve.",
  });
}
