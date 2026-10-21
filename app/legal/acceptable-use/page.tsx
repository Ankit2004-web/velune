import { LegalArticle } from "@/components/legal/legal-article";

export default function AcceptableUsePage() {
  return (
    <LegalArticle title="Acceptable use" updated="5 October 2026">
      <p>
        Use Velune to celebrate someone, not to harass, impersonate, or surprise a person who has
        asked not to be contacted. Do not publish sexual content involving minors, threats, malware, or
        credential-harvesting pages.
      </p>
      <p>
        Automated scraping of private slugs, passcode guessing, webhook forgery, and upload of executable or
        script files are prohibited. Unlock attempts are rate limited. Repeated abuse is logged.
      </p>
      <p>
        We may archive a page, disable a plan, or close an account when these rules are broken. Report abuse
        from the admin console if you operate the deployment, or by emailing the site operator.
      </p>
    </LegalArticle>
  );
}
