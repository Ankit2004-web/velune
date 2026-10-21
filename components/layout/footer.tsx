import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

export function Footer() {
  return (
    <footer className="border-t border-[#E8E1F5] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-[#6B6280] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo variant="mark" className="h-7 w-auto" />
          <p>Designed for one private link, one personal celebration.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/legal/privacy">Privacy</Link>
          <Link href="/legal/terms">Terms</Link>
          <Link href="/legal/refund">Refunds</Link>
          <Link href="/legal/copyright">Copyright</Link>
          <Link href="/legal/acceptable-use">Acceptable use</Link>
          <Link href="/status">Status</Link>
        </div>
      </div>
    </footer>
  );
}
