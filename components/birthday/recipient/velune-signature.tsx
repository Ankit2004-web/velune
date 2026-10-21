import { APP_NAME } from "@/lib/brand";
import { cn } from "@/lib/cn";

export function VeluneSignature({ className }: { className?: string }) {
  return (
    <p className={cn("mt-10 flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-[#F1ECFC]/60", className)}>
      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
        <path
          d="M12 20s-7-4.4-7-9.2C5 8 6.8 6.4 8.7 6.4c1.2 0 2.2.6 3.3 1.8 1.1-1.2 2.1-1.8 3.3-1.8 1.9 0 3.7 1.6 3.7 4.4C19 15.6 12 20 12 20z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path d="M12 9.2c.4-1.6 1.2-2.6 2.2-2.6" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      Made with {APP_NAME}
    </p>
  );
}
