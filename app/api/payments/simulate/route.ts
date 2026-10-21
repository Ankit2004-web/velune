import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { canSimulatePayments, fulfillPayment } from "@/services/payments";

const bodySchema = z.object({
  orderId: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    if (!canSimulatePayments()) {
      return NextResponse.json({ error: "Local payment simulation is disabled" }, { status: 403 });
    }
    const user = await getOrCreateGuest();
    const body = bodySchema.parse(await request.json());
    const payment = await fulfillPayment({
      providerOrderId: body.orderId,
      providerPaymentId: `sim_${user.id}`,
    });
    return NextResponse.json({ ok: true, plan: payment.planId });
  } catch (error) {
    return jsonError(error);
  }
}
