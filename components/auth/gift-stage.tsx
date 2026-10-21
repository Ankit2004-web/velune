import { ContentPreviewCard } from "@/components/auth/content-preview-card";
import { SealedGift } from "@/components/auth/sealed-gift";

const cards = [
  { label: "Photo", title: "12 memories", motion: "velune-float-delay", place: "lg:left-4 lg:top-6" },
  { label: "Music", title: "Your song", motion: "velune-float-delay-2", place: "lg:right-4 lg:top-10" },
  { label: "Letter", title: "A few words for you", motion: "velune-float-delay", place: "lg:bottom-10 lg:left-6" },
  { label: "Surprise", title: "Something waiting inside", motion: "velune-float-delay-2", place: "lg:bottom-6 lg:right-5" },
] as const;

export function GiftStage() {
  return (
    <div className="mt-8 sm:mt-10">
      <div className="relative rounded-[28px] border border-[#E7E0EF] bg-[#F1ECFF]/55 px-4 py-8 sm:px-6 sm:py-10 lg:h-[440px] lg:px-8">
        <div className="pointer-events-none absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,130,155,0.16),transparent_64%)]" />
        <div className="relative z-[1] flex justify-center lg:absolute lg:inset-0 lg:items-center">
          <SealedGift />
        </div>
        <div className="relative z-[1] mt-8 grid grid-cols-2 gap-3 lg:hidden">
          {cards.map((card) => (
            <ContentPreviewCard key={card.label} label={card.label} title={card.title} />
          ))}
        </div>
        {cards.map((card) => (
          <ContentPreviewCard
            key={`desk-${card.label}`}
            label={card.label}
            title={card.title}
            className={`absolute z-[2] hidden w-[166px] lg:block ${card.motion} ${card.place}`}
          />
        ))}
      </div>
      <p className="mt-7 max-w-sm font-display text-[1.6rem] leading-[1.12] text-[#2D1B69] sm:text-[1.9rem]">
        A little world,
        <br />
        made entirely for them.
      </p>
    </div>
  );
}
