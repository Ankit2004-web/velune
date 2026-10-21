"use client";

import { useEffect, useRef, useState } from "react";
import { BirthdayCake } from "@/components/birthday/recipient/birthday-cake";
import { CakeAtmosphere } from "@/components/birthday/recipient/cake-atmosphere";
import { CakeKnife } from "@/components/birthday/recipient/cake-knife";
import { CakeSlice } from "@/components/birthday/recipient/cake-slice";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";

const CUT_MS = 980;

export function CutCakeScene({
  reduced,
  onCut,
  onAdvance,
}: {
  reduced: boolean;
  onCut: () => void;
  onAdvance: () => void;
}) {
  const [phase, setPhase] = useState<"ready" | "cutting" | "cut">("ready");
  const timers = useRef<number[]>([]);
  const locked = useRef(false);
  const advancing = useRef(false);
  const cut = phase === "cut";

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  function cutCake() {
    if (locked.current) return;
    locked.current = true;
    onCut();
    if (reduced) {
      setPhase("cut");
      return;
    }
    setPhase("cutting");
    timers.current.push(window.setTimeout(() => setPhase("cut"), CUT_MS));
  }

  function advance() {
    if (advancing.current) return;
    advancing.current = true;
    onAdvance();
  }

  return (
    <div className="relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[#e7b6d8]/30 bg-[#160a30] pb-[env(safe-area-inset-bottom)] shadow-[inset_0_0_0_1px_rgba(232,85,140,0.16),0_0_36px_rgba(91,50,196,0.28)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px]">
      <CakeAtmosphere reduced={reduced} celebrate={cut && !reduced} />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-5 text-center">
        <h2 className="font-display text-4xl text-[#F7F4FF] sm:text-6xl">Cut the cake</h2>
        <div className="mt-3 flex items-center gap-3 text-[#D7A23B]" aria-hidden="true">
          <span className="h-px w-10 bg-[#D7A23B]/70" />
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
            <path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" />
          </svg>
          <span className="h-px w-10 bg-[#D7A23B]/70" />
        </div>

        <div className="relative mt-2 h-[19rem] w-full sm:h-[25rem] lg:h-[29rem]">
          <span
            className={`pointer-events-none absolute left-1/2 top-[18%] h-40 w-64 -translate-x-1/2 rounded-full bg-[#E8558C]/35 blur-3xl ${cut && !reduced ? "cake-glow" : ""}`}
          />
          <div className="pointer-events-none absolute bottom-[8%] left-1/2 h-8 w-[70%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_center,rgba(215,162,59,0.38),rgba(43,21,89,0.15)_46%,transparent_72%)]" />
          <BirthdayCake cut={cut} cutting={phase === "cutting" && !reduced} />
          {cut ? <CakeSlice reduced={reduced} /> : null}
          <CakeKnife cutting={phase !== "ready" && !reduced} disabled={phase !== "ready"} onCut={cutCake} />
        </div>

        <p className="mt-2 max-w-xl font-sans text-sm leading-6 text-[#F1ECFC]/80 sm:text-lg" aria-live="polite">
          {cut ? (
            <span className="font-display text-2xl text-[#F7F4FF] sm:text-3xl">A slice of happiness, just for you.</span>
          ) : (
            "Make a little cut and share a little happiness."
          )}
        </p>

        <div className="mt-5 flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:flex-row">
          {cut ? (
            <button
              type="button"
              className="inline-flex h-14 min-h-11 w-full max-w-[22rem] items-center justify-center rounded-full bg-gradient-to-r from-[#f06a9a] to-[#d63d78] px-6 text-base font-semibold text-white shadow-[0_16px_30px_-14px_rgba(232,85,140,0.95)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px"
              onClick={advance}
            >
              Continue →
            </button>
          ) : (
            <>
              <button
                type="button"
                data-testid="cut-cake"
                disabled={phase !== "ready"}
                className="inline-flex h-14 min-h-11 w-full max-w-[22rem] items-center justify-center rounded-full bg-gradient-to-r from-[#f3a0c2] to-[#E8558C] px-6 text-base font-semibold text-white shadow-[0_16px_30px_-14px_rgba(232,85,140,0.95)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px disabled:translate-y-0 disabled:opacity-70"
                onClick={cutCake}
              >
                Cut the cake
              </button>
              <button
                type="button"
                className="inline-flex h-14 min-h-11 w-full max-w-[8.5rem] items-center justify-center rounded-full bg-[#F1ECFC] px-6 text-base font-semibold text-[#2B1559] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px sm:w-auto"
                onClick={advance}
              >
                Skip
              </button>
            </>
          )}
        </div>
      </div>
      <VeluneSignature className="relative z-10 mb-4 mt-0" />
    </div>
  );
}
