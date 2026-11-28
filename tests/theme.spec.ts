import { expect, test } from "./fixtures";

const NAVY = "rgb(11, 31, 63)";
const WHITE = "rgb(255, 255, 255)";

const bodyBg = (page: import("@playwright/test").Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test.describe("theme switch", () => {
  test("Light and Dark choices apply, persist across reloads, and Auto restores Lagos time", async ({ page }) => {
    await page.goto("/lab/styleguide");
    const html = page.locator("html");

    await page.getByRole("main").getByTitle("Light", { exact: true }).click();
    await expect(html).toHaveAttribute("data-theme-pref", "light");
    await expect(html).toHaveAttribute("data-family", "light");
    await expect(html).toHaveAttribute("data-hero-set", "day");
    expect(await bodyBg(page)).toBe(WHITE);

    await page.reload();
    await expect(html).toHaveAttribute("data-theme-pref", "light");
    expect(await bodyBg(page)).toBe(WHITE);

    await page.getByRole("main").getByTitle("Dark", { exact: true }).click();
    await expect(html).toHaveAttribute("data-family", "dark");
    await expect(html).toHaveAttribute("data-hero-set", "night");
    expect(await bodyBg(page)).toBe(NAVY);

    await page.getByRole("main").getByTitle("Auto (Lagos time)", { exact: true }).click();
    await expect(html).toHaveAttribute("data-theme-pref", "auto");
    expect(await page.evaluate(() => localStorage.getItem("bo:theme"))).toBeNull();
  });

  test("a saved choice is applied by the head script before the page is interactive", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("bo:theme", "dark"));
    await page.goto("/contact", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-family", "dark");
    expect(await bodyBg(page)).toBe(NAVY);
  });
});
