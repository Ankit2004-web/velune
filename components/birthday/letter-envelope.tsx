"use client";

import { useEffect, useRef, useState } from "react";
import { EnvelopeArt } from "@/components/birthday/recipient/envelope-art";
import { LetterAtmosphere } from "@/components/birthday/recipient/letter-atmosphere";
import { LetterCard } from "@/components/birthday/recipient/letter-card";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";

const OPEN_MS = 1100;

export function LetterEnvelope({
  content,
  signature,
  opened,
  reduced,
  onOpen,
  onFinish,
  onSkip,
}: {
  content: string;
  signature: string;
  opened: boolean;
  reduced: boolean;
  onOpen: () => void;
  onFinish: () => void;
  onSkip: () => void;
}) {
  const [phase, setPhase] = useState<"sealed" | "opening" | "reading">(opened ? "reading" : "sealed");
  const timers = useRef<number[]>([]);
  const locked = useRef(opened);
  const advancing = useRef(false);
  const reading = phase === "reading";

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  function openLetter() {
    if (locked.current) return;
    locked.current = true;
    if (reduced) {
      setPhase("reading");
      onOpen();
      return;
    }
    setPhase("opening");
    timers.current.push(
      window.setTimeout(() => {
        setPhase("reading");
        onOpen();
      }, OPEN_MS),
    );
  }

  function finish() {
    if (advancing.current) return;
    advancing.current = true;
    onFinish();
  }

  function skip() {
    if (advancing.current) return;
    advancing.current = true;
    timers.current.forEach((id) => window.clearTimeout(id));
    onSkip();
  }

  return (
    <div className="relative z-10 flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[color-mix(in_srgb,var(--theme-accent)_35%,transparent)] bg-transparent pb-[env(safe-area-inset-bottom)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px]">
      <LetterAtmosphere reduced={reduced} />
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-4 py-6 text-center sm:py-8">
        <div className={`flex items-center gap-3 text-[#D7A23B] ${reduced ? "" : "letter-enter"}`} aria-hidden="true">
          <span className="h-px w-10 bg-[#D7A23B]/70" />
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
            <path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" />
          </svg>
          <span className="h-px w-10 bg-[#D7A23B]/70" />
        </div>
        <h2 className={`mt-3 font-display text-4xl leading-tight text-[#F7F4FF] sm:text-6xl lg:text-[4.25rem] [@media(max-height:560px)]:mt-1 [@media(max-height:560px)]:!text-3xl ${reduced ? "" : "letter-enter"}`}>
          A little letter, just for you
        </h2>
        <p className="mt-3 max-w-xl font-sans text-base leading-7 text-[#D5C7E9] sm:text-xl [@media(max-height:560px)]:mt-1 [@media(max-height:560px)]:text-sm [@media(max-height:560px)]:leading-5">
          This is the part only they could write. Open it when you are ready.
        </p>

        <div className="relative mt-1 w-full max-w-[26rem] pt-20 sm:pt-24">
          {reading ? (
            <div className="relative mx-auto w-full max-w-xl pt-6">
              <div className="pointer-events-none absolute left-1/2 top-0 h-12 w-44 -translate-x-1/2 bg-gradient-to-b from-[#fff8ec] to-[#e7c98a] sm:w-56" style={{ clipPath: "polygon(0 100%, 50% 8%, 100% 100%)" }} aria-hidden="true" />
              <div className="pointer-events-none absolute inset-x-2 top-8 bottom-2 rounded-[28px] border border-[#e8c56b]/80 bg-gradient-to-br from-[#fff9ef] via-[#f6e7cc] to-[#e4c896] shadow-[0_24px_40px_-28px_rgba(40,24,8,0.8)]" aria-hidden="true" />
              <div className="relative z-10 px-3 sm:px-6">
                <LetterCard content={content} signature={signature} emerging={false} reduced={reduced} />
              </div>
            </div>
          ) : (
            <div className="relative">
              <button
                type="button"
                className="block w-full rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC]"
                onClick={openLetter}
                disabled={phase !== "sealed"}
                aria-label="Open the envelope"
              >
                <EnvelopeArt variant="letter" open={phase === "opening"} breaking={phase === "opening"} reduced={reduced} />
              </button>
              {phase === "opening" ? (
                <div className="pointer-events-none absolute inset-x-[12%] top-[18%] sm:inset-x-[16%]">
                  <LetterCard content={content} signature={signature} emerging reduced={reduced} />
                </div>
              ) : null}
            </div>
          )}
        </div>

        {reading ? (
          <button
            type="button"
            className={`mt-8 inline-flex h-14 min-h-11 w-full max-w-[18rem] items-center justify-center rounded-full border border-[#f3d7a2]/80 bg-gradient-to-r from-[#f34d91] to-[#e8558c] px-6 text-base font-bold text-white shadow-[0_16px_32px_-12px_rgba(243,77,145,0.9)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px sm:h-[4.25rem] sm:text-lg ${reduced ? "" : "letter-glow"}`}
            onClick={finish}
          >
            Finish
          </button>
        ) : (
          <>
            <p className="mt-2 inline-flex items-center gap-2 font-sans text-sm text-[#D5C7E9]">
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path d="M8 11 V6 a2 2 0 0 1 3-1.7 L14 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M8 11 h8 a2 2 0 0 1 2 2 v3 a4 4 0 0 1-4 4 H10 a4 4 0 0 1-4-4 v-1 a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              Tap the envelope
            </p>
            <div className="mt-4 flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                data-testid="open-letter"
                disabled={phase !== "sealed"}
                className="inline-flex h-14 min-h-11 w-full max-w-[18rem] items-center justify-center rounded-full bg-gradient-to-r from-[#f3a0c2] to-[#E8558C] px-6 text-base font-semibold text-white shadow-[0_16px_30px_-14px_rgba(232,85,140,0.95)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px disabled:opacity-70 sm:w-auto sm:min-w-52"
                onClick={openLetter}
              >
                Open envelope
              </button>
              <button
                type="button"
                className="inline-flex h-14 min-h-11 w-full max-w-[18rem] items-center justify-center rounded-full bg-[#F1ECFC] px-6 text-base font-semibold text-[#2B1559] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px sm:w-auto sm:min-w-44"
                onClick={skip}
              >
                Skip to finale
              </button>
            </div>
          </>
        )}
      </div>
      <VeluneSignature className="relative z-10 mb-4 mt-2" />
    </div>
  );
}
