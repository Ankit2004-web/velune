import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { PageShell } from "@/components/layout/page-shell";
import { EmptyState } from "@/components/ui/empty-state";
import { resolveHost } from "@/services/domains";

export const dynamic = "force-dynamic";

export default async function HostPage() {
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host") ?? "";
  const mapping = await resolveHost(host);

  if (mapping?.birthday?.slug) {
    redirect(`/b/${mapping.birthday.slug}`);
  }

  return (
    <PageShell>
      <EmptyState
        title="This domain is not linked yet"
        body="Creator Pro custom domains resolve here on the Node server, not in Edge middleware, so SQLite lookups stay off the edge."
      />
    </PageShell>
  );
}
