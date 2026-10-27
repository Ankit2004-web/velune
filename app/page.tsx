import Link from "next/link";
import { Camera, Gift, Mail, Music2 } from "lucide-react";
import { HowItWorks } from "@/components/auth/how-it-works";
import { PageShell } from "@/components/layout/page-shell";
import { GiftStage } from "@/components/marketing/gift-stage";
import { ThemePreviewCard } from "@/components/theme/theme-preview-card";
import { buttonVariants } from "@/components/ui/button";
import { listReadyThemes } from "@/lib/theme/resolver";

const packed = [
  {
    title: "Photos & videos",
    body: "Capture the moments only the two of you remember.",
    icon: Camera,
    href: "/login?next=%2Fcreate%3Fstep%3Dmemories",
  },
  {
    title: "Personal letters",
    body: "Share a message that feels like it was written by hand.",
    icon: Mail,
    href: "/login?next=%2Fcreate%3Fstep%3Dmessage",
  },
  {
    title: "Songs & voice notes",
    body: "Add music or a voice recording. It plays only after they tap.",
    icon: Music2,
    href: "/login?next=%2Fcreate%3Fstep%3Daudio",
  },
  {
    title: "Little surprises",
    body: "Hidden gifts, candles, balloons, and games they can skip.",
    icon: Gift,
    href: "/login?next=%2Fcreate%3Fstep%3Dinteractions",
  },
];

export default function HomePage() {
  const themes = listReadyThemes().slice(0, 3);

  return (
    <PageShell tone="night">
      <section className="relative pb-4 text-[#FFF1D4]">
        <div className="studio-glow pointer-events-none absolute left-[18%] top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(232,85,140,0.5),transparent_68%)]" />
        <div className="relative grid min-w-0 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(420px,520px)] lg:gap-12">
          <div className="min-w-0">
            <p className="studio-rise text-sm font-semibold tracking-[0.14em] text-[#F58AB8] sm:tracking-[0.22em]">A little gift they can open</p>
            <h1 className="studio-rise studio-delay-1 mt-3 max-w-[14ch] font-display text-[2.6rem] leading-[1.02] text-[#FFF1D4] sm:mt-4 sm:text-6xl lg:text-7xl">
              A little world, packed by you.
            </h1>
            <p className="studio-rise studio-delay-2 mt-4 max-w-xl text-base leading-relaxed text-[#C9BDD7] sm:mt-5 sm:text-lg">
              Pack a letter, a favourite song, photos, and little surprises into one personal gift. Send a private link and let the moment unfold.
            </p>
            <div className="studio-rise studio-delay-3 mt-8 flex flex-wrap gap-3">
              <Link href="/login?next=/create" className={buttonVariants({ size: "lg", variant: "rose" })}>
                Create your gift
              </Link>
              <Link
                href="/b/demo-romantic-rose"
                className="inline-flex h-12 items-center rounded-lg border border-white/20 px-5 text-sm font-semibold text-[#FFF1D4] transition hover:-translate-y-px hover:bg-white/10"
              >
                Explore a demo
              </Link>
            </div>
            <ul className="studio-rise studio-delay-3 mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#C9BDD7]">
              <li>Personal by design</li>
              <li>One private link</li>
              <li>No app required</li>
            </ul>
          </div>
          <div className="studio-arrive studio-delay-2 min-w-0">
            <GiftStage />
          </div>
        </div>
      </section>

      <section className="mt-24">
        <div className="studio-rise max-w-xl">
          <h2 className="font-display text-4xl text-[#FFF1D4]">What you can pack</h2>
          <p className="mt-3 text-[#C9BDD7]">The studio writes the gift. The recipient page only opens it.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {packed.map(({ title, body, icon: Icon, href }, index) => (
            <Link
              key={title}
              href={href}
              className={`studio-rise rounded-[24px] border border-white/12 bg-[#21102F] p-5 text-[#FFF1D4] shadow-[0_18px_40px_-28px_rgba(0,0,0,0.65)] transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F64F91] studio-delay-${index + 1}`}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2B1559] text-[#F58AB8]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C9BDD7]">{body}</p>
            </Link>
          ))}
        </div>
      </section>

      <HowItWorks />

      <section className="mt-20">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#F58AB8]">Find your feeling</p>
            <h2 className="mt-3 font-display text-4xl text-[#FFF1D4] md:text-5xl">Every story has its own colour.</h2>
          </div>
          <Link href="/themes" className="shrink-0 text-sm font-semibold text-[#F58AB8]">
            Explore all themes
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {themes.map((theme) => (
            <ThemePreviewCard key={theme.id} theme={theme} href="/create?step=theme" />
          ))}
        </div>
      </section>

      <section className="relative mt-20 overflow-hidden rounded-[32px] border border-white/10 bg-[#21102F] px-6 py-14 text-[#FFF1D4] sm:px-10">
        <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(246,79,145,0.28),transparent_68%)]" />
        <div className="relative mx-auto max-w-xl text-center">
          <h2 className="font-display text-4xl leading-tight md:text-5xl">
            Some moments deserve
            <br />
            more than a message.
          </h2>
          <p className="mt-4 text-[#C9BDD7]">Create something personal. Send it when the moment feels right.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/login?next=/create" className={buttonVariants({ size: "lg", variant: "rose" })}>
              Create your gift
            </Link>
            <Link
              href="/examples"
              className="inline-flex h-12 items-center rounded-lg border border-white/20 px-5 text-sm font-semibold text-[#FFF1D4] transition hover:bg-white/10"
            >
              Explore examples
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
