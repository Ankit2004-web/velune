"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { BirthdayStageFrame, stageBodyStyle, stagePrimaryButton, stageQuietButton, stageHeadingStyle } from "@/components/birthday/recipient/birthday-stage-frame";
import { BirthdayBanner } from "@/components/birthday/recipient/birthday-banner";
import { DessertTable } from "@/components/birthday/recipient/cake-stand";
import { CakeStage } from "@/components/birthday/recipient/candles/cake-stage";
import { findCatalogCake } from "@/config/cakes/catalog";
import type { CakeConfig } from "@/lib/validation/cake";
import { useBlowDetection } from "@/components/birthday/recipient/candles/use-blow-detection";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";
import { candleReducer, celebrationDelay, extinguishDelay, flameDieDelay, initialCandleState, CANDLE_COUNT } from "@/lib/candles/experience";

function copyFor(phase: string) {
  if (phase === "celebration") {
    return {
      heading: "Your wish is in the stars",
      body: "May your special wish find its way to you.",
    };
  }
  if (phase === "fallback") {
    return {
      heading: "Ready to make your wish?",
      body: "The microphone is not available. A tap will blow the candles out.",
    };
  }
  if (phase === "listening") {
    return {
      heading: "Blow the candles",
      body: "Make a wish… then blow gently.",
    };
  }
  if (phase === "blowing-out") {
    return {
      heading: "Blow the candles",
      body: "The candles are going out.",
    };
  }
  return {
    heading: "Blow the candles",
    body: "Close your eyes, make a wish, and blow out the candles.",
  };
}

