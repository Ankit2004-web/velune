import { NextResponse } from "next/server";
import { jsonError } from "@/lib/http";
import { fulfillPayment, verifyRazorpaySignature } from "@/services/payments";

export async function POST(request: Request) {
  try {
    const raw = await request.text();
    const signature = request.headers.get("x-razorpay-signature") || "";
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
    if (!verifyRazorpaySignature(raw, signature, secret)) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }

    const payload = JSON.parse(raw) as {
      event?: string;
      payload?: { payment?: { entity?: { id?: string; order_id?: string; status?: string } } };
    };
    const entity = payload.payload?.payment?.entity;
    if (payload.event === "payment.captured" && entity?.order_id) {
      await fulfillPayment({
        providerOrderId: entity.order_id,
        providerPaymentId: entity.id,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
