"use client";

import { useEffect, useRef, useState } from "react";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";

const candles = [
  { height: "h-28 sm:h-36", delay: "0s", duration: "0.72s" },
  { height: "h-32 sm:h-44", delay: "0.18s", duration: "0.9s" },
  { height: "h-36 sm:h-52", delay: "0.08s", duration: "0.64s" },
  { height: "h-32 sm:h-40", delay: "0.32s", duration: "0.84s" },
  { height: "h-28 sm:h-36", delay: "0.12s", duration: "0.76s" },
];

function Flame({ index, delay, duration, gust }: { index: number; delay: string; duration: string; gust: boolean }) {
  const gradientId = `candle-flame-${index}`;
  return (
    <span className="relative mb-0.5 block h-10 w-8" aria-hidden="true">
      <span className="absolute left-1/2 top-1 h-8 w-8 -translate-x-1/2 rounded-full bg-[#ffe08a]/70 blur-md" />
      <svg viewBox="0 0 32 48" className={`absolute bottom-0 left-1/2 h-10 w-7 -translate-x-1/2 ${gust ? "candle-gust" : "candle-flame"}`} style={{ animationDelay: delay, animationDuration: duration }}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#D7A23B" />
            <stop offset="45%" stopColor="#ffb703" />
            <stop offset="100%" stopColor="#fff8e4" />
          </linearGradient>
        </defs>
        <path d="M16 46 C 6 32, 7 18, 16 2 C 25 18, 26 32, 16 46 Z" fill={`url(#${gradientId})`} />
        <path d="M16 40 C 11 32, 12 22, 16 12 C 20 22, 21 32, 16 40 Z" fill="#fff6d8" opacity="0.9" />
      </svg>
    </span>
  );
}

function HeroCandle({
  index,
  lit,
  gust,
  reduced,
}: {
  index: number;
  lit: boolean;
  gust: boolean;
  reduced: boolean;
}) {
  const candle = candles[index];
  return (
    <div className="flex w-9 flex-col items-center sm:w-12">
      <div className="relative flex h-10 items-end justify-center">
        {lit ? (
          <Flame index={index} delay={candle.delay} duration={reduced ? "0s" : candle.duration} gust={gust && !reduced} />
        ) : (
          <span className={`absolute bottom-0 h-8 w-3 rounded-full bg-white/30 blur-[1px] ${reduced ? "opacity-0" : "candle-smoke"}`} style={{ animationDelay: `${index * 0.08}s` }} />
        )}
      </div>
      <div className={`relative w-3.5 overflow-hidden rounded-full bg-gradient-to-r from-[#f7b7cf] via-[#fff0f6] to-[#e25586] shadow-[0_0_18px_rgba(255,176,80,0.35)] sm:w-4 ${candle.height}`}>
        <span className="absolute inset-y-0 left-1 w-px bg-white/70" />
        <svg viewBox="0 0 20 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M4 4 C 16 16, 2 28, 16 40 C 2 52, 16 64, 4 76 C 16 88, 2 100, 16 116" fill="none" stroke="#D7A23B" strokeWidth="1.4" />
        </svg>
        <span className="absolute -top-1 left-1/2 h-2 w-px -translate-x-1/2 bg-[#241F33]" />
      </div>
    </div>
  );
}

