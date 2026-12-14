import { NextResponse } from "next/server";
import { findOrder } from "@/lib/order-store";


export async function GET(_req: Request, { params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  if (!/^IP-[A-F0-9]{8}$/.test(reference)) {
    return NextResponse.json({ success: false, error: "Formato riferimento non valido." }, { status: 400 });
  }
  const order = await findOrder(reference);
  if (!order) return NextResponse.json({ success: false, error: "Pratica non trovata." }, { status: 404 });

  return NextResponse.json({
    success: true,
    reference: order.reference,
    status: order.status,
    paymentStatus: order.paymentStatus,
    amountEur: order.amountCents / 100,
    tier: order.tier,
    applicantName: order.applicantName,
  });
}
