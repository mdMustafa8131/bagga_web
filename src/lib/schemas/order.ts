import { z } from "zod";
import { TIERS } from "@/config/site";

const tierIds = TIERS.map((t) => t.id) as [string, ...string[]];

export const stepTier = z.object({ tier: z.enum(tierIds) });

export const stepScreening = z.object({
  passportOk: z.literal(true, { error: "Conferma la validità del passaporto" }),
  residenceOk: z.literal(true, { error: "Conferma la tua idoneità" }),
  pakLineage: z.enum(["no", "yes"]),
  port: z.string().min(1, "Seleziona il punto di arrivo"),
});

export const stepDocs = z.object({
  photoOk: z.literal(true, { error: "Conferma la foto 51×51 mm" }),
  mrzOk: z.literal(true, { error: "Conferma il PDF del passaporto" }),
  ticketOk: z.literal(true, { error: "Conferma itinerario e indirizzo" }),
});

export const stepContact = z.object({
  name: z.string().trim().min(3, "Nome e cognome come da passaporto").max(80),
  email: z.string().trim().email("Email non valida").max(120),
  phone: z.string().trim().regex(/^\+?[0-9\s().-]{6,20}$/, "Telefono non valido"),
  travelDate: z.string().refine((v) => {
    const d = new Date(v);
    return !Number.isNaN(d.getTime()) && d.getTime() > Date.now() - 86_400_000;
  }, "Scegli una data futura"),
  notes: z.string().trim().max(1000).optional(),
  website: z.string().max(120).optional(),
});

export const orderSchema = stepTier.merge(stepScreening).merge(stepDocs).merge(stepContact);
export type OrderInput = z.infer<typeof orderSchema>;

export const STEP_FIELDS = [
  ["tier"],
  ["passportOk", "residenceOk", "pakLineage", "port"],
  ["photoOk", "mrzOk", "ticketOk"],
  ["name", "email", "phone", "travelDate", "notes"],
] as const satisfies readonly (readonly (keyof OrderInput)[])[];