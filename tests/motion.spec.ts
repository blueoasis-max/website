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

test("Watch it work advances step by step as the visitor scrolls", async ({ page, isMobile }) => {
  await page.goto("/");
  const section = page.locator("#watch-it-work");
  const messages = section.locator("figure ol > li");
  const steps = section.locator("li[data-step]");
  const readingLine = isMobile ? 0.67 : 0.5;

  const expected = [1, 2, 3, 6];
  for (let i = 0; i < 4; i++) {
    await steps.nth(i).evaluate((el, line) => {
      const r = el.getBoundingClientRect();
      window.scrollBy(0, r.top + 40 - window.innerHeight * line);
    }, readingLine);
    await expect(steps.nth(i)).toHaveAttribute("aria-current", "step");
    await expect(messages).toHaveCount(expected[i], { timeout: 5000 });
  }
  await expect(section).toContainText("Replied in 4 seconds (example)");
  await expect(section).toContainText("Illustrative example with a fictional business.");
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("Watch it work shows the whole conversation as a static sequence", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#watch-it-work");
    await expect(section.locator("figure ol > li")).toHaveCount(6);
    await expect(section.locator("li[aria-current]")).toHaveCount(0);
    await expect(section.getByText("Hi, do you have a room this weekend?")).toBeVisible();
  });

  test("freezes the corridor and skips the headline reveal", async ({ page }) => {
    await page.goto("/");
    const state = await page.evaluate(() => ({
      card: getComputedStyle(document.querySelector(".bo-corridor-card")!).animationPlayState,
      reveal: getComputedStyle(document.querySelector(".bo-reveal-line > span")!).animationName,
    }));
    expect(state).toEqual({ card: "paused", reveal: "none" });
  });
});
