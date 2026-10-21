import { NextResponse } from "next/server";
import { z } from "zod";
import { jsonError } from "@/lib/http";
import { getOrCreateGuest } from "@/lib/session";
import { createPaymentOrder } from "@/services/payments";

const bodySchema = z.object({
  planId: z.string().min(1),
  birthdayId: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const user = await getOrCreateGuest();
    const body = bodySchema.parse(await request.json());
    const result = await createPaymentOrder({
      userId: user.id,
      planId: body.planId,
      birthdayId: body.birthdayId,
    });
    return NextResponse.json({
      orderId: result.payment.providerOrderId,
      amount: result.payment.amount,
      currency: result.payment.currency,
      keyId: result.keyId,
      localCheckout: result.localCheckout,
    });
  } catch (error) {
    return jsonError(error);
  }
}
