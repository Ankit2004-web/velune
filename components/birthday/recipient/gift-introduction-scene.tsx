import { IntroAtmosphere } from "@/components/birthday/recipient/intro-atmosphere";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";
import { t } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

export function GiftIntroductionScene({
  locale,
  reduced,
  onContinue,
  onPlayMusic,
}: {
  locale: Locale | string;
  reduced: boolean;
  onContinue: () => void;
  onPlayMusic: () => void;
}) {
  return (
    <div className="absolute inset-0 flex flex-col">
      <IntroAtmosphere reduced={reduced} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[min(92%,40rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#140826]/45 blur-2xl" aria-hidden="true" />

      <div className={`relative z-10 flex flex-1 flex-col items-center justify-center px-5 text-center ${reduced ? "" : "velune-enter"}`}>
        <div className="flex flex-col items-center gap-2 text-[#F1ECFC]/75">
          <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#D7A23B]" aria-hidden="true">
            <path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="currentColor" />
          </svg>
          <p className="flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.34em] sm:text-xs">
            <span className="h-px w-8 bg-[#F1ECFC]/35" />
            For you
            <span className="h-px w-8 bg-[#F1ECFC]/35" />
          </p>
        </div>

        <h2 className="mt-5 max-w-3xl font-display text-[2.05rem] leading-[1.08] text-[#F7F4FF] sm:text-6xl">
          <span className="sm:hidden">
            Something special,
            <br />
            just for you.
          </span>
          <span className="hidden sm:inline">
            Something special, just
            <br />
            for you.
          </span>
        </h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-[#F1ECFC]/80 sm:text-base">Every memory inside was chosen with love.</p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            className="inline-flex h-12 min-h-11 min-w-40 items-center justify-center rounded-full bg-gradient-to-r from-[#f06a9a] to-[#e24b84] px-7 text-sm font-semibold text-white shadow-[0_16px_32px_-12px_rgba(232,85,140,0.95)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px"
            onClick={onContinue}
          >
            {t(locale, "continue")} →
          </button>
          <button
            type="button"
            className="inline-flex h-12 min-h-11 items-center justify-center gap-2 rounded-full border border-white/25 bg-[#2B1559]/35 px-5 text-sm font-semibold text-[#F1ECFC] transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] active:translate-y-px"
            onClick={onPlayMusic}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10 15.2V9.2l5.2-1.2v5.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              <circle cx="10" cy="15.2" r="1.3" fill="currentColor" />
              <circle cx="15.2" cy="13.2" r="1.3" fill="currentColor" />
            </svg>
            Play music
          </button>
        </div>
      </div>
      <VeluneSignature className="relative z-10 mb-6 mt-0" />
    </div>
  );
}
