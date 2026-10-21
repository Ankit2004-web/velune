"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ExperiencePlayer } from "@/components/birthday/experience-player";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api, type BirthdayDto } from "@/lib/api-client";
import { ShareKit } from "@/components/share/share-kit";

function PreviewInner() {
  const params = useSearchParams();
  const id = params.get("id");
  const [birthday, setBirthday] = useState<BirthdayDto | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    void api
      .getBirthday(id)
      .then((result) => setBirthday(result.birthday))
      .catch((loadError: unknown) => setError(loadError instanceof Error ? loadError.message : "Could not load preview"));
  }, [id]);

  if (!id) {
    return (
      <PageShell>
        <p>Open preview from the studio after a draft is created.</p>
        <Link href="/create">
          <Button className="mt-4">Back to studio</Button>
        </Link>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl text-violet-900">Preview</h1>
        <div className="flex gap-2">
          <Link href={`/create?id=${id}`}>
            <Button variant="secondary">Back to edit</Button>
          </Link>
          {birthday?.status === "PUBLISHED" ? (
            <Link href={birthday.sharePath}>
              <Button data-testid="open-share-link">Open share link</Button>
            </Link>
          ) : null}
        </div>
      </div>
      {error ? <p className="text-danger">{error}</p> : null}
      {birthday ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8A7CA8]">Mobile</p>
            <div className="mx-auto mt-4 max-w-sm">
              <ExperiencePlayer
                slug={birthday.slug}
                initial={{
                  locked: false,
                  recipientName: birthday.recipientName,
                  themeId: birthday.themeId,
                  configuration: birthday.configuration,
                }}
              />
            </div>
          </Card>
          <Card>
            {birthday.status === "PUBLISHED" || birthday.status === "SCHEDULED" ? (
              <ShareKit
                sharePath={birthday.sharePath}
                birthdayId={birthday.id}
                recipientName={birthday.recipientName}
                passcodeEnabled={birthday.passcodeEnabled}
              />
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#8A7CA8]">Preview only</p>
                <p className="mt-3 text-sm text-[#6B6280]">
                  This is the recipient walk-through. Publish from the studio to get the WhatsApp link and QR.
                </p>
              </>
            )}
          </Card>
        </div>
      ) : (
        <p>Loading preview…</p>
      )}
    </PageShell>
  );
}

export default function PreviewPage() {
  return (
    <Suspense fallback={<PageShell>Loading preview…</PageShell>}>
      <PreviewInner />
    </Suspense>
  );
}
