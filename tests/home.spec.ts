import { expect, test } from "./fixtures";
import { expectNoHorizontalScroll, expectNoSeriousA11yViolations, watchErrors } from "./helpers";

test.describe("home page", () => {
  test("renders the hero with approved copy and no errors", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /From online presence\s*to market authority\./,
    );
    await expect(page.getByText("Blue Oasis helps small businesses turn attention into revenue")).toBeVisible();
    await expectNoHorizontalScroll(page);
    expect(errors).toEqual([]);
  });

  test("Lagos time is applied before React loads", async ({ page }) => {
    await page.goto("/");
    const state = await page.evaluate(() => ({
      base: getComputedStyle(document.documentElement).getPropertyValue("--hero-base").trim(),
      set: document.documentElement.dataset.heroSet,
    }));
    expect(state.base).toMatch(/^\d+ \d+ \d+$/);
    expect(["day", "night"]).toContain(state.set);
  });

  test("hero CTAs lead to working pages", async ({ page }) => {
    await page.goto("/");
    const hero = page.locator("section").first();
    await hero.getByRole("link", { name: "See pricing" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    await page.goto("/");
    await hero.getByRole("link", { name: "Book a free strategy call" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("link", { name: "blueoasis@blueoasis.me" })).toBeVisible();
  });

  test("has no serious accessibility violations", async ({ page }) => {
    await page.goto("/");
    await expectNoSeriousA11yViolations(page);
  });
});

test.describe("motion controls", () => {
  test.use({ motion: "on" });
  // Animated WebGL in a software-rendered browser is slow; real devices are not.
  test.describe.configure({ timeout: 120_000 });

  test("pause animations stops motion and survives a reload", async ({ page }) => {
    await page.goto("/");
    expect(
      await page.evaluate(() => getComputedStyle(document.querySelector(".bo-corridor-card")!).animationPlayState),
    ).toBe("running");
    await page.getByRole("button", { name: /pause animations/i }).click();
    const cardState = () =>
      page.evaluate(() => getComputedStyle(document.querySelector(".bo-corridor-card")!).animationPlayState);

    await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
    expect(await cardState()).toBe("paused");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
    expect(await cardState()).toBe("paused");

    await page.getByRole("button", { name: /play animations/i }).click();
    await expect(page.locator("html")).not.toHaveAttribute("data-motion", "paused");
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce", motion: "on" });

  test("freezes the corridor and skips the headline reveal", async ({ page }) => {
    await page.goto("/");
    const state = await page.evaluate(() => ({
      card: getComputedStyle(document.querySelector(".bo-corridor-card")!).animationPlayState,
      reveal: getComputedStyle(document.querySelector(".bo-reveal-line > span")!).animationName,
    }));
    expect(state).toEqual({ card: "paused", reveal: "none" });
  });
});
