import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";

export function Footer({ tone = "paper" }: { tone?: "paper" | "night" }) {
  const night = tone === "night";
  return (
    <footer className={night ? "relative z-10 mt-10 border-t border-white/10" : "mt-10 border-t border-[#E8E1F5] bg-white/80"}>
      <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-8 sm:px-8 md:grid-cols-[1.3fr_1fr] lg:px-10">
        <div>
          <BrandLogo className="h-8 w-auto" />
          <p className={night ? "mt-3 max-w-sm text-sm leading-relaxed text-[#C9BDD7]" : "mt-3 max-w-sm text-sm leading-relaxed text-[#6B6280]"}>
            Designed for one private link, one personal celebration.
          </p>
        </div>
        <div className={night ? "flex flex-wrap content-start gap-x-5 gap-y-2 text-sm text-[#C9BDD7]" : "flex flex-wrap content-start gap-x-5 gap-y-2 text-sm text-[#5C5670]"}>
          {[
            ["/pricing", "Pricing"],
            ["/legal/privacy", "Privacy"],
            ["/legal/terms", "Terms"],
            ["/legal/refund", "Refunds"],
            ["/legal/copyright", "Copyright"],
            ["/legal/acceptable-use", "Acceptable use"],
            ["/status", "Status"],
          ].map(([href, label]) => (
            <Link key={href} href={href} className={night ? "transition-colors duration-200 hover:text-[#FFF1D4]" : "transition-colors duration-200 hover:text-violet-900"}>
              {label}
            </Link>
          ))}
        </div>
      </div>
      <p className={night ? "mx-auto max-w-[1200px] px-5 pb-6 text-xs text-[#C9BDD7] sm:px-8 lg:px-10" : "mx-auto max-w-[1200px] px-5 pb-6 text-xs text-[#6B6280] sm:px-8 lg:px-10"}>
        © {new Date().getFullYear()} Velune
      </p>
    </footer>
  );
}
