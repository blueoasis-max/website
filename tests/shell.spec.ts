import { expect, test } from "./fixtures";
import { expectNoHorizontalScroll, expectNoSeriousA11yViolations, watchErrors } from "./helpers";

const ROUTES = ["/", "/about", "/services", "/pricing", "/insights", "/contact", "/privacy", "/terms"];

for (const path of ROUTES) {
  test(`${path} has header, footer, one h1 and no accessibility or console errors`, async ({ page }) => {
    const errors = watchErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expectNoHorizontalScroll(page);
    await expectNoSeriousA11yViolations(page);
    expect(errors).toEqual([]);
  });
}

test("every page ends with the footer call to action", async ({ page }) => {
  for (const path of ["/", "/contact", "/insights", "/privacy"]) {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    await expect(footer.getByRole("heading", { level: 2, name: "Strategy first. Results always." })).toBeAttached();
    await expect(footer.getByRole("link", { name: "Book a free strategy call" })).toBeAttached();
    await expect(footer.getByRole("link", { name: "See pricing" })).toHaveAttribute("href", "/pricing");
    await expect(footer.getByRole("link", { name: "Free AI Growth Audit" })).toHaveAttribute("href", "/audit");
  }
});

test("with animations paused, the footer is shown still, with nothing hidden for an entrance", async ({ page }) => {
  // The fixture pauses animations by default.
  await page.goto("/about");
  const footer = page.getByRole("contentinfo");
  await expect(footer.locator(".mrf-sub")).toHaveCSS("opacity", "1");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.getByText("Strategy first.")).toBeVisible();
  await expect(footer.getByRole("link", { name: "Home", exact: true })).toBeVisible();
});

test("unknown pages return 404 with a way back", async ({ page }) => {
  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Back to the home page" })).toBeVisible();
});

test("footer shows the public email only, and the Lagos time", async ({ page }) => {
  await page.goto("/about");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("link", { name: "blueoasis@blueoasis.me" })).toHaveAttribute(
    "href",
    "mailto:blueoasis@blueoasis.me",
  );
  // Studio hours (Mon–Fri 9:00–17:00 Lagos) show "in the studio"; otherwise the time in Lagos.
  await expect(footer).toContainText(/It's \d{2}:\d{2} in Lagos, Nigeria|We're in the studio in Lagos right now/);
  await expect(page.locator("body")).not.toContainText("blueoasis@gmail.com");
});

test("every Book button opens the booking dialog, which says booking isn't live yet", async ({ page }) => {
  await page.goto("/about");
  const dialog = page.getByRole("dialog", { name: "Book your free strategy call" });
  // The closing call to action now lives in the footer on every page.
  await page.getByRole("contentinfo").getByRole("link", { name: "Book a free strategy call" }).click();
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("Online booking is being set up");
  await expect(dialog.getByRole("link", { name: /Email blueoasis@blueoasis\.me/ })).toHaveAttribute(
    "href",
    /^mailto:blueoasis@blueoasis\.me\?subject=Free%20strategy%20call/,
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("hero Book button opens the dialog; the audit button opens the audit", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("main section").first();
  await hero.getByRole("link", { name: "Book a free strategy call" }).click();
  await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toBeVisible();
  await page.keyboard.press("Escape");
  await hero.getByRole("link", { name: "Take the free AI Growth Audit" }).click();
  await expect(page).toHaveURL(/\/audit$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test.describe("desktop header", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("navigation links work and mark the current page", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main" }).first();
    await nav.getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/\/services$/);
    await expect(nav.getByRole("link", { name: "Services" })).toHaveAttribute("aria-current", "page");
  });
});

test.describe("mobile menu and sticky bar", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("menu opens, traps focus, navigates and closes", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("button", { name: "Menu" }).click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    expect(await page.evaluate(() => !!document.activeElement?.closest("dialog"))).toBe(true);
    await menu.getByRole("link", { name: "Pricing" }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(menu).toBeHidden();
  });

  test("sticky Book a call bar appears after scrolling and is absent on the contact page", async ({ page }) => {
    await page.goto("/about");
    const bar = page.getByRole("link", { name: "Book a call", exact: true });
    await expect(bar).toBeHidden();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(bar).toBeVisible();
    await page.goto("/contact");
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.getByRole("link", { name: "Book a call", exact: true })).toHaveCount(0);
  });
});
