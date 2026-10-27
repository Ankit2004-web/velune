export function GiftHero({
  name,
  themeName,
  reduced,
}: {
  name: string;
  themeName: string;
  reduced?: boolean;
}) {
  const rise = reduced ? "" : "studio-rise";
  return (
    <div className="mx-auto max-w-[38rem]">
      <p className={`${rise} font-sans text-[0.72rem] font-medium uppercase tracking-[0.28em] text-[var(--theme-accent)] [@media(max-height:560px)]:text-[0.62rem]`}>A little something</p>
      <h1 className={`${rise} ${reduced ? "" : "studio-delay-1"} mt-4 font-display text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02] text-[var(--theme-text)] [@media(max-height:560px)]:mt-1 [@media(max-height:560px)]:!text-3xl`}>
        Just for {name}
      </h1>
      <p className={`${rise} ${reduced ? "" : "studio-delay-2"} mx-auto mt-4 max-w-[34rem] text-[clamp(1rem,2.2vw,1.15rem)] leading-7 text-[var(--theme-muted)] [@media(max-height:560px)]:mt-1 [@media(max-height:560px)]:text-sm [@media(max-height:560px)]:leading-5`}>
        A tiny surprise, wrapped with care. {themeName} is the night they chose.
      </p>
    </div>
  );
}
