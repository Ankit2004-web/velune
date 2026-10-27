"use client";

import { useEffect, useRef, useState } from "react";
import { EnvelopeArt } from "@/components/birthday/recipient/envelope-art";
import { GiftHero } from "@/components/birthday/recipient/gift-hero";
import { SealedAtmosphere } from "@/components/birthday/recipient/sealed-atmosphere";
import { GiftIntroductionScene } from "@/components/birthday/recipient/gift-introduction-scene";
import { OpenGiftButton } from "@/components/birthday/recipient/open-gift-button";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

type Phase = "lightsOff" | "lighting" | "sealed" | "opening";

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
  themeSlug?: string | null;
  locale: Locale | string;
  reduced: boolean;
  onContinue: () => void;
  onPlayMusic: () => void;
}) {
  const [phase, setPhase] = useState<Phase>("lightsOff");
  const [blooming, setBlooming] = useState(false);
  const dark = phase === "lightsOff" || phase === "lighting";
  const opening = phase === "opening";

  useEffect(() => {
    if (phase !== "lighting") return undefined;
    const timer = window.setTimeout(() => setPhase("sealed"), 1900);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (!blooming) return undefined;
    const timer = window.setTimeout(() => setBlooming(false), 2600);
    return () => window.clearTimeout(timer);
  }, [blooming]);

  const continueRef = useRef(onContinue);
  continueRef.current = onContinue;

  useEffect(() => {
    if (phase !== "opening") return undefined;
    const timer = window.setTimeout(() => continueRef.current(), reduced ? 200 : 1500);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  function turnLights() {
    if (phase !== "lightsOff") return;
    onPlayMusic();
    if (reduced) {
      setPhase("sealed");
      return;
    }
    setBlooming(true);
    setPhase("lighting");
  }

  function beginOpen() {
    if (phase !== "sealed") return;
    setPhase("opening");
  }

  return (
    <div
      data-phase={phase}
      className={`relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-x-hidden overflow-y-auto rounded-[22px] text-center sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px] ${
        dark
          ? "border border-[#D6AD63]/35 bg-[#100817] text-[#FFF6EA] shadow-[0_30px_80px_-40px_rgba(16,11,24,0.45)]"
          : "z-10 items-center border border-[color-mix(in_srgb,var(--theme-accent)_40%,transparent)] bg-transparent px-5 py-8 text-[var(--theme-text)] sm:px-10 sm:py-10 [@media(max-height:560px)]:py-3 [@media(max-height:560px)]:sm:py-3"
      } room-shell`}
    >
      {dark ? (
        <GiftIntroductionScene reduced={reduced} busy={phase === "lighting"} onLights={turnLights} />
      ) : (
        <>
          <SealedAtmosphere reduced={reduced} />
          <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center">
            <GiftHero name={name} themeName={themeName} reduced={reduced} />
            <div className={`relative mt-1 w-full max-w-3xl ${reduced ? "" : "studio-rise studio-delay-3"}`}>
              <div className="pointer-events-none absolute left-1/2 top-[62%] h-10 w-[68%] -translate-x-1/2 rounded-[100%] bg-black/25 blur-md" />
              <button
                type="button"
                className="gift-hover w-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-primary)] disabled:cursor-default"
                aria-label={t(locale, "openSurprise")}
                disabled={opening}
                onClick={beginOpen}
              >
                <EnvelopeArt open={opening} breaking={opening} reduced={reduced} />
              </button>
            </div>
            <p className={`relative z-10 mt-1 font-sans text-sm text-[var(--theme-muted)] ${reduced ? "" : "studio-rise studio-delay-4"}`}>Tap the seal, then open your surprise.</p>
            <div className={`relative z-10 ${reduced ? "" : "studio-rise studio-delay-5"}`}>
              <OpenGiftButton label={t(locale, "openSurprise")} disabled={opening} onClick={beginOpen} />
            </div>
          </div>
          <VeluneSignature className="text-[var(--theme-muted)]" />
        </>
      )}
      {blooming ? <div className="room-bloom" aria-hidden="true" /> : null}
    </div>
  );
}
