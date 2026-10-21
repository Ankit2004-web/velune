import { PageShell } from "@/components/layout/page-shell";
import { Card } from "@/components/ui/card";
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
    <PageShell>
      <h1 className="font-display text-5xl text-violet-900">See a gift open</h1>
      <p className="mt-3 max-w-2xl text-[#5C5670]">
        Safe demos with no personal data. You are looking at the recipient side — the same page your link will open.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {personas.map((persona, index) => (
          <Card key={persona.title}>
            <p className="text-xs font-semibold uppercase tracking-wide text-rose">{themes[index]?.name}</p>
            <h2 className="mt-2 font-display text-2xl text-violet-900">{persona.title}</h2>
            <p className="mt-3 text-sm text-[#5C5670]">
              <span className="font-semibold text-violet-900">You send. </span>
              {persona.send}
            </p>
            <p className="mt-2 text-sm text-[#5C5670]">
              <span className="font-semibold text-violet-900">They open. </span>
              {persona.receive}
            </p>
            <Link href={`/b/demo-${themes[index]?.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary">
              Open this demo
            </Link>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
