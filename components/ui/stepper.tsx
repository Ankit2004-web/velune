import { cn } from "@/lib/cn";

export function Stepper({
  steps,
  current,
  onSelect,
}: {
  steps: readonly { id: string; label: string }[];
  current: string;
  onSelect?: (id: string) => void;
}) {
  const currentIndex = steps.findIndex((step) => step.id === current);

  return (
    <ol className="flex flex-wrap gap-2 lg:flex-col" aria-label="Wizard steps">
      {steps.map((step, index) => {
        const state = index < currentIndex ? "complete" : index === currentIndex ? "current" : "upcoming";
        const className = cn(
          "rounded-pill px-3 py-1 text-left text-xs font-semibold",
          state === "current" && "bg-primary text-white",
          state === "complete" && "bg-mint/15 text-[#1C7A5E]",
          state === "upcoming" && "bg-lavender text-[#6B6280]",
        );
        return (
          <li key={step.id} aria-current={state === "current" ? "step" : undefined}>
            {onSelect ? (
              <button type="button" className={className} onClick={() => onSelect(step.id)}>
                {index + 1}. {step.label}
              </button>
            ) : (
              <span className={className}>
                {index + 1}. {step.label}
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
