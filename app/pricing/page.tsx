"use client";

import { useState } from "react";
import { PageShell } from "@/components/layout/page-shell";
import { PageIntro } from "@/components/marketing/page-intro";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { addons, formatPlanPrice, plans } from "@/config/plans";
import { api } from "@/lib/api-client";

export default function PricingPage() {
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<string | null>(null);

  async function checkout(planId: string) {
    if (planId === "free") {
      setMessage("You already have the Free plan.");
      return;
    }
    setLoading(planId);
    setMessage(null);
    try {
      const order = await api.createOrder(planId);
      if (order.localCheckout) {
        await api.simulatePayment(order.orderId);
        setMessage("Local checkout completed. Premium entitlements are now active on this account.");
      } else {
        setMessage("Razorpay order created. Complete payment with your configured key.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Checkout failed");
    } finally {
      setLoading(null);
    }
  }

  return (
    <PageShell tone="night">
      <PageIntro
        eyebrow="Pricing"
        title="Plans"
        body="Prices come from configuration, not hardcoded UI copy. Local checkout simulates Razorpay until keys are added."
        tone="night"
      />
      {message ? (
        <p className="studio-rise mt-6 rounded-2xl border border-[#E8E1F5] bg-white px-4 py-3 text-sm text-violet-900">
          {message}
        </p>
      ) : null}
      <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">
        {Object.values(plans).map((plan, index) => (
          <Card
            key={plan.id}
            className={`studio-card studio-rise flex h-full flex-col rounded-[28px] p-6 ${
              plan.id === "premium-birthday" ? "border-rose/40 bg-violet-900 text-white shadow-[0_24px_50px_-28px_rgba(43,21,89,0.7)]" : ""
            }`}
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <h2 className={`font-display text-3xl ${plan.id === "premium-birthday" ? "text-white" : "text-violet-900"}`}>
              {plan.name}
            </h2>
            <p className="mt-3 font-display text-4xl">{formatPlanPrice(plan.id)}</p>
            <ul className={`mt-6 flex-1 space-y-3 text-sm ${plan.id === "premium-birthday" ? "text-lavender" : "text-[#5C5670]"}`}>
              <li>{plan.photos} photos</li>
              <li>{plan.premiumThemes ? "Premium themes" : "Basic themes"}</li>
              <li>{plan.passcode ? "Passcode, scheduling, gifts, and voice notes" : "Share link only"}</li>
              <li>{plan.videoMemories ? "Video memories and collaboration" : "Mini-games and letter assistant"}</li>
              {plan.customBranding ? <li>Custom branding, templates, domains, and export</li> : null}
            </ul>
            <Button
              className="mt-8 w-full"
              variant={plan.id === "premium-birthday" ? "rose" : "secondary"}
              loading={loading === plan.id}
              onClick={() => void checkout(plan.id)}
            >
              {plan.amountPaise === 0 ? "Current free plan" : "Choose plan"}
            </Button>
          </Card>
        ))}
      </div>
      <Card className="studio-card mt-6 rounded-[28px]">
        <h2 className="font-display text-2xl text-violet-900">{addons.extraStorage.name}</h2>
        <p className="mt-2 text-sm text-[#5C5670]">
          Optional add-on priced from configuration:{" "}
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: addons.extraStorage.currency,
            maximumFractionDigits: 0,
          }).format(addons.extraStorage.amountPaise / 100)}
        </p>
      </Card>
    </PageShell>
  );
}
