"use client";

import { useEffect, useRef, useState } from "react";
import { FinaleAtmosphere } from "@/components/birthday/recipient/finale-atmosphere";
import { GlassHeart } from "@/components/birthday/recipient/glass-heart";
import { VeluneSignature } from "@/components/birthday/recipient/velune-signature";
import { useToast } from "@/components/ui/toast";
import { api } from "@/lib/api-client";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";

type Reaction = "heart" | "celebrate" | "thanks";

const reactions: { id: Reaction; label: string }[] = [
  { id: "heart", label: "Heart" },
  { id: "celebrate", label: "Celebrate" },
  { id: "thanks", label: "Thanks" },
];

const reportReasons = ["Inappropriate content", "Spam or misleading", "Something else"];

export function FinaleScene({
  slug,
  name,
  reduced,
  allowShare,
  allowDownload,
  memories,
  onReplay,
}: {
  slug: string;
  name: string;
  reduced: boolean;
  allowShare: boolean;
  allowDownload: boolean;
  memories: BirthdayConfig["memories"];
  onReplay: () => void;
}) {
  const { push } = useToast();
  const [reaction, setReaction] = useState<Reaction | null>(null);
  const [pending, setPending] = useState(false);
  const [notice, setNotice] = useState("");
  const [burst, setBurst] = useState(0);
  const [reportOpen, setReportOpen] = useState(false);
  const [reason, setReason] = useState(reportReasons[0]);
  const [details, setDetails] = useState("");
  const [reporting, setReporting] = useState(false);
  const sending = useRef(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!reportOpen) return;
    dialogRef.current?.querySelector<HTMLElement>("select")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setReportOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reportOpen]);

  async function choose(next: Reaction) {
    if (sending.current || reaction === next) return;
    sending.current = true;
    setPending(true);
    try {
      await api.sendReaction(slug, next);
      setReaction(next);
      setBurst((value) => value + 1);
      setNotice("Your reaction has been sent.");
      push("Your reaction has been sent.", "success");
    } catch {
      setNotice("The reaction could not be sent.");
      push("The reaction could not be sent.", "error");
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      push("Link copied.", "success");
    } catch {
      push("Could not copy the link.", "error");
    }
  }

  async function submitReport() {
    if (reporting) return;
    setReporting(true);
    const message = `${reason}${details.trim() ? `: ${details.trim()}` : ""}`.slice(0, 240);
    try {
      await api.reportBirthday(slug, message);
      setReportOpen(false);
      setDetails("");
      push("Report sent.", "success");
    } catch {
      push("The report could not be sent.", "error");
    } finally {
      setReporting(false);
    }
  }

  return (
    <div className="relative z-10 flex min-h-[calc(100dvh-1.5rem)] flex-col overflow-hidden rounded-[22px] border border-[color-mix(in_srgb,var(--theme-accent)_35%,transparent)] bg-transparent pb-[env(safe-area-inset-bottom)] sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[32px]">
      <FinaleAtmosphere reduced={reduced} />
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-6 text-center">
        <GlassHeart reduced={reduced} burst={burst} />
        <h2 className="mt-2 font-display text-[2.5rem] leading-tight text-[var(--theme-text)] sm:text-6xl">Happy Birthday, {name || "you"}</h2>
        <p className="mt-3 max-w-xl font-sans text-[15px] leading-6 text-[#F8DCE8] sm:text-xl">May this year be kind. Send a small reaction if you want to.</p>
        <div className="mt-6 flex w-full max-w-xl flex-col items-center justify-center gap-3 sm:flex-row">
          {reactions.map((item) => {
            const selected = reaction === item.id;
            const tone =
              item.id === "heart"
                ? "border border-[#ffd0e2]/70 bg-gradient-to-r from-[#f34d91] to-[#E8558C] text-white shadow-[0_12px_28px_-12px_rgba(232,85,140,0.95)]"
                : item.id === "celebrate"
                  ? "border border-[#D7A23B] bg-[#2B1559]/70 text-[#F1ECFC]"
                  : "border border-transparent bg-[#F1ECFC] text-[#2B1559]";
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`reaction-${item.id}`}
                aria-pressed={selected}
                disabled={pending}
                className={`inline-flex h-14 min-h-11 w-full max-w-[16rem] items-center justify-center gap-2 rounded-full px-5 text-base font-semibold transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#2B1559] active:translate-y-px disabled:opacity-70 sm:w-auto sm:min-w-36 ${tone} ${selected ? "ring-2 ring-[#fff6d4]" : ""}`}
                onClick={() => void choose(item.id)}
              >
                {item.id === "heart" ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="currentColor" />
                  </svg>
                ) : null}
                {item.id === "celebrate" ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#D7A23B]" aria-hidden="true">
                    <path d="M12 1 L13.6 9.2 L22 12 L13.6 14.8 L12 23 L10.4 14.8 L2 12 L10.4 9.2 Z" fill="currentColor" />
                  </svg>
                ) : null}
                {item.id === "thanks" ? (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                ) : null}
                {item.label}
              </button>
            );
          })}
        </div>
        <p className="mt-3 min-h-6 font-sans text-sm text-[#F1ECFC]" aria-live="polite">
          {notice}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-full px-3 font-sans text-sm font-semibold text-[#D5C7E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC]"
            onClick={onReplay}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path d="M4 12 a8 8 0 1 0 2.2-5.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M4 5 v5 h5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            Replay the surprise
          </button>
          {allowShare ? (
            <button
              type="button"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F1ECFC] px-4 font-sans text-sm font-semibold text-[#2B1559] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC]"
              onClick={() => void copyLink()}
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path d="M10 13 a5 5 0 0 0 7.1.1 l2-2 a5 5 0 0 0-7.1-7.1 l-1.2 1.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M14 11 a5 5 0 0 0-7.1-.1 l-2 2 a5 5 0 0 0 7.1 7.1 l1.2-1.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              Copy link
            </button>
          ) : null}
          <button
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-full px-3 font-sans text-sm font-semibold text-[#D5C7E9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC]"
            onClick={() => setReportOpen(true)}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path d="M6 4 v16 M6 5 h10 l-2 3 2 3 H6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            Report
          </button>
          {allowDownload ? (
            <button
              type="button"
              className="inline-flex h-11 items-center rounded-full px-3 font-sans text-sm font-semibold text-[#D5C7E9] underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F1ECFC]"
              onClick={() => {
                for (const memory of memories) {
                  if (!memory.url) continue;
                  const link = document.createElement("a");
                  link.href = memory.url;
                  link.download = memory.title || "memory";
                  link.click();
                }
              }}
            >
              Download memories
            </button>
          ) : null}
        </div>
      </div>
      <VeluneSignature className="relative z-10 mb-4 mt-2" />
      {reportOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#0c0718]/75 p-3 sm:items-center" onClick={() => setReportOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="report-title"
            ref={dialogRef}
            className="w-full max-w-md rounded-[24px] border border-[#f3c6da]/40 bg-[#1a0b36] p-5 text-left"
            onClick={(event) => event.stopPropagation()}
          >
            <h3 id="report-title" className="font-display text-2xl text-[#F7F4FF]">
              Report this gift
            </h3>
            <p className="mt-2 font-sans text-sm leading-6 text-[#D5C7E9]">Tell us what feels wrong. The sender is not notified of your details.</p>
            <label className="mt-4 block font-sans text-sm text-[#F1ECFC]" htmlFor="report-reason">
              Reason
            </label>
            <select
              id="report-reason"
              className="mt-1 h-11 w-full rounded-xl bg-[#F1ECFC] px-3 text-[#241F33]"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
            >
              {reportReasons.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <label className="mt-3 block font-sans text-sm text-[#F1ECFC]" htmlFor="report-details">
              Details, optional
            </label>
            <textarea
              id="report-details"
              maxLength={180}
              className="mt-1 h-24 w-full rounded-xl bg-[#F1ECFC] p-3 text-[#241F33]"
              value={details}
              onChange={(event) => setDetails(event.target.value)}
            />
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" className="h-11 rounded-full px-4 font-semibold text-[#D5C7E9]" onClick={() => setReportOpen(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="h-11 rounded-full bg-gradient-to-r from-[#f34d91] to-[#E8558C] px-5 font-semibold text-white disabled:opacity-70"
                disabled={reporting}
                onClick={() => void submitReport()}
              >
                Send report
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
