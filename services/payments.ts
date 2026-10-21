import { createHmac, timingSafeEqual } from "crypto";
import { getPlan } from "@/config/plans";
import { prisma } from "@/lib/db";
import { writeAudit } from "@/lib/auth";
import { trackEvent } from "@/services/analytics";

export function razorpayConfigured() {
  return Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

export function verifyRazorpaySignature(rawBody: string, signature: string, secret: string) {
  if (!signature || !secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function verifyRazorpayPayment(orderId: string, paymentId: string, signature: string, secret: string) {
  return verifyRazorpaySignature(`${orderId}|${paymentId}`, signature, secret);
}

export async function createPaymentOrder(input: {
  userId: string;
  planId: string;
  birthdayId?: string;
}) {
  const plan = getPlan(input.planId);
  if (plan.amountPaise <= 0) {
    throw new Error("That plan does not require payment");
  }

  const providerOrderId = razorpayConfigured()
    ? await createRazorpayOrder(plan.amountPaise, plan.currency)
    : `local_${crypto.randomUUID()}`;

  const payment = await prisma.payment.create({
    data: {
      userId: input.userId,
      birthdayId: input.birthdayId,
      provider: razorpayConfigured() ? "razorpay" : "local",
      providerOrderId,
      amount: plan.amountPaise,
      currency: plan.currency,
      status: "created",
      planId: plan.id,
    },
  });

  await writeAudit({
    actorId: input.userId,
    action: "payment.create",
    resource: "payment",
    resourceId: payment.id,
    metadata: { planId: plan.id, provider: payment.provider },
  });
  await trackEvent("checkout.started", { birthdayId: input.birthdayId, plan: plan.id });

  return {
    payment,
    keyId: process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || null,
    localCheckout: !razorpayConfigured(),
  };
}

async function createRazorpayOrder(amount: number, currency: string) {
  const key = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key || !secret) throw new Error("Razorpay is not configured");

  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount,
      currency,
      receipt: `bs_${Date.now()}`,
    }),
  });

  if (!response.ok) {
    throw new Error("Unable to create Razorpay order");
  }

  const data = (await response.json()) as { id?: string };
  if (!data.id) throw new Error("Razorpay did not return an order id");
  return data.id;
}

export async function fulfillPayment(input: {
  providerOrderId: string;
  providerPaymentId?: string;
}) {
  const payment = await prisma.payment.findUnique({ where: { providerOrderId: input.providerOrderId } });
  if (!payment) throw new Error("Payment not found");
  if (payment.status === "paid") return payment;

  const updated = await prisma.payment.update({
    where: { id: payment.id },
    data: {
      status: "paid",
      providerPaymentId: input.providerPaymentId,
    },
  });

  await prisma.user.update({
    where: { id: payment.userId },
    data: { plan: payment.planId },
  });

  await writeAudit({
    actorId: payment.userId,
    action: "payment.fulfill",
    resource: "payment",
    resourceId: payment.id,
    metadata: { planId: payment.planId },
  });
  await trackEvent("checkout.completed", { birthdayId: payment.birthdayId ?? undefined, plan: payment.planId });

  return updated;
}

export function canSimulatePayments() {
  return !razorpayConfigured() || process.env.NODE_ENV !== "production";
}
