import { APP_NAME } from "@/lib/brand";

export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];

const dictionary = {
  en: {
    appName: APP_NAME,
    createSurprise: "Pack a surprise",
    signIn: "Sign in",
    signOut: "Sign out",
    dashboard: "Dashboard",
    openSurprise: "Open your surprise",
    skip: "Skip",
    continue: "Continue",
    offline: "You are offline. The studio shell still loads; private birthdays stay on the network.",
    inviteTitle: "Add to this birthday",
    approve: "Approve",
    pending: "Pending",
  },
  hi: {
    appName: APP_NAME,
    createSurprise: "सरप्राइज़ बनाएँ",
    signIn: "साइन इन",
    signOut: "साइन आउट",
    dashboard: "डैशबोर्ड",
    openSurprise: "मेरा सरप्राइज़ खोलें",
    skip: "छोड़ें",
    continue: "आगे बढ़ें",
    offline: "आप ऑफ़लाइन हैं। स्टूडियो शेल लोड होगा; निजी जन्मदिन नेटवर्क पर रहेंगे।",
    inviteTitle: "इस जन्मदिन में जोड़ें",
    approve: "स्वीकार करें",
    pending: "लंबित",
  },
} as const;

export type MessageKey = keyof typeof dictionary.en;

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "hi";
}

export function t(locale: string | null | undefined, key: MessageKey) {
  const resolved: Locale = isLocale(locale) ? locale : "en";
  return dictionary[resolved][key];
}

export function graphemeLength(value: string) {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(value)].length;
  }
  return [...value].length;
}

export function truncateGraphemes(value: string, max: number) {
  if (graphemeLength(value) <= max) return value;
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const parts = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(value)];
    return parts.slice(0, max).map((part) => part.segment).join("");
  }
  return [...value].slice(0, max).join("");
}
