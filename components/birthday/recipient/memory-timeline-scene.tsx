"use client";

import { useEffect, useRef, useState } from "react";
import { MemoryAtmosphere } from "@/components/birthday/recipient/memory-atmosphere";
import { MemoryDetailView } from "@/components/birthday/recipient/memory-detail-view";
import { TimelineMemoryCard, type TimelineMemory } from "@/components/birthday/recipient/timeline-memory-card";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";

export function MemoryTimelineScene({
  memories,
  reduced,
  allowDownload,
  onContinue,
}: {
  memories: TimelineMemory[];
  reduced: boolean;
  allowDownload: boolean;
  onContinue: () => void;
}) {
  const [selected, setSelected] = useState<TimelineMemory | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const advancing = useRef(false);
  const wide = memories.length > 4 ? "xl:grid-cols-3" : "";

  useEffect(() => {
    if (selected) return;
    returnFocus.current?.focus();
  }, [selected]);

  function openMemory(memory: TimelineMemory, trigger: HTMLButtonElement) {
    returnFocus.current = trigger;
    setSelected(memory);
  }

  function continueScene() {
    if (advancing.current) return;
    advancing.current = true;
    onContinue();
  }

  return (
    <div className="relative flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[#e7b6d8]/30 bg-[#160a30] pb-[env(safe-area-inset-bottom)] shadow-[inset_0_0_0_1px_rgba(232,85,140,0.16),0_0_36px_rgba(91,50,196,0.28)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px]">
      <MemoryAtmosphere reduced={reduced} />
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-4 py-6 text-center sm:py-8">
        <div className="flex items-center gap-3 text-[#D7A23B]" aria-hidden="true">
          <span className="h-px w-10 bg-[#D7A23B]/70" />
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
            <path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" />
          </svg>
          <span className="h-px w-10 bg-[#D7A23B]/70" />
        </div>
        <h2 className="mt-3 font-display text-4xl leading-tight text-[#F7F4FF] sm:text-6xl lg:text-7xl">Memory timeline</h2>
        <p className="mt-3 max-w-xl font-sans text-base leading-7 text-[#F1ECFC]/80 sm:text-lg">
          A little collection of moments that became our story.
        </p>

        {memories.length === 0 ? (
          <p className="mt-10 max-w-md font-sans text-sm leading-6 text-[#F1ECFC]/80">No photos were added, but the letter is next.</p>
        ) : (
          <div className={`mt-8 grid w-full grid-cols-1 gap-4 md:grid-cols-2 ${wide}`}>
            {memories.map((memory, index) => (
              <TimelineMemoryCard key={memory.id} memory={memory} index={index} reduced={reduced} onOpen={openMemory} />
            ))}
          </div>
        )}

        <button
          type="button"
          className="mt-8 inline-flex h-14 min-h-11 w-full max-w-[22rem] items-center justify-center rounded-full bg-gradient-to-r from-[#f3a0c2] to-[#E8558C] px-6 text-base font-semibold text-white shadow-[0_16px_30px_-14px_rgba(232,85,140,0.95),inset_0_1px_0_rgba(255,236,170,0.45)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px"
          onClick={continueScene}
        >
          Continue →
        </button>
      </div>
      <VeluneSignature className="relative z-10 mb-4 mt-2" />
      {selected ? (
        <MemoryDetailView
          memory={selected}
          index={Math.max(0, memories.findIndex((item) => item.id === selected.id))}
          allowDownload={allowDownload}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </div>
  );
}
