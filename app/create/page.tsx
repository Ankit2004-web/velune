import { CreatorStudio } from "@/components/creator/creator-studio";
import { PageShell } from "@/components/layout/page-shell";
import { wizardSteps } from "@/config/wizard-steps";

export default async function CreatePage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; step?: string; signedin?: string; new?: string }>;
}) {
  const { id, step, signedin, new: startFresh } = await searchParams;
  const initialStep = wizardSteps.some((item) => item.id === step) ? step : undefined;
  return (
    <PageShell>
      {signedin === "1" ? (
        <div className="mb-6 rounded-lg border border-[#E8E1F5] bg-white px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">You are in</p>
          <p className="mt-1 font-display text-2xl text-violet-900">Now pack the surprise for your special one.</p>
          <p className="mt-1 text-sm text-[#6B6280]">Start with their name. Photos, the letter, and gift boxes come next.</p>
        </div>
      ) : null}
      <CreatorStudio initialId={startFresh ? undefined : id} initialStep={initialStep} />
    </PageShell>
  );
}
