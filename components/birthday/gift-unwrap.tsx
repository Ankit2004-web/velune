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
  opened,
  onOpen,
}: {
  gift: GiftBox;
  index: number;
  reduced: boolean;
  opened: boolean;
  onOpen: (id: string) => void;
}) {
  const [phase, setPhase] = useState<Phase>(opened ? "open" : "sealed");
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
        className={`rounded-[24px] px-2 py-3 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent,#F0C36A)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg,#180B2C)] ${reduced ? "" : "studio-rise"}`}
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
    <div className="relative z-10 flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[color-mix(in_srgb,var(--theme-accent,#F0C36A)_42%,transparent)] bg-transparent pb-[env(safe-area-inset-bottom)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px]">
      <UnwrapAtmosphere reduced={reduced} />
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-4 py-6 text-center sm:py-8">
        <div className={`flex items-center gap-3 text-[var(--theme-accent,#F0C36A)] ${reduced ? "" : "studio-rise"}`}>
          <span className="h-px w-10 bg-current opacity-70" />
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M12 20s-6-3.6-6-8C6 9.2 7.5 8 9.2 8c1 0 1.8.5 2.8 1.5C13 8.5 13.8 8 14.8 8 16.5 8 18 9.2 18 12c0 4.4-6 8-6 8z" fill="currentColor" />
          </svg>
          <span className="h-px w-10 bg-current opacity-70" />
        </div>
        <h2 className={`mt-3 font-display text-4xl leading-tight text-[var(--theme-text,#FFF4EE)] sm:text-6xl ${reduced ? "" : "studio-rise studio-delay-1"}`}>
          Unwrap your gifts
        </h2>
        <p className={`mt-3 max-w-xl font-sans text-base leading-7 text-[var(--theme-muted,#C9B3F4)] ${reduced ? "" : "studio-rise studio-delay-2"}`}>
          {gifts.length === 0
            ? "No gifts were packed for this birthday."
            : "Each box holds something packed just for you."}
        </p>
        {gifts.length > 0 ? (
          <p
            className={`mt-3 inline-flex rounded-full border border-[color-mix(in_srgb,var(--theme-accent,#F0C36A)_55%,transparent)] px-3 py-1 font-sans text-xs tracking-[0.14em] text-[var(--theme-accent,#F0C36A)] ${reduced ? "" : "studio-rise studio-delay-2"}`}
            aria-live="polite"
          >
            {openedCount} of {gifts.length} opened
          </p>
        ) : null}
        {gifts.length > 0 ? (
          <div className="mt-6 grid w-full max-w-3xl grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 sm:gap-10">
            {gifts.map((gift, index) => (
              <GiftParcel key={gift.id} gift={gift} index={index} reduced={reduced} opened={opened.includes(gift.id)} onOpen={onOpen} />
            ))}
          </div>
        ) : null}
        <button
          type="button"
          className={`mt-8 inline-flex h-14 min-h-11 w-full max-w-[22rem] items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--theme-accent,#F0C36A)_65%,transparent)] px-6 text-base font-semibold text-white shadow-[0_18px_32px_-16px_color-mix(in_srgb,var(--theme-primary,#F04D96)_80%,transparent)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF4EE] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg,#180B2C)] active:translate-y-px ${reduced ? "" : "studio-rise studio-delay-4"}`}
          style={{ background: "linear-gradient(90deg, color-mix(in srgb, var(--theme-primary, #F04D96) 72%, white), var(--theme-primary, #F04D96))" }}
          onClick={continueScene}
        >
          Continue →
        </button>
      </div>
      <div className="relative z-10 mb-4 mt-2 flex items-center justify-center gap-3 px-6 text-[var(--theme-muted,#C9B3F4)]">
        <span className="h-px w-8 bg-current opacity-40" />
        <VeluneSignature className="mt-0 text-[var(--theme-muted,#C9B3F4)]" />
        <span className="h-px w-8 bg-current opacity-40" />
      </div>
    </div>
  );
}
