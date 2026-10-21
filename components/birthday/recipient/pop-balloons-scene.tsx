"use client";

import { useState } from "react";
import { AnimatedBalloon } from "@/components/birthday/recipient/animated-balloon";
import { messageForBalloon } from "@/components/birthday/recipient/balloon-messages";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";

const particles = [
  { left: "18%", top: "22%", color: "#D7A23B", delay: "0s" },
  { left: "74%", top: "18%", color: "#E8558C", delay: "1.1s" },
  { left: "28%", top: "62%", color: "#F1ECFC", delay: "0.4s" },
  { left: "80%", top: "58%", color: "#D7A23B", delay: "1.6s" },
  { left: "48%", top: "30%", color: "#E8558C", delay: "0.8s" },
  { left: "62%", top: "70%", color: "#F1ECFC", delay: "2s" },
];

export function PopBalloonsScene({
  count,
  reduced,
  onAdvance,
}: {
  count: number;
  reduced: boolean;
  onAdvance: () => void;
}) {
  const [popped, setPopped] = useState<number[]>([]);
  const [latest, setLatest] = useState<number | null>(null);
  const [nudge, setNudge] = useState(0);
  const total = Math.min(10, Math.max(1, count));
  const done = popped.length >= total;
  const balloons = Array.from({ length: total }, (_, index) => index);

  function pop(index: number) {
    if (popped.includes(index)) return;
    setPopped((current) => [...current, index]);
    setLatest(index);
    setNudge((value) => value + 1);
  }

  function isNearby(index: number) {
    if (latest === null || index === latest) return false;
    const distance = Math.abs(index - latest);
    return distance === 1 || distance === 2 || distance === 4;
  }

  return (
    <div className="relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.18),rgba(43,21,89,0.94)_58%)] px-4 py-8 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px] sm:px-8">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span
          className={`absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl transition-colors duration-700 ${done ? "bg-[#D7A23B]/20" : "bg-[#E8558C]/20"}`}
        />
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(12,7,24,0.42)_100%)]" />
        {particles.map((particle) => (
          <span
            key={`${particle.left}-${particle.top}`}
            className={`absolute h-1.5 w-1.5 rounded-full ${reduced ? "" : "velune-float"}`}
            style={{ left: particle.left, top: particle.top, background: particle.color, animationDelay: particle.delay, opacity: 0.7 }}
          />
        ))}
      </div>

      <div className="relative z-[1] mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#F1ECFC]/70 sm:text-xs">
          A little celebration · 1 of 6
        </p>
        <h2 className="mt-3 font-display text-4xl text-[#F7F4FF] sm:text-5xl">Pop the balloons</h2>
        <p className="mt-3 max-w-md text-sm leading-6 text-[#F1ECFC]/75 sm:text-base">
          Tap each balloon to reveal a little joy.
        </p>

        <div className="relative mt-6 grid w-full max-w-2xl grid-cols-2 gap-x-2 gap-y-1 sm:grid-cols-4 sm:gap-x-4">
          {balloons.map((index) => (
            <AnimatedBalloon
              key={index}
              index={index}
              popped={popped.includes(index)}
              wave={nudge}
              nearby={isNearby(index)}
              reduced={reduced}
              onPop={pop}
            />
          ))}
        </div>

        <div className="mt-2 flex items-center justify-center gap-2" aria-hidden="true">
          {balloons.map((index) => (
            <span
              key={index}
              className={`h-2.5 w-2.5 rounded-full border border-[#F1ECFC]/40 ${popped.includes(index) ? "border-[#E8558C] bg-[#E8558C]" : "bg-transparent"}`}
            />
          ))}
        </div>
        <p className="mt-3 text-sm font-medium text-[#F1ECFC]/80" aria-live="polite">
          {popped.length} of {total} popped
        </p>

        <p
          key={done ? "done" : (latest ?? "empty")}
          className="balloon-message mt-4 min-h-7 text-base text-[#F7F4FF] sm:text-lg"
          aria-live="polite"
        >
          {done ? "A little joy, just for you." : latest === null ? "\u00a0" : messageForBalloon(latest)}
        </p>
        {done ? <p className="text-sm text-[#F1ECFC]/75">Every pop was a wish, saved for you.</p> : null}

        <button
          type="button"
          className="mt-5 inline-flex h-12 min-h-11 items-center justify-center rounded-full bg-[#F1ECFC] px-6 text-sm font-semibold text-[#2B1559] shadow-[0_12px_24px_-16px_rgba(241,236,252,0.9)] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559]"
          onClick={onAdvance}
        >
          {done ? "Continue →" : "Skip balloons →"}
        </button>
      </div>
      <VeluneSignature />
    </div>
  );
}
