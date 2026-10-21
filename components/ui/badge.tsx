import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  free: "bg-lavender text-violet-700",
  premium: "bg-[#FFF4D8] text-[#8A6A12]",
  ready: "bg-[#E8F8F2] text-[#1C7A5E]",
  stub: "bg-[#F3F0F8] text-[#5C5670]",
  phase: "bg-violet-900 text-white",
} as const;

export function Badge({
  children,
  tone = "free",
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex rounded-pill px-2.5 py-1 text-xs font-semibold", tones[tone], className)}>
      {children}
    </span>
  );
}
