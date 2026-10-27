import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

export function AuthPanel({ children }: { children: ReactNode }) {
  return (
    <Card className="mx-auto w-full max-w-[420px] rounded-[20px] border-[#E7DCEC] bg-[#FFF9FC] p-7 text-violet-900 shadow-[0_22px_50px_-32px_rgba(16,9,31,0.7)] sm:p-8">
      {children}
    </Card>
  );
}
