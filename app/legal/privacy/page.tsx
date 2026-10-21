import { LegalArticle } from "@/components/legal/legal-article";

export default function PrivacyPage() {
  return (
    <LegalArticle title="Privacy" updated="5 October 2026">
      <p>
        Velune is built for private celebrations. Recipient pages use unguessable links, are marked
        noindex, and never expose letter text or private photos in social preview metadata.
      </p>
      <p>
        We store the account email you sign in with, guest session identifiers, birthday configuration, uploaded
        photos and voice notes, optional passcode hashes, payment references, and lightweight view or reaction
        counts. Passcodes are hashed with scrypt. We do not store passcodes in plaintext.
      </p>
      <p>
        Guest drafts stay on the device session until you sign in. Signing in claims those drafts onto your
        account. You can archive a birthday from the dashboard. Uploaded files are stored locally in development
        and only sent to a configured media provider in production.
      </p>
      <p>
        Payment processors receive the amount, currency, and order reference needed to complete checkout. We do
        not store full card numbers. Webhook signatures are verified before any entitlement change.
      </p>
      <p>
        Retention: drafts and published pages remain until you archive them or they pass an expiry you set.
        Expired pages stop rendering. Contact the operator to request deletion of an account and its media.
      </p>
    </LegalArticle>
  );
}
