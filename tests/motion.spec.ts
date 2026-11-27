import { expect, test } from "./fixtures";

// Runs in the "motion-*" projects, after everything else and one browser at a
// time: animated WebGL and 3D layers in a software-rendered browser are slow
// (real devices draw them on the GPU).
test.use({ motion: "on" });
test.describe.configure({ timeout: 120_000 });

const cardState = (page: import("@playwright/test").Page) =>
  page.evaluate(() => getComputedStyle(document.querySelector(".bo-corridor-card")!).animationPlayState);

test("pause animations stops motion and survives a reload", async ({ page }) => {
  await page.goto("/");
  expect(await cardState(page)).toBe("running");
  await page.getByRole("button", { name: /pause animations/i }).first().click();

  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  expect(await cardState(page)).toBe("paused");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  expect(await cardState(page)).toBe("paused");

  await page.getByRole("button", { name: /play animations/i }).first().click();
  await expect(page.locator("html")).not.toHaveAttribute("data-motion", "paused");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("freezes the corridor and skips the headline reveal", async ({ page }) => {
    await page.goto("/");
    const state = await page.evaluate(() => ({
      card: getComputedStyle(document.querySelector(".bo-corridor-card")!).animationPlayState,
      reveal: getComputedStyle(document.querySelector(".bo-reveal-line > span")!).animationName,
    }));
    expect(state).toEqual({ card: "paused", reveal: "none" });
  });
});
