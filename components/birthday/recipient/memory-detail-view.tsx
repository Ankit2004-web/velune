"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MemoryFallback } from "@/components/birthday/recipient/memory-fallback";
import { memoryPhotoSources, memoryPlaybackSources } from "@/lib/memory-media";
import type { TimelineMemory } from "@/components/birthday/recipient/timeline-memory-card";

export function MemoryDetailView({
  memory,
  index,
  allowDownload,
  onClose,
}: {
  memory: TimelineMemory;
  index: number;
  allowDownload: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const photos = memoryPhotoSources(memory);
  const videos = memoryPlaybackSources(memory);
  const [photoAttempt, setPhotoAttempt] = useState(0);
  const [videoAttempt, setVideoAttempt] = useState(0);
  const photo = memory.kind === "video" ? "" : photos[photoAttempt] || "";
  const videoSrc = videos[videoAttempt] || "";
  const poster = photos[0] || memory.posterUrl;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab" || !dialogRef.current) return;
    const items = [...dialogRef.current.querySelectorAll<HTMLElement>("button, a[href], video")].filter(
      (item) => !item.hasAttribute("disabled"),
    );
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0c0718]/75 p-3 sm:items-center sm:p-6" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="memory-detail-title"
        className="max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-[#f3c6da]/40 bg-[#1a0b36] p-4 text-left shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:p-6"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            {memory.date ? <p className="font-sans text-sm tracking-wide text-[#D7A23B]">{memory.date}</p> : null}
            <h3 id="memory-detail-title" className="font-display text-3xl text-[#F7F4FF] sm:text-4xl">
              {memory.title || "A memory"}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="inline-flex h-11 min-w-11 items-center justify-center rounded-full bg-[#F1ECFC] px-4 text-sm font-semibold text-[#2B1559] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC]"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div className="overflow-hidden rounded-[22px] bg-[#140826]">
          {memory.kind === "video" && videoSrc ? (
            <video className="max-h-[52vh] w-full bg-black" src={videoSrc} poster={poster} controls playsInline onError={() => setVideoAttempt((current) => current + 1)} />
          ) : photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={memory.title || memory.caption || "Memory photo"} className="max-h-[52vh] w-full object-contain" onError={() => setPhotoAttempt((current) => current + 1)} />
          ) : (
            <div className="aspect-[16/10]">
              <MemoryFallback variant={index} idPrefix={`detail-${memory.id}`} />
            </div>
          )}
        </div>
        {memory.caption ? <p className="mt-4 font-sans text-base leading-7 text-[#F1ECFC]/85">{memory.caption}</p> : null}
        {allowDownload && memory.url ? (
          <a className="mt-4 inline-block font-sans text-sm font-semibold text-[#F1ECFC] underline" href={memory.url} download>
            Download
          </a>
        ) : null}
      </div>
    </div>
  );
}
