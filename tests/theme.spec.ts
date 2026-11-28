import { expect, test } from "./fixtures";

const NAVY = "rgb(11, 31, 63)";
const WHITE = "rgb(255, 255, 255)";

const bodyBg = (page: import("@playwright/test").Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

/** Picks a theme with the header switch (inside the menu on phones). */
async function choose(page: import("@playwright/test").Page, isMobile: boolean, title: string) {
  if (isMobile) {
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("dialog", { name: "Menu" }).getByTitle(title, { exact: true }).click();
    await page.keyboard.press("Escape");
  } else {
    await page.getByRole("banner").getByTitle(title, { exact: true }).filter({ visible: true }).click();
  }
}

test.describe("theme switch", () => {
  test("Light and Dark choices apply, persist across reloads, and Auto restores Lagos time", async ({ page, isMobile }) => {
    await page.goto("/contact");
    const html = page.locator("html");

    await choose(page, isMobile, "Light");
    await expect(html).toHaveAttribute("data-theme-pref", "light");
    await expect(html).toHaveAttribute("data-family", "light");
    await expect(html).toHaveAttribute("data-hero-set", "day");
    expect(await bodyBg(page)).toBe(WHITE);

    await page.reload();
    await expect(html).toHaveAttribute("data-theme-pref", "light");
    expect(await bodyBg(page)).toBe(WHITE);

    await choose(page, isMobile, "Dark");
    await expect(html).toHaveAttribute("data-family", "dark");
    await expect(html).toHaveAttribute("data-hero-set", "night");
    expect(await bodyBg(page)).toBe(NAVY);

    await choose(page, isMobile, "Auto (Lagos time)");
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
