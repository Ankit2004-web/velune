import Link from "next/link";
import { PageShell } from "@/components/layout/page-shell";
import { ThemePreviewCard } from "@/components/theme/theme-preview-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { listReadyThemes } from "@/lib/theme/resolver";

const packed = [
  ["Photos & video", "A short timeline of the moments only the two of you remember."],
  ["A real letter", "The words you would say if you were in the room."],
  ["A song or voice note", "Music starts after they tap. Nothing autoplays."],
  ["Little surprises", "Gift boxes, candles, balloons, and skippable games."],
];

const steps = [
  ["Pack it", "Choose a theme, add their name, photos, letter, and any gifts."],
  ["Preview it", "Walk through the page on your phone exactly as they will."],
  ["Send the link", "WhatsApp, a QR in a real box, or a scheduled midnight drop."],
];

const receive = [
  ["It starts closed", "A sealed gift. They tap when they are ready."],
  ["It answers back", "Balloons pop, candles go out, boxes unwrap."],
  ["It ends with you", "The letter and reaction — no account needed on their side."],
];

export default function HomePage() {
  const themes = listReadyThemes().slice(0, 3);

  return (
    <PageShell>
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-rose">A gift they can open</p>
          <h1 className="mt-3 font-display text-5xl leading-tight text-violet-900 md:text-6xl">
            Don’t send “HBD”. Send a little world they walk through.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-[#5C5670]">
            You pack photos, a letter, a song, and surprises. They get one private link — open it on any phone,
            no app, no sign-up.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/login?next=/create">
              <Button size="lg">Pack a surprise</Button>
            </Link>
            <Link href="/b/demo-romantic-rose">
              <Button size="lg" variant="secondary">
                Open a demo gift
              </Button>
            </Link>
          </div>
        </div>
        <Card className="overflow-hidden bg-violet-900 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-lavender">What they see</p>
          <div className="mx-auto mt-6 w-full max-w-[280px] rounded-[28px] border border-white/15 bg-violet-950/60 p-4 shadow-2xl">
            <p className="text-center text-[10px] uppercase tracking-[0.22em] text-lavender">Romantic Rose</p>
            <h2 className="mt-3 text-center font-display text-3xl">A gift for Aanya</h2>
            <div className="relative mx-auto mt-6 h-32 w-32">
              <span className="absolute inset-x-6 top-16 h-16 rounded-md bg-white/15" />
              <span className="absolute inset-x-4 top-8 h-12 rounded-md bg-rose/90" />
              <span className="absolute left-1/2 top-6 h-8 w-2.5 -translate-x-1/2 bg-gold" />
            </div>
            <p className="mt-3 text-center text-sm text-lavender">Tap the box to open</p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs text-lavender">
            <span>Sealed</span>
            <span>Unwrap</span>
            <span>Letter</span>
          </div>
        </Card>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-3xl text-violet-900">What you can pack</h2>
        <p className="mt-2 text-sm text-[#6B6280]">The studio writes the gift. The recipient page only opens it.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {packed.map(([title, body]) => (
            <Card key={title}>
              <h3 className="font-semibold text-violet-900">{title}</h3>
              <p className="mt-2 text-sm text-[#6B6280]">{body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">You send</p>
          <h2 className="mt-2 font-display text-3xl text-violet-900">Three quiet steps</h2>
          <ol className="mt-6 space-y-4">
            {steps.map(([title, body], index) => (
              <li key={title}>
                <p className="text-sm font-semibold text-violet-900">
                  {index + 1}. {title}
                </p>
                <p className="text-sm text-[#6B6280]">{body}</p>
              </li>
            ))}
          </ol>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose">They receive</p>
          <h2 className="mt-2 font-display text-3xl text-violet-900">A page that opens</h2>
          <ol className="mt-6 space-y-4">
            {receive.map(([title, body], index) => (
              <li key={title}>
                <p className="text-sm font-semibold text-violet-900">
                  {index + 1}. {title}
                </p>
                <p className="text-sm text-[#6B6280]">{body}</p>
              </li>
            ))}
          </ol>
        </Card>
      </section>

      <section className="mt-16">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="font-display text-3xl text-violet-900">Start from a theme</h2>
            <p className="text-sm text-[#6B6280]">Fifteen ready packs. Same player, different feeling.</p>
          </div>
          <Link href="/themes" className="text-sm font-semibold text-primary">
            View all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {themes.map((theme) => (
            <ThemePreviewCard key={theme.id} theme={theme} href="/create?step=theme" />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
