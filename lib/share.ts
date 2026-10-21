import { shareUrl } from "@/lib/app-url";

export function absoluteShareUrl(sharePath: string) {
  if (typeof window !== "undefined") {
    return `${window.location.origin}${sharePath}`;
  }
  const slug = sharePath.replace(/^\/b\//, "");
  return shareUrl(slug);
}

export function whatsappShareHref(sharePath: string, recipientName: string) {
  const url = absoluteShareUrl(sharePath);
  const name = recipientName.trim() || "you";
  const text = `A birthday surprise for ${name} — open it when you have a quiet minute.\n${url}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function shareCaption(recipientName: string) {
  const name = recipientName.trim() || "them";
  return `A private birthday page for ${name}. They open the link on their phone — no app, no account.`;
}
