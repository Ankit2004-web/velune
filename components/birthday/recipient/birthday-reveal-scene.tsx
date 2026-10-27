"use client";

import { useEffect, useRef, useState } from "react";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";

const sparks = [
  { left: "12%", top: "22%", delay: "0.4s", duration: "7s" },
  { left: "84%", top: "18%", delay: "1.6s", duration: "6.2s" },
  { left: "8%", top: "70%", delay: "2.2s", duration: "8s" },
  { left: "90%", top: "64%", delay: "0.8s", duration: "7.4s" },
];

const petals = [
  { left: "18%", delay: "0s", duration: "16s" },
  { left: "74%", delay: "4s", duration: "18s" },
  { left: "88%", delay: "2s", duration: "14s" },
];

function Heart({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="currentColor" />
    </svg>
  );
}

export function BirthdayRevealScene({
  name,
  ageLabel,
  reduced,
  onContinue,
}: {
  name: string;
  ageLabel?: string;
  reduced: boolean;
  onContinue: () => void;
}) {
  const recipient = name.trim() || "you";
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number | null>(null);
  const rise = reduced ? "" : "studio-rise";

  useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  function continueOn() {
    if (leaving) return;
    setLeaving(true);
    timer.current = window.setTimeout(onContinue, reduced ? 0 : 280);
  }

  return (
    <div className="relative z-10 flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-transparent px-4 py-7 text-center text-[var(--theme-text)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px] sm:px-8 sm:py-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,color-mix(in_srgb,var(--theme-bg)_28%,transparent),transparent_62%)]" />
        <span className={`absolute bottom-[18%] left-[8%] h-16 w-16 rounded-full bg-[#E7B84D]/25 blur-2xl ${reduced ? "" : "celebrate-glow"}`} />
        <span className={`absolute bottom-[16%] right-[10%] h-14 w-14 rounded-full bg-[#E7B84D]/20 blur-2xl ${reduced ? "" : "celebrate-glow"}`} style={{ animationDelay: "1.8s" }} />
        {sparks.map((spark) => (
          <span
            key={`${spark.left}-${spark.top}`}
            className={`absolute h-1 w-1 rounded-full bg-[#FFF5ED] ${reduced ? "opacity-70" : "celebrate-twinkle"}`}
            style={{ left: spark.left, top: spark.top, animationDelay: spark.delay, animationDuration: spark.duration }}
          />
        ))}
        {petals.map((petal) => (
          <span
            key={petal.left}
            className={`absolute bottom-[8%] h-2 w-1.5 rounded-full bg-[#F7A7C8]/80 ${reduced ? "" : "celebrate-drift"}`}
            style={{ left: petal.left, animationDelay: petal.delay, animationDuration: petal.duration }}
          />
        ))}
        <span className={`absolute left-[16%] top-[24%] text-[#F7A7C8] ${reduced ? "opacity-70" : "celebrate-twinkle"}`}>
          <Heart className="h-2.5 w-2.5" />
        </span>
        <span className={`absolute right-[18%] top-[30%] text-[#E94F91] ${reduced ? "opacity-60" : "celebrate-twinkle"}`} style={{ animationDelay: "1.4s" }}>
          <Heart className="h-2 w-2" />
        </span>
      </div>

      <div className={`relative z-[1] mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center transition duration-300 ${leaving ? "translate-y-2 opacity-0" : ""}`}>
        <div className={rise}>
          <Heart className="mx-auto mb-3 h-3.5 w-3.5 text-[#E7B84D]" />
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-[#E7B84D] sm:text-xs">The room is ready</p>
        </div>
        <h1 className={`mt-4 font-display text-[clamp(2.6rem,7vw,4.6rem)] leading-[1.02] text-[#FFF5ED] ${rise} ${reduced ? "" : "studio-delay-1"}`}>
          Yay, you&apos;re here
        </h1>
        <p className={`mt-4 max-w-md text-sm leading-7 text-[#F7E7F2] sm:text-base ${rise} ${reduced ? "" : "studio-delay-2"}`}>
          {recipient}, this little celebration was set just for you.
        </p>
        {ageLabel ? <p className="mt-2 text-sm text-[#C8B4D8]">{ageLabel}</p> : null}
        <div className={`mt-5 flex items-center gap-3 text-[#E7B84D] ${rise} ${reduced ? "" : "studio-delay-3"}`} aria-hidden="true">
          <span className="h-px w-10 bg-[#E7B84D]/55" />
          <Heart className="h-3 w-3" />
          <span className="h-px w-10 bg-[#E7B84D]/55" />
        </div>
        <button
          type="button"
          className={`relative z-[2] mt-8 inline-flex h-12 min-h-11 min-w-52 items-center justify-center rounded-full bg-[var(--theme-primary)] px-8 text-sm font-semibold text-[#FFF5ED] shadow-[0_16px_28px_-16px_color-mix(in_srgb,var(--theme-primary)_75%,transparent)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E7B84D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12091D] active:translate-y-px disabled:opacity-80 ${rise} ${reduced ? "" : "studio-delay-4"}`}
          disabled={leaving}
          onClick={continueOn}
        >
          See the cake →
        </button>
        <VeluneSignature className={`mt-6 text-[#C8B4D8]/80 sm:mt-8 ${rise} ${reduced ? "" : "studio-delay-5"}`} />
      </div>
    </div>
  );
}
