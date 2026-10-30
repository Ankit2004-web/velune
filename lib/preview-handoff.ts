import type { BirthdayDto } from "@/lib/api-client";

const storageKey = "velune-preview";

export function rememberPreview(birthday: BirthdayDto) {
  sessionStorage.setItem(storageKey, JSON.stringify(birthday));
}

export function readPreview(id: string): BirthdayDto | null {
  try {
    const raw = sessionStorage.getItem(storageKey);
    if (!raw) return null;
    const birthday = JSON.parse(raw) as BirthdayDto;
    if (!birthday || birthday.id !== id || !birthday.configuration) return null;
    return birthday;
  } catch {
    return null;
  }
}
