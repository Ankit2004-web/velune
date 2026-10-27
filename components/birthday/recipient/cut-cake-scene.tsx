"use client";

import { useEffect, useRef, useState } from "react";
import { BirthdayCake } from "@/components/birthday/recipient/birthday-cake";
import { BirthdayStageFrame, stageBodyStyle, stageHeadingStyle, stagePrimaryButton, stageQuietButton } from "@/components/birthday/recipient/birthday-stage-frame";
import { BirthdayBanner } from "@/components/birthday/recipient/birthday-banner";
import { DessertTable } from "@/components/birthday/recipient/cake-stand";
import { CakeKnife } from "@/components/birthday/recipient/cake-knife";
import { CakeSlice } from "@/components/birthday/recipient/cake-slice";
import { ChosenCake } from "@/components/birthday/recipient/chosen-cake";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";
import { findCatalogCake } from "@/config/cakes/catalog";
import type { CakeConfig } from "@/lib/validation/cake";

const CUT_MS = 980;

export function CutCakeScene({
  cake,
  reduced,
  onCut,
  onAdvance,
}: {
  cake?: CakeConfig;
  reduced: boolean;
  onCut: () => void;
  onAdvance: () => void;
}) {
  const [phase, setPhase] = useState<"ready" | "cutting" | "cut">("ready");
  const [opened, setOpened] = useState(false);
  const timers = useRef<number[]>([]);
  const locked = useRef(false);
  const advancing = useRef(false);
  const cut = phase === "cut";
  const catalog = cake ? findCatalogCake(cake) : undefined;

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
      setOpened(true);
      setPhase("cut");
      return;
    }
    setPhase("cutting");
    timers.current.push(window.setTimeout(() => setOpened(true), 420));
    timers.current.push(window.setTimeout(() => setPhase("cut"), CUT_MS));
  }

  function advance() {
    if (advancing.current) return;
    advancing.current = true;
    onAdvance();
  }

  return (
    <BirthdayStageFrame
      reduced={reduced}
      onPointerDown={(event) => {
        if (phase !== "ready") return;
        event.currentTarget.dataset.cutY = String(event.clientY);
      }}
      onPointerUp={(event) => {
        const start = Number(event.currentTarget.dataset.cutY);
        if (!start || phase !== "ready") return;
        if (event.clientY - start > 72) cutCake();
      }}
      heading={
        <div className="flex flex-col items-center gap-1">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[#fff6ea]" style={stageBodyStyle}>
            Cake time
          </p>
          <h2 className="text-balance font-display text-[1.7rem] leading-none text-[var(--theme-text)] sm:text-4xl" style={stageHeadingStyle}>
            Make the first cut
          </h2>
        </div>
      }
      dock={
        <>
          <p className="stage-copy mx-auto flex min-h-12 max-w-xl items-center justify-center text-center font-sans text-sm leading-6 text-[#fff6ea] sm:text-base" style={stageBodyStyle} aria-live="polite">
            {cut ? "You did it. The sweetest slice is yours." : "Swipe down across the cake, or press the knife."}
          </p>
          <div className="stage-actions mx-auto mt-3 flex min-h-14 w-full max-w-xl flex-col items-center justify-center gap-3 sm:flex-row">
            {cut ? (
              <button type="button" className={stagePrimaryButton} onClick={advance}>
                Continue →
              </button>
            ) : (
              <>
                <button type="button" data-testid="cut-cake" disabled={phase !== "ready"} className={stagePrimaryButton} onClick={cutCake}>
                  Cut the cake
                </button>
                <button type="button" className={stageQuietButton} onClick={advance}>
                  Skip
                </button>
              </>
            )}
          </div>
          <VeluneSignature className="stage-signature relative mb-0 mt-2 text-[#fff6ea]/80 sm:mt-3" />
        </>
      }
    >
      <div className="cake-cluster cake-cluster-cut">
      <div className="cake-group cake-group-cut">
      <BirthdayBanner className="cake-banner-cut absolute left-1/2 top-[2%] z-[1] -translate-x-1/2 -translate-y-[70%]" />
      <DessertTable className="cake-support cake-support-cut" />
      <div className="cake-contact cake-contact-cut" aria-hidden="true" />
      <div className="relative z-10 mx-auto aspect-square w-[61%]">
        {catalog ? (
          <ChosenCake framed image={catalog.anime} alt={catalog.alt} cut={opened || cut} cutting={phase === "cutting" && !reduced} reduced={reduced} />
        ) : (
          <>
            <BirthdayCake cut={cut} cutting={phase === "cutting" && !reduced} />
            {cut ? <CakeSlice reduced={reduced} /> : null}
          </>
        )}
        {cut && !reduced ? <span className="cake-glow pointer-events-none absolute left-1/2 top-[30%] h-24 w-24 -translate-x-1/2 rounded-full bg-[var(--theme-accent)]/30 blur-2xl" /> : null}
      </div>
      <CakeKnife cutting={phase !== "ready" && !reduced} disabled={phase !== "ready"} onCut={cutCake} />
      </div>
      </div>
    </BirthdayStageFrame>
  );
}
