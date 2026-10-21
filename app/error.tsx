"use client";

import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/empty-state";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl items-center px-4">
      <div className="w-full space-y-4">
        <ErrorState title="The celebration hit a snag" />
        <Button onClick={() => reset()}>Try again</Button>
      </div>
    </main>
  );
}
