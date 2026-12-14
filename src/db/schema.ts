import { pgTable, text, integer, timestamp, index } from "drizzle-orm/pg-core";

export const orders = pgTable(
  "orders",
  {
    id: text("id").primaryKey(),
    reference: text("reference").notNull().unique(),
    tier: text("tier").notNull(),
    govUsd: integer("gov_usd").notNull(),
    studioCents: integer("studio_cents").notNull(),
    amountCents: integer("amount_cents").notNull(),
    currency: text("currency").notNull().default("EUR"),
    status: text("status").notNull().default("pending"),
    paymentStatus: text("payment_status").notNull().default("unpaid"),
    paymentId: text("payment_id"),
    applicantName: text("applicant_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    travelDate: text("travel_date").notNull(),
    port: text("port").notNull(),
    pakLineage: text("pak_lineage").notNull(),
    notes: text("notes"),
    photoPath: text("photo_path"),
    passportPath: text("passport_path"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    paidAt: timestamp("paid_at", { withTimezone: true }),
  },
  (t) => [index("orders_email_idx").on(t.email), index("orders_created_idx").on(t.createdAt)],
);

export type OrderRow = typeof orders.$inferSelect;