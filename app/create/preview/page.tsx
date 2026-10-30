"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ExperiencePlayer } from "@/components/birthday/experience-player";
import { api, type BirthdayDto } from "@/lib/api-client";
import { readPreview } from "@/lib/preview-handoff";

function PreviewInner() {
  const params = useSearchParams();
  const id = params.get("id");
  const [birthday, setBirthday] = useState<BirthdayDto | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const cached = readPreview(id);
    if (cached) setBirthday(cached);
    void api
      .getBirthday(id)
      .then((result) => {
        setBirthday(result.birthday);
        setError(null);
      })
      .catch((loadError: unknown) => {
        if (cached) return;
        setError(loadError instanceof Error ? loadError.message : "Could not load preview");
      });
  }, [id]);

  if (!id) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#100817] p-6 text-center text-white">
        <p>Open preview from the studio after a draft is created.</p>
        <Link href="/create" className="mt-4 font-semibold text-[#F3A0C2]">
          Back to studio
        </Link>
      </div>
    );
  }

  if (!birthday) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[#100817] p-6 text-center text-white">
        <p>{error ? "Open preview from the studio so you can walk through the gift." : "Loading preview…"}</p>
        <Link href={`/create?id=${id}`} className="mt-4 font-semibold text-[#F3A0C2]">
          Back to edit
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#100817] p-3 sm:p-4 md:p-5">
      <Link
        href={`/create?id=${id}`}
        className="fixed bottom-4 right-4 z-50 inline-flex h-11 items-center rounded-full bg-white/95 px-4 text-sm font-semibold text-[#2B1559] shadow-[0_12px_24px_-16px_rgba(0,0,0,0.8)]"
      >
        Back to edit
      </Link>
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
  );
}

export default function PreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#100817] text-white">Loading preview…</div>
      }
    >
      <PreviewInner />
    </Suspense>
  );
}
