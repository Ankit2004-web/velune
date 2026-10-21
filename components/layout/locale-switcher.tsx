"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { isLocale, t, type Locale } from "@/lib/i18n";

const COOKIE = "bs_locale";

export function LocaleSwitcher({ className }: { className?: string }) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const match = document.cookie.split("; ").find((part) => part.startsWith(`${COOKIE}=`));
    const value = match?.split("=")[1];
    if (isLocale(value)) setLocale(value);
  }, []);

  function choose(next: Locale) {
    document.cookie = `${COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    setLocale(next);
    document.documentElement.lang = next;
  }

  return (
    <label className={cn("flex items-center gap-1 text-sm font-medium text-[#6F687C]", className)}>
      <span className="sr-only">Language</span>
      <select
        aria-label="Language"
        value={locale}
        onChange={(event) => choose(event.target.value as Locale)}
        className="appearance-none bg-transparent pr-4 outline-none"
        style={{
          backgroundImage:
            "linear-gradient(45deg, transparent 50%, #6F687C 50%), linear-gradient(135deg, #6F687C 50%, transparent 50%)",
          backgroundPosition: "calc(100% - 8px) 46%, calc(100% - 3px) 46%",
          backgroundSize: "5px 5px, 5px 5px",
          backgroundRepeat: "no-repeat",
        }}
      >
        <option value="en">EN</option>
        <option value="hi">HI</option>
      </select>
      <span className="sr-only">{t(locale, "appName")}</span>
    </label>
  );
}
