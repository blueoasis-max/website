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
    expect(state.base).toMatch(/^rgb\(\d+ \d+ \d+\)$/);
    expect(["day", "night"]).toContain(state.set);
  });

  test("has no serious accessibility violations", async ({ page }) => {
    await page.goto("/");
    await expectNoSeriousA11yViolations(page);
  });
});
