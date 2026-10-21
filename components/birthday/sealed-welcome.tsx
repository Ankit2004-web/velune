"use client";

import { useEffect, useState } from "react";
import { GiftBox } from "@/components/birthday/recipient/gift-box";
import { GiftHero } from "@/components/birthday/recipient/gift-hero";
import { GiftIntroductionScene } from "@/components/birthday/recipient/gift-introduction-scene";
import { OpenGiftButton } from "@/components/birthday/recipient/open-gift-button";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

type Phase = "sealed" | "opening" | "introduced";

export function SealedWelcome({
  name,
  themeName,
  locale,
  reduced,
  onContinue,
  onPlayMusic,
}: {
  name: string;
  themeName: string;
  locale: Locale | string;
  reduced: boolean;
  onContinue: () => void;
  onPlayMusic: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("sealed");
  const opening = phase !== "sealed";

  useEffect(() => {
    if (phase !== "opening") return undefined;
    const timer = window.setTimeout(() => setPhase("introduced"), 720);
    return () => window.clearTimeout(timer);
  }, [phase]);

  function beginOpen() {
    if (phase !== "sealed") return;
    setPhase(reduced ? "introduced" : "opening");
  }

  return (
    <div
      className={`relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.22),rgba(43,21,89,0.94)_58%)] text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px] ${phase === "introduced" ? "" : "items-center px-5 py-8 sm:px-10 sm:py-10"}`}
      style={{ color: "var(--theme-text, #F7F4FF)" }}
    >
      {phase === "introduced" ? (
        <GiftIntroductionScene locale={locale} reduced={reduced} onContinue={onContinue} onPlayMusic={onPlayMusic} />
      ) : (
        <>
          <div className="flex w-full flex-1 flex-col items-center justify-center">
            <GiftHero name={name} themeName={themeName} />
            <button
              type="button"
              className="group mt-8 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-4 focus-visible:ring-offset-[#2B1559] disabled:cursor-default sm:mt-10"
              aria-label={t(locale, "openSurprise")}
              disabled={opening}
              onClick={beginOpen}
            >
              <span className={reduced || opening ? "block" : "block transition duration-300 group-hover:-translate-y-1.5"}>
                <GiftBox open={opening} reduced={reduced} />
              </span>
            </button>
            <p className="mt-3 font-sans text-base font-semibold text-[#F1ECFC]/80 sm:text-lg">Tap the box to open</p>
            <OpenGiftButton label={t(locale, "openSurprise")} disabled={opening} onClick={beginOpen} />
            {phase === "opening" ? (
              <button
                type="button"
                className="mt-4 min-h-11 text-sm font-semibold text-[#F1ECFC]/80 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC]"
                onClick={() => setPhase("introduced")}
              >
                Skip animation
              </button>
            ) : null}
          </div>
          <VeluneSignature />
        </>
      )}
    </div>
  );
}
