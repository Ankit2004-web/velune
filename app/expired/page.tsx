import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function ExpiredPage() {
  return (
    <PageShell tone="night">
      <EmptyState
        title="This surprise has expired"
        body="The creator set an expiry date that has already passed. Ask them for a new link if the celebration should stay open."
        actionLabel="Create a new surprise"
        actionHref="/create"
      />
      <div className="mt-6 flex justify-center">
        <Link href="/">
          <Button>Create a new surprise</Button>
        </Link>
      </div>
    </PageShell>
  );
}
