export function PageIntro({
  eyebrow,
  title,
  body,
  tone = "paper",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  tone?: "paper" | "night";
}) {
  const night = tone === "night";
  return (
    <header className="studio-rise max-w-2xl">
      {eyebrow ? <p className="text-sm font-semibold tracking-[0.22em] text-rose">{eyebrow}</p> : null}
      <h1 className={night ? "mt-3 font-display text-5xl leading-[1.05] text-[#FFF1D4] md:text-6xl" : "mt-3 font-display text-5xl leading-[1.05] text-violet-900 md:text-6xl"}>{title}</h1>
      {body ? <p className={night ? "mt-4 text-lg leading-relaxed text-[#C9BDD7]" : "mt-4 text-lg leading-relaxed text-[#5C5670]"}>{body}</p> : null}
    </header>
  );
}
