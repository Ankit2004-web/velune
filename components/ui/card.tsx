import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("rounded-lg border border-[#E8E1F5] bg-white p-5 shadow-sm", className)}>{children}</div>;
}
