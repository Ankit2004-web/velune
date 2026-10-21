import { PageShell } from "@/components/layout/page-shell";
import { t } from "@/lib/i18n";

export default function OfflinePage() {
  return (
    <PageShell>
      <h1 className="font-display text-4xl text-violet-900">Offline</h1>
      <p className="mt-4 max-w-xl text-[#5C5670]">{t("en", "offline")}</p>
    </PageShell>
  );
}
