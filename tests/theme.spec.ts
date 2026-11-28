import { expect, test } from "./fixtures";

// Blue_Oasis_Colours.md: Warm Sand by day, Midnight by night.
const SAND = "rgb(243, 230, 211)";
const MIDNIGHT = "rgb(11, 31, 63)";

const themeColor = (page: import("@playwright/test").Page) =>
  page.locator('meta[name="theme-color"]').getAttribute("content");

const bodyBg = (page: import("@playwright/test").Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test.describe("theme switch", () => {
  test("Light and Dark choices apply, persist across reloads, and Auto restores Lagos time", async ({ page }) => {
    await page.goto("/lab/styleguide");
    const html = page.locator("html");

    await page.getByRole("main").getByTitle("Light", { exact: true }).click();
    await expect(html).toHaveAttribute("data-theme-pref", "light");
    await expect(html).toHaveAttribute("data-family", "light");
    await expect(html).toHaveAttribute("data-theme", "day");
    await expect(html).toHaveAttribute("data-hero-set", "day");
    expect(await bodyBg(page)).toBe(SAND);
    expect(await themeColor(page)).toBe("#F3E6D3");

    await page.reload();
    await expect(html).toHaveAttribute("data-theme-pref", "light");
    expect(await bodyBg(page)).toBe(SAND);

    await page.getByRole("main").getByTitle("Dark", { exact: true }).click();
    await expect(html).toHaveAttribute("data-family", "dark");
    await expect(html).toHaveAttribute("data-theme", "night");
    await expect(html).toHaveAttribute("data-hero-set", "night");
    expect(await bodyBg(page)).toBe(MIDNIGHT);
    expect(await themeColor(page)).toBe("#0B1F3F");
    // Night: headings white, links Sky Blue, filled buttons Sand with Deep Navy text, Ember kept as a detail colour.
    const roles = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      return ["--heading", "--link", "--cta", "--cta-ink", "--accent"].map((v) => cs.getPropertyValue(v).trim());
    });
    expect(roles).toEqual(["rgb(255 255 255)", "rgb(111 168 255)", "rgb(243 230 211)", "rgb(11 31 63)", "rgb(255 138 76)"]);

    await page.getByRole("main").getByTitle("Auto (Lagos time)", { exact: true }).click();
    await expect(html).toHaveAttribute("data-theme-pref", "auto");
    expect(await page.evaluate(() => localStorage.getItem("bo:theme"))).toBeNull();
  });

  test("a saved choice is applied by the head script before the page is interactive", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("bo:theme", "dark"));
    await page.goto("/contact", { waitUntil: "domcontentloaded" });
    await expect(page.locator("html")).toHaveAttribute("data-family", "dark");
    expect(await bodyBg(page)).toBe(MIDNIGHT);
  });
});
