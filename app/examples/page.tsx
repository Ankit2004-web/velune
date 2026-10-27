import { PageShell } from "@/components/layout/page-shell";
import { PageIntro } from "@/components/marketing/page-intro";
import { listReadyThemes } from "@/lib/theme/resolver";
import Link from "next/link";

const personas = [
  {
    title: "Partner",
    send: "You pack a letter, two photos, and a gift box.",
    receive: "They unwrap the box, then read what only you could write.",
  },
  {
    title: "Best friend",
    send: "You add a party theme, a quiz, and a voice note.",
    receive: "They play, skip anything, and leave a reaction at the end.",
  },
  {
    title: "Family",
    send: "You build a timeline and lock it with a passcode.",
    receive: "They enter the code, walk the memories, and keep the link.",
  },
];

export default function ExamplesPage() {
  const themes = listReadyThemes();

  return (
    <PageShell tone="night">
      <PageIntro
        eyebrow="Recipient side"
        title="See a gift open"
        body="Safe demos with no personal data. You are looking at the recipient side — the same page your link will open."
        tone="night"
      />
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {personas.map((persona, index) => {
          const theme = themes[index];
          return (
            <article
              key={persona.title}
              className="studio-card studio-rise overflow-hidden rounded-[28px] border border-[#E8E1F5] bg-white shadow-[0_16px_40px_-32px_rgba(43,21,89,0.55)]"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div
                className="h-28"
                style={{
                  background: theme
                    ? `linear-gradient(145deg, ${theme.palette.background}, ${theme.palette.primary})`
                    : undefined,
                }}
              />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">{theme?.name}</p>
                <h2 className="mt-2 font-display text-3xl text-violet-900">{persona.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-[#5C5670]">
                  <span className="font-semibold text-violet-900">You send. </span>
                  {persona.send}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5670]">
                  <span className="font-semibold text-violet-900">They open. </span>
                  {persona.receive}
                </p>
                <Link
                  href={`/b/demo-${theme?.slug}`}
                  className="mt-5 inline-flex text-sm font-semibold text-primary transition hover:text-violet-700"
                >
                  Open this demo
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