export function BlowCandlesScene({
  reduced,
  onBlow,
  onAdvance,
}: {
  reduced: boolean;
  onBlow: () => void;
  onAdvance: () => void;
}) {
  const [phase, setPhase] = useState<"lit" | "blowing" | "out">("lit");
  const [out, setOut] = useState<boolean[]>(() => candles.map(() => false));
  const timers = useRef<number[]>([]);
  const locked = useRef(false);

  useEffect(() => {
    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  function blow() {
    if (locked.current) return;
    locked.current = true;
    onBlow();
    if (reduced) {
      setOut(candles.map(() => true));
      setPhase("out");
      return;
    }
    setPhase("blowing");
    candles.forEach((_, index) => {
      const id = window.setTimeout(() => {
        setOut((current) => current.map((value, item) => (item === index ? true : value)));
      }, 380 + index * 130);
      timers.current.push(id);
    });
    timers.current.push(window.setTimeout(() => setPhase("out"), 380 + candles.length * 130 + 220));
  }

  const wished = phase === "out";

  return (
    <div className={`relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[#e7b6d8]/30 bg-[#160a30] shadow-[inset_0_0_0_1px_rgba(232,85,140,0.16),0_0_36px_rgba(91,50,196,0.28)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px] ${phase === "blowing" ? "candle-dim" : ""}`}>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.22),transparent_42%),radial-gradient(ellipse_at_top,rgba(91,50,196,0.35),transparent_50%),linear-gradient(180deg,#2a1460,#140826_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_46%,rgba(8,4,18,0.5)_100%)]" />
        <span className="absolute left-[4%] top-[46%] hidden h-16 w-10 rounded-md bg-gradient-to-b from-[#fff1c4] to-[#d7a23b] opacity-80 shadow-[0_0_24px_rgba(255,214,120,0.7)] sm:block" />
        <span className="absolute right-[5%] top-[42%] hidden h-14 w-9 rounded-md bg-gradient-to-b from-[#fff1c4] to-[#d7a23b] opacity-70 shadow-[0_0_24px_rgba(255,214,120,0.65)] sm:block" />
        <span className="absolute bottom-[18%] left-[4%] h-16 w-16 rounded-full bg-[#E8558C]/50 blur-md" />
        <span className="absolute bottom-[16%] right-[5%] h-14 w-14 rounded-full bg-[#f3a0c2]/50 blur-md" />
        <svg viewBox="0 0 64 64" className="absolute right-[14%] top-[12%] h-10 w-10 text-[#f8e7b0]/80">
          <path d="M40 12 A 18 18 0 1 0 52 36 A 14 14 0 1 1 40 12 Z" fill="currentColor" />
        </svg>
        {["18%", "30%", "68%", "78%"].map((left, index) => (
          <span key={left} className={`absolute h-2.5 w-2.5 text-[#E8558C] ${reduced ? "" : "reveal-heart"}`} style={{ left, top: `${20 + index * 8}%`, animationDelay: `${index * 0.4}s` }}>
            <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="currentColor" /></svg>
          </span>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-6 text-center">
        <div className="mb-3 flex items-center gap-3 text-[#D7A23B]">
          <span className="h-px w-8 bg-[#D7A23B]/70" />
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden="true"><path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" /></svg>
          <span className="h-px w-8 bg-[#D7A23B]/70" />
        </div>
        <h2 className="font-display text-4xl text-[#F7F4FF] sm:text-6xl">Blow the candles</h2>

        <div className="relative mt-4 flex items-end justify-center gap-2 sm:mt-6 sm:gap-5">
          <span className={`pointer-events-none absolute left-1/2 top-6 h-28 w-64 -translate-x-1/2 rounded-full bg-[#ffb703]/25 blur-3xl ${wished ? "opacity-20" : ""}`} />
          {candles.map((_, index) => (
            <HeroCandle key={index} index={index} lit={!out[index]} gust={phase === "blowing"} reduced={reduced} />
          ))}
        </div>

        <div className="relative -mt-2 h-16 w-56 sm:h-20 sm:w-72" aria-hidden="true">
          <div className="absolute inset-x-6 top-0 h-12 rounded-[50%] bg-gradient-to-b from-[#f7c5d8] to-[#c9b6e8] shadow-[0_16px_24px_-18px_rgba(0,0,0,0.8)]" />
          <span className="absolute left-8 top-1 h-3 w-3 rounded-full bg-[#E8558C]" />
          <span className="absolute left-16 top-0 h-4 w-4 rounded-full bg-[#f3a0c2]" />
          <span className="absolute right-14 top-1 h-3.5 w-3.5 rounded-full bg-[#a84d86]" />
          <span className="absolute bottom-1 left-1/2 h-3 w-40 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#8a5a12] to-[#f3d48a]" />
        </div>

        {wished ? <p className="mt-3 font-display text-2xl text-[#F7F4FF] sm:text-3xl">Your wish is on its way.</p> : null}
        <p className="mt-3 max-w-xl text-sm leading-6 text-[#F1ECFC]/80 sm:text-lg" aria-live="polite">
          {wished ? "May this year bring you everything your heart hopes for." : "Close your eyes, make a wish, and blow out the candles."}
        </p>

        <div className="mt-5 flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:flex-row">
          {wished ? (
            <button
              type="button"
              className="inline-flex h-14 min-h-11 w-full max-w-[22rem] items-center justify-center rounded-full bg-gradient-to-r from-[#f06a9a] to-[#d63d78] px-6 text-base font-semibold text-white shadow-[0_16px_30px_-14px_rgba(232,85,140,0.95)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px"
              onClick={onAdvance}
            >
              Continue →
            </button>
          ) : (
            <>
              <button
                type="button"
                data-testid="blow-candles"
                disabled={phase !== "lit"}
                className="inline-flex h-14 min-h-11 w-full max-w-[22rem] items-center justify-center rounded-full bg-gradient-to-r from-[#f3a0c2] to-[#E8558C] px-6 text-base font-semibold text-white shadow-[0_16px_30px_-14px_rgba(232,85,140,0.95)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px disabled:translate-y-0 disabled:opacity-70"
                onClick={blow}
              >
                Blow out the candles
              </button>
              <button
                type="button"
                className="inline-flex h-14 min-h-11 w-full max-w-[8.5rem] items-center justify-center rounded-full bg-[#F1ECFC] px-6 text-base font-semibold text-[#2B1559] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px sm:w-auto"
                onClick={onAdvance}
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
