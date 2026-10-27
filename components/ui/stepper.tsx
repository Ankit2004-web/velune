"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M3.5 8.2 L6.4 11.1 L12.5 4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Stepper({
  steps,
  current,
  onSelect,
  layout = "rail",
}: {
  steps: readonly { id: string; label: string }[];
  current: string;
  onSelect?: (id: string) => void;
  layout?: "rail" | "scroll";
}) {
  const currentIndex = Math.max(0, steps.findIndex((step) => step.id === current));
  const currentStep = steps[currentIndex];
  const scroller = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = scroller.current;
    const item = list?.querySelector<HTMLElement>("[aria-current='step']");
    if (!list || !item) return;
    const listBox = list.getBoundingClientRect();
    const itemBox = item.getBoundingClientRect();
    list.scrollLeft += itemBox.left - listBox.left - listBox.width / 2 + itemBox.width / 2;
  }, [current, layout]);

  if (layout === "scroll") {
    return (
      <div className="min-w-0">
        <p className="text-xs text-[#6B6280]">
          Step {currentIndex + 1} of {steps.length}
          {currentStep ? ` · ${currentStep.label}` : ""}
        </p>
        <ol ref={scroller} className="mt-2 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" aria-label="Wizard steps">
          {steps.map((step, index) => {
            const state = index < currentIndex ? "complete" : index === currentIndex ? "current" : "upcoming";
            return (
              <li key={step.id} className="shrink-0" aria-current={state === "current" ? "step" : undefined}>
                <button
                  type="button"
                  onClick={() => onSelect?.(step.id)}
                  className={cn(
                    "flex h-10 items-center gap-2 rounded-full border px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91]",
                    state === "current" && "border-[#F64F91] bg-[#FFF5F8] font-semibold text-[#10091F]",
                    state === "complete" && "border-[#E4D8F2] bg-white text-[#21102F]",
                    state === "upcoming" && "border-[#E4D8F2] bg-white text-[#6B6280]",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-5 w-5 items-center justify-center rounded-full text-[11px]",
                      state === "current" && "bg-[#F64F91] text-white",
                      state === "complete" && "bg-[#432078] text-white",
                      state === "upcoming" && "text-[#8B63C7]",
                    )}
                  >
                    {state === "complete" ? <Check /> : index + 1}
                  </span>
                  {step.label}
                  <span className="sr-only">{state === "complete" ? "Done" : state === "current" ? "Current" : ""}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  return (
    <nav className="rounded-[28px] border border-[#E4D8F2] bg-white p-4 shadow-[0_18px_40px_-30px_rgba(67,32,120,0.55)]" aria-label="Wizard steps">
      <p className="text-[10px] tracking-[0.2em] text-[#8B63C7]">Steps</p>
      <p className="mt-2 font-display text-[1.7rem] leading-none text-[#10091F]">
        {currentIndex + 1} <span className="text-[#C9BDD7]">/ {steps.length}</span>
      </p>
      <p className="mt-1 text-sm text-[#6B6280]">{currentStep?.label}</p>
      <ol className="mt-4">
        {steps.map((step, index) => {
          const state = index < currentIndex ? "complete" : index === currentIndex ? "current" : "upcoming";
          return (
            <li key={step.id} className="relative" aria-current={state === "current" ? "step" : undefined}>
              {index < steps.length - 1 ? (
                <span className="absolute bottom-0 left-[1.35rem] top-9 w-px bg-[#E4D8F2]" aria-hidden="true" />
              ) : null}
              <button
                type="button"
                onClick={() => onSelect?.(step.id)}
                className={cn(
                  "relative flex w-full items-center gap-3 rounded-2xl px-1.5 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91]",
                  state === "current" && "bg-[#FFF5F8]",
                  state !== "current" && "hover:bg-[#F1ECFC]",
                )}
              >
                <span
                  className={cn(
                    "relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                    state === "current" && "bg-[#F64F91] text-white",
                    state === "complete" && "bg-[#432078] text-white",
                    state === "upcoming" && "border border-[#E4D8F2] bg-white text-[#8B63C7]",
                  )}
                >
                  {state === "complete" ? <Check /> : index + 1}
                </span>
                <span
                  className={cn(
                    "min-w-0 flex-1 truncate text-sm",
                    state === "current" && "font-semibold text-[#10091F]",
                    state === "complete" && "text-[#21102F]",
                    state === "upcoming" && "text-[#6B6280]",
                  )}
                >
                  {step.label}
                </span>
                {state === "current" ? <span className="text-[10px] font-medium tracking-[0.14em] text-[#F64F91]">Now</span> : null}
                <span className="sr-only">{state === "complete" ? "Done" : state === "current" ? "Current" : ""}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
