import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

export function AuthPanel({ children }: { children: ReactNode }) {
  return <Card className="p-6 shadow-sm sm:p-8">{children}</Card>;
}
