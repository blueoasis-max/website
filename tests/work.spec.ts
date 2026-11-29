import { ALL_CLIENTS } from "../src/content/clients";
import { expectNoHorizontalScroll, expectNoSeriousA11yViolations, watchErrors } from "./helpers";
import { expect, test } from "./fixtures";

// Every client starts hidden (show: false). These tests check that nothing leaks to public pages, and that
// the private preview (/lab/clients) works: slider, logo loop, project drawer, filters and client pages.
// The preview exists locally and on Vercel preview deployments only: on production (VERCEL_ENV=production)
// src/proxy.ts returns 404 for /lab/*. Checked against the deployed site, not here.

test.describe("client work stays hidden until the founders switch clients on", () => {
  test("home has no logo loop and nothing names a client", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("button", { name: /^View our work with/ })).toHaveCount(0);
    const html = await page.content();
    for (const c of ALL_CLIENTS) expect(html).not.toContain(c.name);
  });

  test("a hidden client's page returns 404", async ({ request }) => {
    for (const id of ["astra-energy", "doxnplay", "not-a-client"]) {
      expect((await request.get(`/work/${id}`)).status()).toBe(404);
    }
  });

  test("the preview is out of search", async ({ page }) => {
    await page.goto("/lab/clients");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.getByRole("note")).toContainText("Private preview");
  });
});

test.describe("client preview (/lab/clients)", () => {
  test("logo loop: one button per client, the copy hidden from screen readers and the keyboard", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/lab/clients");
    // Duplicated set for the seamless loop is aria-hidden, so the accessible buttons are one per client.
    await expect(page.getByRole("button", { name: /^View our work with/ })).toHaveCount(ALL_CLIENTS.length);
    await expect(page.locator(".bo-loop-set[aria-hidden=true] button")).toHaveCount(ALL_CLIENTS.length);
    await expect(page.locator(".bo-loop-set[aria-hidden=true]")).toHaveAttribute("inert", "");
    await expectNoHorizontalScroll(page);
    await expectNoSeriousA11yViolations(page);
    expect(errors).toEqual([]);
  });

  test("a logo opens the project drawer by keyboard; Esc closes it and focus returns", async ({ page }) => {
    await page.goto("/lab/clients");
    const logo = page.getByRole("button", { name: "View our work with Astra Energy Nig Ltd" });
    await logo.focus();
    await page.keyboard.press("Enter");
    const drawer = page.getByRole("dialog", { name: "Astra Energy Nig Ltd" });
    await expect(drawer).toBeVisible();
    for (const heading of ["About", "The problem", "What we did", "What we delivered", "What we achieved", "Gallery"]) {
      await expect(drawer.getByRole("heading", { name: heading, exact: true })).toBeVisible();
    }
    // No results or testimonial blocks without confirmed entries.
    await expect(drawer.getByRole("heading", { name: "Results" })).toHaveCount(0);
    await expect(drawer.getByRole("heading", { name: "What they said" })).toHaveCount(0);
    await expectNoSeriousA11yViolations(page);
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(logo).toBeFocused();
  });

  test("the drawer's Book button opens booking", async ({ page }) => {
    await page.goto("/lab/clients");
    await page.getByRole("button", { name: "View our work with Nexus Global Shelters Ltd" }).focus();
    await page.keyboard.press("Enter");
    const drawer = page.getByRole("dialog", { name: "Nexus Global Shelters Ltd" });
    await drawer.getByRole("link", { name: "Book a free strategy call" }).click();
    await expect(drawer).toBeHidden();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toBeVisible();
  });

  test("service filters narrow the project grid", async ({ page }) => {
    await page.goto("/lab/clients");
    const cards = page.locator("#main ul.grid > li");
    await expect(cards).toHaveCount(ALL_CLIENTS.length);
    await page.getByRole("button", { name: "Websites", exact: true }).click();
    await expect(page.getByRole("button", { name: "Websites", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect(cards).toHaveCount(ALL_CLIENTS.filter((c) => c.services.some((s) => ["Website", "Landing page", "Online booking", "SEO"].includes(s))).length);
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(cards).toHaveCount(ALL_CLIENTS.length);
  });

  test("slider: a button per slide with a cover, and choosing one shows it", async ({ page }) => {
    await page.goto("/lab/clients");
    const slider = page.getByRole("region", { name: "Featured work" });
    const withCovers = ALL_CLIENTS.filter((c) => c.gallery.length);
    await expect(slider.locator(".slide-nav-item")).toHaveCount(withCovers.length);
    await slider.getByRole("button", { name: withCovers[2].name }).click();
    await expect(slider.locator(".slide-nav-item").nth(2)).toHaveAttribute("aria-current", "true");
    await expect(slider.getByText(`Slide 3 of ${withCovers.length}: ${withCovers[2].name}`)).toBeAttached();
    await expect(slider.getByRole("link", { name: /^View the project/ })).toHaveAttribute("href", `/lab/clients/${withCovers[2].id}`);
  });

  test("client page: one h1, gallery opens larger, and founders' notes never show", async ({ page }) => {
    await page.goto("/lab/clients/doxnplay");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("DoxnPlay");
    await expect(page.locator("body")).not.toContainText("[[TBD");
    await expect(page.locator("body")).not.toContainText("(Confirm");
    await page.getByRole("button", { name: /DoxnPlay explainer ad proposal cover/ }).click();
    const big = page.getByRole("dialog", { name: "DoxnPlay explainer ad proposal cover" });
    await expect(big).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(big).toBeHidden();
    await expectNoSeriousA11yViolations(page);
  });
});
