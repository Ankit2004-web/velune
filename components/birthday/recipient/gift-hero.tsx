export function GiftHero({
  name,
  themeName,
}: {
  name: string;
  themeName: string;
}) {
  return (
    <div className="mx-auto max-w-[38rem]">
      <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-[#F1ECFC]/75 sm:text-sm sm:tracking-[0.32em]">
        {themeName}
      </p>
      <h1 className="mt-4 font-display text-[2.35rem] leading-[1.05] text-[#F7F4FF] sm:text-5xl lg:text-6xl">
        A gift for {name}
      </h1>
      <p className="mx-auto mt-4 max-w-[620px] text-base leading-7 text-[#F1ECFC]/75 sm:text-lg">
        It starts closed. Open it when you are ready — music waits for your tap.
      </p>
    </div>
  );
}
