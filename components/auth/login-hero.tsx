import { BrandLogo } from "@/components/brand/brand-logo";
import { GiftBox3D } from "@/components/gift/gift-box-3d";

export function LoginHero() {
  return (
    <div className="relative hidden min-w-0 lg:block">
      <div className="pointer-events-none absolute left-0 top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(246,79,145,0.28),transparent_68%)]" aria-hidden="true" />
      <BrandLogo className="studio-rise relative h-9 w-auto" />
      <h1 className="studio-rise studio-delay-1 relative mt-8 max-w-[12ch] font-display text-5xl leading-[1.05] text-[#FFF1D4] xl:text-6xl">
        Something lovely starts here.
      </h1>
      <p className="studio-rise studio-delay-2 relative mt-4 max-w-md text-lg leading-relaxed text-[#C9BDD7]">
        Create a little world filled with memories, letters, music, and surprises.
      </p>
      <div className="studio-rise studio-delay-3 relative mt-2 max-w-[280px]">
        <GiftBox3D compact />
      </div>
    </div>
  );
}
