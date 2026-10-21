import { APP_NAME, brandAssets } from "@/lib/brand";
import { cn } from "@/lib/cn";

export function BrandLogo({
  variant = "lockup",
  className,
}: {
  variant?: "mark" | "lockup";
  className?: string;
}) {
  if (variant === "mark") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={brandAssets.mark} alt="" className={cn("h-8 w-auto", className)} />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={brandAssets.lockup} alt={APP_NAME} className={cn("h-8 w-auto", className)} />
  );
}
