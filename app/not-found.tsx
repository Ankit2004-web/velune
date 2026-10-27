import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function NotFound() {
  return (
    <PageShell tone="night">
      <EmptyState
        title="This page is missing"
        body="The surprise may be unpublished, the link may be wrong, or the page never existed."
      />
      <div className="mt-6 flex justify-center">
        <Link href="/">
          <Button>Back home</Button>
        </Link>
      </div>
    </PageShell>
  );
}
