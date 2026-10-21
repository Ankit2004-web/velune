import { SealedGift } from "@/components/auth/sealed-gift";

export function RecipientPreview() {
  return (
    <aside className="mt-6 rounded-[22px] border border-[#2D1B69] bg-[#21134F] px-5 py-6 text-center text-white shadow-[0_22px_44px_-28px_rgba(33,19,79,0.55)]">
      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#E9B7C5]">For Anya</p>
      <p className="mt-2 font-display text-[1.5rem] leading-[1.08]">
        A little world
        <br />
        made for you.
      </p>
      <div className="mt-5 flex justify-center">
        <SealedGift compact />
      </div>
      <p className="mt-4 text-sm text-[#F1ECFF]">Tap when you&apos;re ready.</p>
    </aside>
  );
}
