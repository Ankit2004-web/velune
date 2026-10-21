"use client";

import { useEffect, useRef, useState } from "react";
import { UnwrapAtmosphere } from "@/components/birthday/recipient/unwrap-atmosphere";
import { VelvetGift } from "@/components/birthday/recipient/velvet-gift";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";
import type { GiftBox } from "@/lib/validation/birthday-config";

const OPEN_MS = 980;

type Phase = "sealed" | "opening" | "open";

function GiftParcel({
  gift,
  index,
  reduced,
  onOpen,
}: {
  gift: GiftBox;
  index: number;
  reduced: boolean;
  onOpen: (id: string) => void;
}) {
  const [phase, setPhase] = useState<Phase>("sealed");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  function unwrap() {
    if (phase !== "sealed") return;
    if (reduced) {
      setPhase("open");
      onOpen(gift.id);
      return;
    }
    setPhase("opening");
    timer.current = window.setTimeout(() => {
      setPhase("open");
      onOpen(gift.id);
    }, OPEN_MS);
  }

  const label = `Unwrap gift ${index + 1}`;
  const body = (
    <>
      <VelvetGift phase={phase} reduced={reduced} index={index} />
      {phase === "open" ? (
        <div className={`unwrap-contents mt-3 rounded-[18px] border border-[#f3d7b0]/70 bg-[#FFF6EE] px-4 py-3 text-left text-[#241F33] shadow-[0_16px_28px_-20px_rgba(8,4,18,0.8)]`}>
          <h3 className="font-display text-xl leading-tight">{gift.title || "A gift"}</h3>
          {gift.message ? <p className="mt-1 font-sans text-sm leading-6">{gift.message}</p> : null}
          {gift.url ? (
            <a
              href={gift.url}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex font-sans text-sm font-semibold text-[#5B32C4] underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B32C4]"
            >
              Open the gift
            </a>
          ) : null}
        </div>
      ) : (
        <p className="mt-2 font-sans text-sm text-[var(--theme-muted,#F1ECFC)]">{phase === "opening" ? "Opening…" : "Tap to unwrap"}</p>
      )}
    </>
  );

  if (phase === "sealed") {
    return (
      <button
        type="button"
        aria-label={label}
        className="rounded-[24px] px-3 py-4 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559]"
        onClick={unwrap}
      >
        {body}
      </button>
    );
  }

  return <div className="rounded-[24px] px-3 py-4 text-center">{body}</div>;
}

export function GiftUnwrap({
  gifts,
  opened,
  reduced,
  onOpen,
  onContinue,
}: {
  gifts: GiftBox[];
  opened: string[];
  reduced: boolean;
  onOpen: (id: string) => void;
  onContinue: () => void;
}) {
  const advancing = useRef(false);
  const openedCount = gifts.filter((gift) => opened.includes(gift.id)).length;

  function continueScene() {
    if (advancing.current) return;
    advancing.current = true;
    onContinue();
  }

  return (
    <div className="relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[color-mix(in_srgb,var(--theme-primary,#E8558C)_35%,transparent)] bg-[var(--theme-bg,#160a30)] pb-[env(safe-area-inset-bottom)] shadow-[inset_0_0_0_1px_rgba(232,85,140,0.16),0_0_36px_rgba(91,50,196,0.22)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px]">
      <UnwrapAtmosphere reduced={reduced} />
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-4 py-6 text-center sm:py-8">
        <h2 className="font-display text-4xl leading-tight text-[var(--theme-text,#F7F4FF)] sm:text-6xl">Unwrap your gifts</h2>
        <p className="mt-3 max-w-xl font-sans text-base leading-7 text-[var(--theme-muted,#F1ECFC)]">
          {gifts.length === 0
            ? "No gifts were packed for this birthday."
            : "Each box holds something packed just for you."}
        </p>
        {gifts.length > 1 ? (
          <p className="mt-3 font-sans text-sm text-[var(--theme-accent,#D7A23B)]" aria-live="polite">
            {openedCount} of {gifts.length} opened
          </p>
        ) : null}
        {gifts.length > 0 ? (
          <div className="mt-6 grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
            {gifts.map((gift, index) => (
              <GiftParcel key={gift.id} gift={gift} index={index} reduced={reduced} onOpen={onOpen} />
            ))}
          </div>
        ) : null}
        <button
          type="button"
          className="mt-6 inline-flex h-14 min-h-11 w-full max-w-[22rem] items-center justify-center rounded-full px-6 text-base font-semibold text-white shadow-[0_16px_30px_-14px_rgba(232,85,140,0.9)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px"
          style={{ background: "linear-gradient(90deg, color-mix(in srgb, var(--theme-primary, #E8558C) 70%, white), var(--theme-primary, #E8558C))" }}
          onClick={continueScene}
        >
          Continue →
        </button>
      </div>
      <VeluneSignature className="relative z-10 mb-4 mt-2" />
    </div>
  );
}
