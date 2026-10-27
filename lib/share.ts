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

export function gmailShareHref(sharePath: string, recipientName: string, to?: string) {
  const url = absoluteShareUrl(sharePath);
  const name = recipientName.trim() || "you";
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    su: `A birthday surprise for ${name}`,
    body: `A birthday surprise for ${name}. Open it when you have a quiet minute.\n\n${url}`,
  });
  const email = to?.trim();
  if (email) params.set("to", email);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function shareCaption(recipientName: string) {
  const name = recipientName.trim() || "them";
  return `A private birthday page for ${name}. They open the link on their phone — no app, no account.`;
}

function shareNote(recipientName: string) {
  const name = recipientName.trim() || "you";
  return `A birthday surprise for ${name}. Open it when you have a quiet minute.`;
}

export function shareTargets(sharePath: string, recipientName: string, to?: string) {
  const url = absoluteShareUrl(sharePath);
  const note = shareNote(recipientName);
  const message = `${note}\n${url}`;
  const email = to?.trim() ?? "";
  return {
    url,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(message)}`,
    gmail: gmailShareHref(sharePath, recipientName, email),
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(note)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(note)}&url=${encodeURIComponent(url)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    sms: `sms:?&body=${encodeURIComponent(message)}`,
    mail: `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`A birthday surprise for ${recipientName.trim() || "you"}`)}&body=${encodeURIComponent(`${note}\n\n${url}`)}`,
  };
}
