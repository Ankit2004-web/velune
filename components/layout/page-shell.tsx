import type { ReactNode } from "react";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

export function PageShell({
  children,
  tone = "paper",
}: {
  children: ReactNode;
  tone?: "paper" | "night";
}) {
  const night = tone === "night";
  return (
    <div className={night ? "velune-night relative min-h-screen" : "ds-grid min-h-screen"}>
      <Navbar tone={tone} />
      <main className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 lg:px-10 lg:py-14">{children}</main>
      <Footer tone={tone} />
    </div>
  );
}
