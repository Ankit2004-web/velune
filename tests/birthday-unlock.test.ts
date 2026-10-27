import { describe, expect, it } from "vitest";
import { birthdayUnlockAt } from "@/lib/birthday-unlock";

describe("birthday unlock", () => {
  it("opens at midnight when the birthday date begins", () => {
    const before = new Date("2026-10-27T18:29:00.000Z");
    const unlock = birthdayUnlockAt("1998-10-28", "Asia/Kolkata", before);
    expect(unlock?.toISOString()).toBe("2026-10-27T18:30:00.000Z");
  });

  it("opens immediately once midnight has passed", () => {
    const after = new Date("2026-10-27T18:30:00.000Z");
    expect(birthdayUnlockAt("1998-10-28", "Asia/Kolkata", after)).toBeNull();
  });

  it("opens immediately when this year's birthday has already passed", () => {
    const later = new Date("2026-10-29T04:00:00.000Z");
    expect(birthdayUnlockAt("1998-10-28", "Asia/Kolkata", later)).toBeNull();
  });

  it("waits for a birthday set in a future year", () => {
    const now = new Date("2026-10-27T18:29:00.000Z");
    const unlock = birthdayUnlockAt("2027-10-28", "Asia/Kolkata", now);
    expect(unlock?.toISOString()).toBe("2027-10-27T18:30:00.000Z");
  });
});