export function BlowCandlesScene({
  cake,
  candleLook,
  reduced,
  onBlow,
  onAdvance,
}: {
  cake?: CakeConfig;
  candleLook?: string;
  reduced: boolean;
  onBlow: () => void;
  onAdvance: () => void;
}) {
  const [state, dispatch] = useReducer(candleReducer, undefined, initialCandleState);
  const [dying, setDying] = useState<boolean[]>(() => Array.from({ length: CANDLE_COUNT }, () => false));
  const onBlowRef = useRef(onBlow);
  const levelRef = useRef<HTMLDivElement>(null);
  onBlowRef.current = onBlow;
  const listening = state.phase === "listening";

  useBlowDetection(
    listening,
    () => dispatch({ type: "blow" }),
    () => dispatch({ type: "mic-unavailable" }),
    (level) => {
      levelRef.current?.style.setProperty("--blow", String(Math.min(1, level / 0.12)));
    },
  );

  useEffect(() => {
    if (state.phase !== "blowing-out") return undefined;
    onBlowRef.current();
    if (reduced) {
      dispatch({ type: "celebrate" });
      return undefined;
    }
    const timers = Array.from({ length: CANDLE_COUNT }, (_, index) => {
      const die = window.setTimeout(() => {
        setDying((current) => current.map((value, item) => (item === index ? true : value)));
      }, flameDieDelay(index));
      const out = window.setTimeout(() => dispatch({ type: "extinguish", index }), extinguishDelay(index));
      return [die, out];
    }).flat();
    timers.push(window.setTimeout(() => dispatch({ type: "celebrate" }), celebrationDelay()));
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [reduced, state.phase]);

  function start() {
    if (state.phase !== "idle") return;
    if (reduced) {
      dispatch({ type: "blow" });
      return;
    }
    dispatch({ type: "listen" });
  }

  function blowNow() {
    if (state.phase !== "listening" && state.phase !== "fallback") return;
    dispatch({ type: "blow" });
  }

  function skip() {
    if (state.phase === "celebration" || state.phase === "skipped") return;
    dispatch({ type: "skip" });
    onAdvance();
  }

  const copy = copyFor(state.phase);
  const celebrating = state.phase === "celebration";
  const showSkip = state.phase === "idle" || state.phase === "listening" || state.phase === "fallback" || state.phase === "blowing-out";
  const catalog = cake ? findCatalogCake(cake) : undefined;

  return (
    <BirthdayStageFrame
      ref={levelRef}
      reduced={reduced}
      dim={state.phase === "blowing-out"}
      heading={
        <h2
          key={copy.heading}
          className={`text-balance font-display text-[1.85rem] leading-tight text-[var(--theme-text)] sm:text-5xl ${reduced ? "" : "candle-heading"}`}
          style={stageHeadingStyle}
        >
          {copy.heading}
        </h2>
      }
      dock={
        <>
        <p key={copy.body} className={`stage-copy mx-auto flex min-h-12 max-w-xl items-center justify-center gap-2 text-center font-sans text-sm leading-6 text-[#fff6ea] sm:text-base ${reduced ? "" : "candle-heading"}`} style={stageBodyStyle} aria-live="polite">
          {listening ? (
            <span className="relative inline-flex h-7 w-7 shrink-0 items-center justify-center" aria-hidden="true">
              <span
                className="absolute inset-0 rounded-full border border-[#F2C65D]/80"
                style={{ transform: "scale(calc(1 + var(--blow, 0) * 0.45))" }}
              />
              <span className={`h-2 w-2 rounded-full bg-[#F2C65D] ${reduced ? "" : "candle-listen"}`} />
            </span>
          ) : null}
          {copy.body}
        </p>
        {state.phase === "blowing-out" || celebrating ? (
          <div className="mt-2 flex items-center justify-center gap-2" aria-hidden="true">
            {state.out.map((gone, index) => (
              <span key={index} className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${gone ? "bg-white/25" : "bg-[#F2C65D]"}`} />
            ))}
          </div>
        ) : null}
        <div className="stage-actions mx-auto mt-3 flex min-h-14 w-full max-w-xl flex-col items-center justify-center gap-3 sm:flex-row">
          {celebrating ? (
            <button type="button" className={stagePrimaryButton} onClick={onAdvance}>
              Continue →
            </button>
          ) : null}
          {state.phase === "idle" ? (
            <button type="button" data-testid="blow-candles" className={stagePrimaryButton} onClick={start}>
              <svg viewBox="0 0 32 48" className="h-5 w-3.5" aria-hidden="true">
                <path d="M16 48 C 9 34, 9 16, 16 1 C 23 16, 23 34, 16 48 Z" fill="#fff6d8" />
              </svg>
              Blow out the candles
            </button>
          ) : null}
          {state.phase === "listening" || state.phase === "fallback" ? (
            <button type="button" data-testid="blow-candles" className={`${stagePrimaryButton} ${listening && !reduced ? "candle-listen-btn" : ""}`} onClick={blowNow}>
              Tap to blow
            </button>
          ) : null}
          {showSkip ? (
            <button type="button" className={stageQuietButton} onClick={skip}>
              Skip
            </button>
          ) : null}
        </div>
        <VeluneSignature className="stage-signature relative mb-0 mt-2 text-[#fff6ea]/80 sm:mt-3" />
        </>
      }
    >
      <div className="cake-cluster">
      <div className="cake-group">
      <BirthdayBanner className="cake-banner-blow absolute left-1/2 top-[6%] z-[1] -translate-x-1/2 -translate-y-1/2" />
      <DessertTable className="cake-support" />
      <div className="cake-contact" aria-hidden="true" />
      <div
        className="relative z-10 mx-auto aspect-square w-[72%]"
        style={{ maskImage: "linear-gradient(to bottom, #000 93%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, #000 93%, transparent 100%)" }}
      >
        <CakeStage
          grounded
          image={catalog?.anime}
          cakeId={catalog?.id}
          candleLook={candleLook}
          out={state.out}
          dying={dying}
          leaning={state.phase === "blowing-out"}
          reduced={reduced}
          dark={state.out.every(Boolean)}
          celebrate={celebrating}
        />
      </div>
      </div>
      </div>
    </BirthdayStageFrame>
  );
}
