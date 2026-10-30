"use client";

import { useState } from "react";
import { MemoryFallback } from "@/components/birthday/recipient/memory-fallback";
import { memoryPhotoSources } from "@/lib/memory-media";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";

export type TimelineMemory = BirthdayConfig["memories"][number];

export function TimelineMemoryCard({
  memory,
  index,
  reduced,
  onOpen,
}: {
  memory: TimelineMemory;
  index: number;
  reduced: boolean;
  onOpen: (memory: TimelineMemory, trigger: HTMLButtonElement) => void;
}) {
  const sources = memoryPhotoSources(memory);
  const [attempt, setAttempt] = useState(0);
  const photo = sources[attempt] || "";
  const label = [memory.date, memory.title].filter(Boolean).join(", ") || "Memory";

  return (
    <button
      type="button"
      className={`memory-card group w-full rounded-[26px] border border-[#f3c6da]/35 bg-[linear-gradient(180deg,rgba(43,21,89,0.62),rgba(18,8,36,0.78))] p-3 text-left shadow-[0_22px_40px_-28px_rgba(0,0,0,0.85)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px ${reduced ? "" : "memory-rise"}`}
      style={reduced ? undefined : { animationDelay: `${Math.min(index, 6) * 80}ms` }}
      onClick={(event) => onOpen(memory, event.currentTarget)}
    >
      <span className="relative block aspect-[16/10] overflow-hidden rounded-[22px] bg-[#140826]">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt={memory.title || memory.caption || "Memory photo"}
            className="absolute inset-0 h-full w-full object-cover"
            loading={index > 1 ? "lazy" : "eager"}
            onError={() => setAttempt((current) => current + 1)}
          />
        ) : (
          <MemoryFallback variant={index} idPrefix={`card-${memory.id}`} />
        )}
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_60%,rgba(20,8,30,0.28))]" />
        {memory.kind === "video" ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-[#2B1559]/80 px-3 py-1 font-sans text-xs font-semibold text-[#F7F4FF]">
            Play
          </span>
        ) : null}
      </span>
      <span className="mt-3 flex items-center gap-2 text-[#D7A23B]" aria-hidden="true">
        <span className="h-px w-6 bg-[#D7A23B]/80" />
        <svg viewBox="0 0 24 24" className="h-3 w-3">
          <path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" />
        </svg>
      </span>
      {memory.date ? <span className="mt-2 block font-sans text-sm tracking-wide text-[#D7A23B]">{memory.date}</span> : null}
      <span className="mt-1 block font-display text-2xl text-[#F7F4FF]">{memory.title || label}</span>
      {memory.caption ? <span className="mt-1 line-clamp-3 block font-sans text-sm leading-6 text-[#F1ECFC]/80">{memory.caption}</span> : null}
    </button>
  );
}
