function zonedParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).formatToParts(date);
  const read = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? "0");
  return { year: read("year"), month: read("month"), day: read("day"), hour: read("hour"), minute: read("minute"), second: read("second") };
}

function zonedMidnight(year: number, month: number, day: number, timeZone: string) {
  const utcGuess = Date.UTC(year, month - 1, day, 0, 0, 0);
  const offsetAt = (instant: number) => {
    const local = zonedParts(new Date(instant), timeZone);
    const asUtc = Date.UTC(local.year, local.month - 1, local.day, local.hour, local.minute, local.second);
    return asUtc - instant;
  };
  const first = utcGuess - offsetAt(utcGuess);
  const instant = utcGuess - offsetAt(first);
  const seen = zonedParts(new Date(instant), timeZone);
  if (seen.year === year && seen.month === month && seen.day === day && seen.hour === 0) return new Date(instant);
  if (day > 28) return zonedMidnight(year, month, day - 1, timeZone);
  return null;
}

export function birthdayUnlockAt(birthDate: string | undefined, timeZone = "Asia/Kolkata", now = new Date()) {
  if (!birthDate) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  let zone = timeZone || "Asia/Kolkata";
  try {
    Intl.DateTimeFormat("en-US", { timeZone: zone }).format(now);
  } catch {
    zone = "Asia/Kolkata";
  }

  const today = zonedParts(now, zone);
  const targetYear = year > today.year ? year : today.year;
  const unlock = zonedMidnight(targetYear, month, day, zone);
  if (!unlock || unlock.getTime() <= now.getTime()) return null;
  return unlock;
}
