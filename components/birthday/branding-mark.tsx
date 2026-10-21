import { BrandLogo } from "@/components/brand/brand-logo";
import { APP_NAME } from "@/lib/brand";
import type { BirthdayConfig } from "@/lib/validation/birthday-config";

export function BrandingMark({ branding }: { branding: BirthdayConfig["branding"] }) {
  if (branding.enabled && branding.hidePlatformMark) {
    return (
      <div className="mt-8 flex items-center justify-center gap-2 text-xs opacity-80" data-testid="branding-mark">
        {branding.logoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={branding.logoUrl} alt="" className="h-6 w-6 rounded-full object-cover" />
        ) : null}
        <span>{branding.studioName || "Studio"}</span>
      </div>
    );
  }

  return (
    <div className="mt-8 flex items-center justify-center gap-2 text-xs opacity-80" data-testid="branding-mark">
      {branding.enabled && branding.logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={branding.logoUrl} alt="" className="h-6 w-6 rounded-full object-cover" />
      ) : (
        <BrandLogo variant="mark" className="h-5 w-auto" />
      )}
      <span>
        {branding.enabled && branding.studioName
          ? `${branding.studioName} · ${APP_NAME}`
          : `Made with ${APP_NAME}`}
      </span>
    </div>
  );
}
