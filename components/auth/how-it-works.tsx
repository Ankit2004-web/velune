const steps = [
  {
    title: "Pack",
    body: "Choose a theme, add your memories, write your letter, and include the little things that make it yours.",
  },
  {
    title: "Seal",
    body: "Preview the complete experience and prepare your private gift link.",
  },
  {
    title: "Open",
    body: "They discover your gift when they're ready. Every detail is part of the experience.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mt-16 scroll-mt-24 text-[#FFF1D4]">
      <p className="text-xs font-semibold tracking-[0.2em] text-[#F58AB8]">Made for one. Sealed until they're ready.</p>
      <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight md:text-5xl">Thoughtful gifts, beautifully delivered.</h2>
      <ol className="relative mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
        <span className="pointer-events-none absolute left-[12%] right-[12%] top-5 hidden h-px bg-white/15 md:block" aria-hidden="true" />
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="relative rounded-[24px] border border-white/12 bg-[#21102F] p-6 transition duration-300 hover:-translate-y-1 focus-within:-translate-y-1"
          >
            <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#10091F] font-display text-lg text-[#F58AB8]">
              0{index + 1}
            </span>
            <h3 className="mt-5 font-display text-3xl">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#C9BDD7]">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
