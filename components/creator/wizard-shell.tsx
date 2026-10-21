import type { ReactNode } from "react";
import { wizardSteps } from "@/config/wizard-steps";
import { Stepper } from "@/components/ui/stepper";
import { Card } from "@/components/ui/card";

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
    <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)_300px]">
      <aside className="hidden lg:block">
        <Stepper steps={wizardSteps} current={current} onSelect={onStepSelect} />
      </aside>
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="lg:hidden">
            <Stepper steps={wizardSteps} current={current} onSelect={onStepSelect} />
          </div>
          {saveState ? <p className="text-xs font-semibold text-[#6B6280]">{saveState}</p> : null}
        </div>
        {children}
        {footer}
      </section>
      <aside>
        <Card className="sticky top-24 min-h-72 overflow-hidden bg-violet-900 p-0 text-white">
          <div className="p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-lavender">Live preview</p>
            <div className="mt-4">{preview}</div>
          </div>
        </Card>
      </aside>
    </div>
  );
}
