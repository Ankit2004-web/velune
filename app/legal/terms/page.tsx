import { LegalArticle } from "@/components/legal/legal-article";

export default function TermsPage() {
  return (
    <LegalArticle title="Terms" updated="5 October 2026">
      <p>
        Velune lets creators assemble a private interactive birthday and share one link. By using the
        service you agree to keep content lawful, respectful, and limited to people who should receive it.
      </p>
      <p>
        You own the words, photos, and voice notes you upload. You grant us a limited license to store and
        render them so the recipient can open the surprise. Do not upload material you do not have rights to
        share.
      </p>
      <p>
        Free and paid entitlements are defined in plan configuration. Paid features such as passcodes, scheduled
        delivery, extra photos, voice notes, and gift boxes require an active plan. Local development may simulate
        checkout when Razorpay keys are not present.
      </p>
      <p>
        We may suspend pages that violate the acceptable use rules, infringe copyright, or abuse rate limits.
        Recipient links are private-by-design but anyone with the link and passcode can open them. Treat the
        share URL as a secret.
      </p>
      <p>
        The service is provided as-is. We work to keep surprises available, but scheduled delivery, email, and
        payment processors can fail. Preview your birthday before the event.
      </p>
    </LegalArticle>
  );
}
