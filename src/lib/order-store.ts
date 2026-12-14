import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { db } from "@/db";
import { orders } from "@/db/schema";

export type StoredOrder = {
  id: string;
  reference: string;
  tier: string;
  amountCents: number;
  status: string;
  paymentStatus: string;
  applicantName: string;
  email: string;
  createdAt: Date;
};

const memory = new Map<string, StoredOrder>();
export const usingMemory = !db;

export const newReference = () => `IP-${randomBytes(4).toString("hex").toUpperCase()}`;

export async function saveFiles(reference: string, files: { photo?: File; passport?: File }) {
  const dir = path.join(process.cwd(), ".uploads", reference);
  await mkdir(dir, { recursive: true });
  const out: { photoPath?: string; passportPath?: string } = {};
  if (files.photo) {
    const p = path.join(dir, "photo.jpg");
    await writeFile(p, Buffer.from(await files.photo.arrayBuffer()));
    out.photoPath = p;
  }
  if (files.passport) {
    const p = path.join(dir, "passport.bin");
    await writeFile(p, Buffer.from(await files.passport.arrayBuffer()));
    out.passportPath = p;
  }
  return out;
}

type CreateArgs = {
  reference: string;
  tier: string;
  govUsd: number;
  studioCents: number;
  amountCents: number;
  applicantName: string;
  email: string;
  phone: string;
  travelDate: string;
  port: string;
  pakLineage: string;
  notes?: string;
  photoPath?: string;
  passportPath?: string;
};

export async function createOrder(a: CreateArgs) {
  if (db) {
    const [row] = await db
      .insert(orders)
      .values({
        id: a.reference,
        reference: a.reference,
        tier: a.tier,
        govUsd: a.govUsd,
        studioCents: a.studioCents,
        amountCents: a.amountCents,
        applicantName: a.applicantName,
        email: a.email,
        phone: a.phone,
        travelDate: a.travelDate,
        port: a.port,
        pakLineage: a.pakLineage,
        notes: a.notes,
        photoPath: a.photoPath,
        passportPath: a.passportPath,
      })
      .returning();
    return row!;
  }
  const row: StoredOrder = {
    id: a.reference,
    reference: a.reference,
    tier: a.tier,
    amountCents: a.amountCents,
    status: "pending",
    paymentStatus: "unpaid",
    applicantName: a.applicantName,
    email: a.email,
    createdAt: new Date(),
  };
  memory.set(a.reference, row);
  return row;
}

export async function findOrder(reference: string) {
  if (db) {
    const row = await db.query.orders.findFirst({ where: (o, { eq }) => eq(o.reference, reference) });
    return row ?? null;
  }
  return memory.get(reference) ?? null;
}