import { Card } from "@/components/ui/card";

const steps = [
  { title: "Pack", body: "Photos, memories, music and a letter — chosen for one person." },
  { title: "Seal", body: "Their gift stays private until they open the link." },
  { title: "Open", body: "They unfold it when they are ready. Nothing autoplays." },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mt-16 scroll-mt-24">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rose">How it works</p>
      <h2 className="mt-3 font-display text-3xl text-violet-900">Made for one. Sealed until they’re ready.</h2>
      <ol className="mt-6 grid gap-4 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title}>
            <Card className="h-full">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">0{index + 1}</p>
              <p className="mt-2 font-display text-2xl text-violet-900">{step.title}</p>
              <p className="mt-2 text-sm leading-6 text-[#6B6280]">{step.body}</p>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
}
