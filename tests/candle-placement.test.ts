import { describe, expect, it } from "vitest";
import { cakeCatalog } from "@/config/cakes/catalog";
import { findCakeCandles, listCakeCandleLayouts } from "@/config/candles/placements";

describe("cake candle placement", () => {
  it("gives every catalog cake five bases on its own top", () => {
    for (const cake of cakeCatalog) {
      const layout = findCakeCandles(cake.id);
      expect(layout.cakeId).toBe(cake.id);
      expect(layout.placements).toHaveLength(5);
      for (const spot of layout.placements) {
        expect(spot.x).toBeGreaterThan(0.2);
        expect(spot.x).toBeLessThan(0.8);
        expect(spot.y).toBeGreaterThan(0.18);
        expect(spot.y).toBeLessThan(0.62);
      }
      expect(Math.abs(layout.placements[2].x - 0.5)).toBeLessThan(0.08);
    }
  });

  it("keeps the illustrated cake and separates neighboring bases", () => {
    expect(findCakeCandles(undefined).cakeId).toBe("chocolate-cake");
    expect(findCakeCandles("illustration").placements).toHaveLength(5);
    for (const layout of listCakeCandleLayouts()) {
      for (let left = 0; left < layout.placements.length; left += 1) {
        for (let right = left + 1; right < layout.placements.length; right += 1) {
          const a = layout.placements[left];
          const b = layout.placements[right];
          const distance = Math.hypot(a.x - b.x, (a.y - b.y) * 2.4);
          expect(distance).toBeGreaterThan(0.04);
        }
      }
    }
  });
});
