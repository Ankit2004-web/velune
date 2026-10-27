"use client";

import { forwardRef, type PointerEvent, type ReactNode, type Ref } from "react";
import { BirthdayEnvironment } from "@/components/birthday/recipient/birthday-environment";

export const stagePrimaryButton =
  "inline-flex h-14 min-h-11 w-full max-w-[22rem] items-center justify-center gap-2 rounded-full bg-[var(--theme-primary)] px-6 text-base font-semibold text-[var(--theme-bg)] shadow-[0_18px_36px_-16px_rgba(16,8,23,0.65)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)] active:translate-y-px disabled:translate-y-0 disabled:opacity-70";

export const stageQuietButton =
  "inline-flex h-14 min-h-11 w-full max-w-[8.5rem] items-center justify-center rounded-full border border-[var(--theme-accent)]/45 bg-[var(--theme-surface)] px-6 text-base font-semibold text-[var(--theme-text)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--theme-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--theme-bg)] active:translate-y-px sm:w-auto";

export const stageHeadingStyle = { textShadow: "0 2px 18px rgba(42,22,10,0.72), 0 1px 2px rgba(42,22,10,0.55)" };
export const stageBodyStyle = { textShadow: "0 1px 8px rgba(42,22,10,0.65)" };

export const BirthdayStageFrame = forwardRef(function BirthdayStageFrame(
  {
    heading,
    dock,
    children,
    dim = false,
    reduced = false,
    onPointerDown,
    onPointerUp,
  }: {
    heading: ReactNode;
    dock: ReactNode;
    children: ReactNode;
    dim?: boolean;
    reduced?: boolean;
    onPointerDown?: (event: PointerEvent<HTMLDivElement>) => void;
    onPointerUp?: (event: PointerEvent<HTMLDivElement>) => void;
  },
  ref: Ref<HTMLDivElement>,
) {
  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      className={`birthday-stage relative flex h-[calc(100dvh-1.5rem)] min-h-0 flex-col overflow-hidden bg-transparent text-[var(--theme-text)] sm:h-[calc(100dvh-2.5rem)] ${dim ? "candle-dim" : ""}`}
    >
      <BirthdayEnvironment reduced={reduced} />
      <div className="relative z-10 min-h-0 w-full flex-1 overflow-hidden">
        <div className="absolute inset-0">{children}</div>
        <div className="birthday-stage-heading pointer-events-none absolute inset-x-0 top-0 z-20 bg-[linear-gradient(180deg,color-mix(in_srgb,var(--theme-bg)_55%,transparent),transparent)] pb-6 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(1rem,env(safe-area-inset-top))] text-center sm:pt-6">
          {heading}
        </div>
      </div>
      <div className="candle-dock relative z-30 shrink-0 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:py-4">{dock}</div>
    </div>
  );
});
