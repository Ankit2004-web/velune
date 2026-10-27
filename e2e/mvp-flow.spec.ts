import { expect, test } from "@playwright/test";

test("creator can publish and recipient can finish the surprise", async ({ page }) => {
  await page.goto("/create");
  await page.getByTestId("recipient-name").fill("Aanya");
  await page.getByRole("button", { name: /Message/ }).click();
  await page.getByTestId("letter-content").fill("Happy birthday from the E2E test.");
  await page.getByRole("button", { name: /Delivery/ }).click();
  await page.getByTestId("publish-birthday").click();
  await expect(page.getByTestId("open-share-link")).toBeVisible({ timeout: 15000 });
  await page.getByTestId("open-share-link").click();

  await expect(page.getByTestId("experience-player")).toBeVisible();
  await page.getByRole("button", { name: "Turn on the lights" }).click();
  await page.getByTestId("open-surprise").click();
  await page.getByRole("button", { name: "Skip balloons" }).click();
  await page.getByRole("button", { name: "See the cake" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByTestId("blow-candles").click();
  const tapToBlow = page.getByRole("button", { name: "Tap to blow" });
  const continueWish = page.getByRole("button", { name: "Continue" });
  await expect(tapToBlow.or(continueWish)).toBeVisible();
  if (await tapToBlow.isVisible()) await tapToBlow.click();
  await continueWish.click();
  await page.getByTestId("cut-cake").click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByTestId("open-letter").click();
  await expect(page.getByText("Happy birthday from the E2E test.")).toBeVisible();
  await page.getByRole("button", { name: "Finish" }).click();
  await page.getByTestId("reaction-heart").click();
  await expect(page.getByTestId("experience-player")).toHaveAttribute("data-scene", "finale");
});

test("demo experience works with reduced motion and without needing audio", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/b/demo-romantic-rose");
  await expect(page.getByRole("button", { name: "Turn on the lights" })).toBeVisible();
  await page.getByRole("button", { name: "Turn on the lights" }).click();
  await page.getByTestId("open-surprise").click();
  await page.getByRole("button", { name: "Skip balloons" }).click();
  await page.getByRole("button", { name: "See the cake" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Skip" }).first().click();
  await page.getByRole("button", { name: "Skip" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Skip to finale" }).click();
  await expect(page.getByTestId("experience-player")).toHaveAttribute("data-scene", "finale");
});
