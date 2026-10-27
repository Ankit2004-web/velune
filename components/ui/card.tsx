import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Card({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cn("rounded-lg border border-[#E8E1F5] bg-white p-5 text-violet-900 shadow-sm", className)} style={style}>
      {children}
    </div>
  );
}
