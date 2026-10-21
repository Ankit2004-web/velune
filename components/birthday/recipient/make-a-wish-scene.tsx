"use client";

import { useRef, useState } from "react";
import { MagicLamp } from "@/components/birthday/recipient/magic-lamp";
import { WishScenery } from "@/components/birthday/recipient/wish-scenery";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

export function MakeAWishScene({
  locale,
  reduced,
  onContinue,
}: {
  locale: Locale | string;
  reduced: boolean;
  onContinue: () => void;
}) {
  const locked = useRef(false);
  const [busy, setBusy] = useState(false);

  function advance() {
    if (locked.current) return;
    locked.current = true;
    setBusy(true);
    onContinue();
  }

  return (
    <div className={`relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[#e7b6d8]/25 bg-[#14082e] shadow-[inset_0_0_0_1px_rgba(232,85,140,0.15),0_0_40px_rgba(91,50,196,0.25)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px] ${reduced ? "" : "wish-scene"}`}>
      <WishScenery reduced={reduced} />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-2 px-4 py-6 lg:flex-row lg:gap-6 lg:px-10">
        <div className={`relative h-72 w-full max-w-md sm:h-96 lg:h-[32rem] lg:flex-1 ${reduced ? "" : "wish-rise"}`}>
          <span className="absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full bg-[#c084fc]/25 blur-3xl" />
          <img
            src="/wish/genie.png"
            alt=""
            className={`absolute bottom-8 left-1/2 h-[88%] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_18px_24px_rgba(40,10,70,0.45)] ${reduced ? "" : "wish-float"}`}
          />
          <MagicLamp reduced={reduced} className="absolute bottom-1 left-[14%] w-28 sm:left-[18%] sm:w-36" />
          <span className={`absolute right-[18%] top-[18%] h-2 w-2 rounded-full bg-[#fff6d8] ${reduced ? "" : "reveal-spark"}`} />
          <span className={`absolute right-[24%] top-[28%] h-1.5 w-1.5 rounded-full bg-[#ffe08a] ${reduced ? "" : "reveal-spark"}`} style={{ animationDelay: "0.8s" }} />
        </div>

        <div className={`flex w-full max-w-md flex-col items-center px-2 text-center lg:flex-1 ${reduced ? "" : "wish-rise"}`} style={reduced ? undefined : { animationDelay: "280ms" }}>
          <div className="mb-4 flex items-center gap-3 text-[#D7A23B]">
            <span className="h-px w-10 bg-[#D7A23B]/70" />
            <svg viewBox="0 0 24 24" className={`h-4 w-4 ${reduced ? "" : "wish-glow"}`} aria-hidden="true">
              <path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" />
            </svg>
            <span className="h-px w-10 bg-[#D7A23B]/70" />
          </div>
          <h2 className="font-display text-[2.7rem] leading-none text-[#F7F4FF] sm:text-6xl lg:text-7xl">Make a wish</h2>
          <p className="mt-4 max-w-[27rem] text-[15px] leading-7 text-[#F1ECFC]/80 sm:text-lg">
            Close your eyes, take a deep breath, and let your wish rise with the stars.
          </p>
          <button
            type="button"
            disabled={busy}
            className="mt-8 inline-flex h-14 w-full max-w-[22rem] items-center justify-center rounded-full border border-[#e2b65a]/80 bg-gradient-to-r from-[#f3a0c2] via-[#E8558C] to-[#d63d78] text-base font-semibold text-white shadow-[0_18px_36px_-14px_rgba(232,85,140,0.95)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_40px_-12px_rgba(232,85,140,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px disabled:translate-y-0 disabled:opacity-80 sm:h-[4.5rem] sm:text-lg"
            onClick={advance}
          >
            {t(locale, "continue")} →
          </button>
        </div>
      </div>
      <VeluneSignature className="relative z-10 mb-4 mt-0" />
    </div>
  );
}
