import type { ReactNode } from "react";
import { wizardSteps } from "@/config/wizard-steps";
import { Stepper } from "@/components/ui/stepper";

export function WizardShell({
  current = "recipient",
  children,
  preview,
  saveState,
  onStepSelect,
  footer,
}: {
  current?: string;
  children: ReactNode;
  preview?: ReactNode;
  saveState?: string;
  onStepSelect?: (id: string) => void;
  footer?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[248px_minmax(0,1fr)_300px]">
      <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <Stepper steps={wizardSteps} current={current} onSelect={onStepSelect} layout="rail" />
      </aside>
      <section className="min-w-0 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1 lg:hidden">
            <Stepper steps={wizardSteps} current={current} onSelect={onStepSelect} layout="scroll" />
          </div>
          {saveState ? <p className="text-xs font-semibold text-[#6B6280]">{saveState}</p> : null}
        </div>
        {children}
        {footer}
      </section>
      <aside className="lg:sticky lg:top-24 lg:max-h-[calc(100svh-7rem)] lg:overflow-auto">{preview}</aside>
    </div>
  );
}
