import { CoveredCake } from "@/components/birthday/recipient/covered-cake";
import { RevealAtmosphere } from "@/components/birthday/recipient/reveal-atmosphere";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";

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

  return (
    <div className="relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#160a30] px-4 py-7 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px] sm:px-8 sm:py-8">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,85,140,0.28),transparent_46%),radial-gradient(ellipse_at_top,rgba(91,50,196,0.45),transparent_52%),linear-gradient(180deg,#2a1460_0%,#140826_72%)]" />
        <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(8,4,18,0.55)_100%)]" />
      </div>

      <div className="relative z-[1] mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-[#F1ECFC]/70 sm:text-xs">Happy birthday</p>
        <h1 className="mt-3 font-display text-5xl leading-none text-[#F7F4FF] sm:text-7xl">
          {recipient}
          <svg viewBox="0 0 24 24" className="ml-2 inline-block h-6 w-6 -translate-y-4 text-[#E8558C] sm:h-8 sm:w-8 sm:-translate-y-6" aria-hidden="true">
            <path
              d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z"
              fill="currentColor"
            />
          </svg>
        </h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-[#F1ECFC]/85 sm:text-base sm:leading-7">
          Today is all about you — cake, memories, surprises and a little more love.
        </p>
        {ageLabel ? <p className="mt-2 text-sm text-[#F1ECFC]/70">{ageLabel}</p> : null}

        <div className="relative mt-1 h-[17.5rem] w-full sm:mt-2 sm:h-[22rem]">
          <RevealAtmosphere reduced={reduced} />
          <CoveredCake reduced={reduced} className="absolute bottom-1 left-1/2 z-[2] w-[16rem] -translate-x-1/2 sm:bottom-2 sm:w-[26rem]" />
        </div>

        <button
          type="button"
          className="relative z-[2] inline-flex h-12 min-h-11 min-w-52 items-center justify-center rounded-full bg-gradient-to-r from-[#f06a9a] to-[#d63d78] px-8 text-sm font-semibold text-white shadow-[0_16px_28px_-14px_rgba(232,85,140,0.95)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px"
          onClick={onContinue}
        >
          See the cake →
        </button>
        <VeluneSignature className="mt-4 sm:mt-5" />
      </div>
    </div>
  );
}
