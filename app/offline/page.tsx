import { PageShell } from "@/components/layout/page-shell";
import { t } from "@/lib/i18n";

export default function OfflinePage() {
  return (
    <PageShell tone="night">
      <h1 className="font-display text-4xl text-[#FFF1D4]">Offline</h1>
      <p className="mt-4 max-w-xl text-[#C9BDD7]">{t("en", "offline")}</p>
    </PageShell>
  );
}
