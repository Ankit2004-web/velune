import type { Metadata } from "next";

export const dynamic = "force-dynamic";
import { ExperiencePlayer } from "@/components/birthday/experience-player";
import { loadPublicBirthday } from "@/services/public-birthday";

export async function generateMetadata(): Promise<Metadata> {
  return {
    robots: { index: false, follow: false },
    title: "A birthday surprise",
    description: "A private birthday experience.",
  };
}

export default async function RecipientPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const payload = await loadPublicBirthday(slug);

  if (!payload) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ink p-6 text-center text-white">
        <h1 className="font-display text-3xl">This surprise is not available</h1>
        <p className="mt-3 max-w-md text-sm text-lavender">
          It may still be a draft, the link may be wrong, or the creator unpublished it.
        </p>
        <a className="mt-6 font-semibold text-rose" href="/">
          Back home
        </a>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#0C0718] bg-[radial-gradient(ellipse_at_center,rgba(91,50,196,0.34),transparent_58%),radial-gradient(ellipse_at_center,#1A0E3A_0%,#0C0718_76%)] p-3 sm:p-4 md:p-5">
      <ExperiencePlayer slug={slug} initial={payload} />
    </div>
  );
}
