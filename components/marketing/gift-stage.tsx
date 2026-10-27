"use client";

import { useState } from "react";
import { GiftBox3D } from "@/components/gift/gift-box-3d";

export function GiftStage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(246,79,145,0.28),transparent_68%)]" />
      <div className="relative rounded-[32px] border border-white/12 bg-[radial-gradient(circle_at_50%_0%,rgba(246,79,145,0.22),transparent_42%),linear-gradient(180deg,#21102F_0%,#10091F_78%)] px-5 pb-5 pt-5 text-[#FFF1D4] shadow-[0_40px_80px_-36px_rgba(8,4,16,0.85)] sm:pb-7 sm:pt-7">
        <span className="studio-bob pointer-events-none absolute left-5 top-16 hidden h-14 w-10 rotate-[-8deg] rounded-sm border border-[#F2C65D]/40 bg-[#FFF1D4] shadow-md sm:block" aria-hidden="true">
          <span className="absolute inset-x-0 top-0 h-4 origin-top bg-[#F58AB8]/80 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
        </span>
        <span className="studio-bob-late pointer-events-none absolute right-5 top-20 hidden h-16 w-12 rotate-[8deg] rounded-md bg-[linear-gradient(160deg,#F58AB8,#2B1559)] shadow-md sm:block" aria-hidden="true" />
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9BDD7] sm:tracking-[0.28em]">A little something for someone special</p>
        <h2 className="mt-2 text-center font-display text-3xl leading-none sm:mt-3 sm:text-4xl">A gift for Aanya</h2>
        <button
          type="button"
          className="mt-1 block w-full rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58AB8]"
          aria-pressed={open}
          onClick={() => setOpen(true)}
        >
          <GiftBox3D open={open} hero />
          <span className="sr-only">{open ? "The gift is open" : "Tap to open your gift"}</span>
        </button>
        <p className="text-center text-sm text-[#C9BDD7]">{open ? "The lid is open." : "Tap to open your gift."}</p>
        {open ? (
          <button type="button" className="mx-auto mt-3 block min-h-11 px-3 text-xs font-semibold text-[#F58AB8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F58AB8]" onClick={() => setOpen(false)}>
            Close the lid
          </button>
        ) : null}
      </div>
    </div>
  );
}
