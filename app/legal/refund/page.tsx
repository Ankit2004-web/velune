import { LegalArticle } from "@/components/legal/legal-article";
import { formatPlanPrice } from "@/config/plans";

export default function RefundPage() {
  return (
    <LegalArticle title="Refund policy" updated="5 October 2026">
      <p>
        Premium Birthday is {formatPlanPrice("premium-birthday")} and Creator Pro is {formatPlanPrice("creator-pro")}.
        Amounts are read from plan configuration so the storefront and this policy stay aligned.
      </p>
      <p>
        If a paid entitlement was not granted after a successful Razorpay capture, contact us with the order id
        and we will restore the plan or refund the capture. Webhook signature failures never grant entitlements.
      </p>
      <p>
        Digital surprises that were published and opened by a recipient are generally not refundable. Unused
        upgrades requested within 7 days of purchase, before the birthday is published, can be refunded to the
        original payment method.
      </p>
      <p>
        Local simulated checkouts in development do not move money and are not refundable because no payment
        occurred.
      </p>
    </LegalArticle>
  );
}
