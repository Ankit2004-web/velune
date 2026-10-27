"use client";

import { cn } from "@/lib/cn";

export function Toggle({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl bg-[#F1ECFC] px-4 py-4 text-left transition duration-200 hover:bg-[#E9E0F8]"
    >
      <span>
        <span className="block text-[15px] text-[#10091F]">{label}</span>
        {hint ? <span className="mt-1 block text-xs leading-relaxed text-[#6B6280]">{hint}</span> : null}
      </span>
      <span className="flex shrink-0 items-center gap-2">
        <span className="text-xs font-medium text-[#6B6280]">{checked ? "On" : "Off"}</span>
        <span
          className={cn(
            "relative h-7 w-12 rounded-pill transition duration-200",
            checked ? "bg-[#F64F91]" : "bg-[#C9BDD7]",
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-sm transition duration-200",
              checked ? "left-5" : "left-0.5",
            )}
          />
        </span>
      </span>
    </button>
  );
}
