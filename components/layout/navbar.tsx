"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { api, type SessionDto } from "@/lib/api-client";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";
import { t } from "@/lib/i18n";

const defaultLinks = [
  { href: "/themes", label: "Themes" },
  { href: "/examples", label: "Examples" },
  { href: "/pricing", label: "Pricing" },
  { href: "/dashboard", label: "Dashboard" },
];

const publicLinks = [
  { href: "/examples", label: "Examples" },
  { href: "/login#how-it-works", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
];

export function Navbar({ variant = "default" }: { variant?: "default" | "public" }) {
  const [user, setUser] = useState<SessionDto | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    void api.getSession().then((result) => setUser(result.user)).catch(() => undefined);
  }, []);

  const signedIn = Boolean(user && !user.isGuest);
  const links =
    variant === "public"
      ? signedIn
        ? [...publicLinks, { href: "/dashboard", label: "Dashboard" }]
        : publicLinks
      : defaultLinks;
  const createHref = signedIn ? "/create" : "/login?next=/create";

  return (
    <header
      className={
        variant === "public"
          ? "sticky top-0 z-40 h-[72px] border-b border-[#E7E0EF]/80 bg-[#FCFAF7]/78 backdrop-blur-md"
          : "sticky top-0 z-40 border-b border-white/50 bg-white/80 backdrop-blur"
      }
    >
      <nav
        aria-label="Primary"
        className={
          variant === "public"
            ? "mx-auto flex h-full max-w-[1220px] items-center justify-between px-6 sm:px-10 lg:px-12"
            : "mx-auto flex max-w-6xl items-center justify-between px-4 py-3"
        }
      >
        <Link href="/" className="flex items-center" aria-label="Velune home">
          <BrandLogo className="h-7 w-auto sm:h-8" />
        </Link>
        <div
          className={
            variant === "public"
              ? "hidden items-center gap-7 text-sm font-medium text-[#6F687C] lg:flex"
              : "hidden items-center gap-6 text-sm font-medium text-[#6F687C] md:flex"
          }
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-[#2D1B69]"
            >
              {link.label}
            </Link>
          ))}
          {variant !== "public" && user?.isAdmin ? (
            <Link href="/admin" className="transition-colors duration-200 hover:text-[#2D1B69]">
              Admin
            </Link>
          ) : null}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <LocaleSwitcher className={variant === "public" ? "hidden lg:flex" : "hidden sm:flex"} />
          {signedIn ? (
            <>
              <span className="hidden max-w-40 truncate text-sm text-violet-900 sm:inline">{user?.email}</span>
              <Link href="/api/auth/signout" className="hidden text-sm font-semibold text-violet-900 sm:inline">
                {t("en", "signOut")}
              </Link>
            </>
          ) : (
            <Link
              href="/login"
              className={
                variant === "public"
                  ? "hidden text-sm font-medium text-[#2D1B69] transition-colors duration-200 hover:text-[#4B2A91] lg:inline"
                  : "hidden text-sm font-medium text-[#2D1B69] transition-colors duration-200 hover:text-[#4B2A91] sm:inline"
              }
            >
              {t("en", "signIn")}
            </Link>
          )}
          <Link
            href={createHref}
            className={
              variant === "public"
                ? "hidden h-11 items-center rounded-[11px] bg-[#2D1B69] px-4 text-sm font-medium text-white shadow-[0_8px_18px_-12px_rgba(45,27,105,0.7)] transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-px hover:bg-[#21134F] hover:shadow-[0_12px_22px_-12px_rgba(45,27,105,0.8)] lg:inline-flex"
                : "rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white"
            }
          >
            {t("en", "createSurprise")}
          </Link>
          <button
            type="button"
            className={
              variant === "public"
                ? "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E0EF] text-[#2D1B69] lg:hidden"
                : "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E0EF] text-[#2D1B69] md:hidden"
            }
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? (
              <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
                <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" aria-hidden="true">
                <path d="M4 6h12M4 10h12M4 14h12" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            )}
          </button>
        </div>
      </nav>
      {open ? (
        <div
          id="mobile-nav"
          className={
            variant === "public"
              ? "border-t border-[#E7E0EF] bg-[#FCFAF7] px-6 py-5 shadow-[0_18px_32px_-24px_rgba(33,19,79,0.4)] lg:hidden"
              : "border-t border-[#E8E1F5] bg-white px-4 py-3 md:hidden"
          }
        >
          <div className="flex flex-col gap-4 text-sm font-medium text-[#5C5670]">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            {variant !== "public" && user?.isAdmin ? (
              <Link href="/admin" onClick={() => setOpen(false)}>
                Admin
              </Link>
            ) : null}
            {signedIn ? (
              <Link href="/api/auth/signout">{t("en", "signOut")}</Link>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)}>
                {t("en", "signIn")}
              </Link>
            )}
            <LocaleSwitcher className="flex" />
            {variant === "public" ? (
              <Link
                href={createHref}
                onClick={() => setOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-[11px] bg-[#2D1B69] px-4 text-sm font-medium text-white"
              >
                {t("en", "createSurprise")}
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}
    </header>
  );
}
