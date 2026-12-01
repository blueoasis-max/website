import fs from "node:fs";
import { ALL_CLIENTS, CLIENTS, hasSnapshot, LOGO_CLIENTS, logoSlide, PROJECTS, WORK_PAGES } from "../src/content/clients";
import { expectNoHorizontalScroll, expectNoSeriousA11yViolations, watchErrors } from "./helpers";
import { expect, test } from "./fixtures";

// Clients and projects (src/content/clients.json). Clients: the Lumina slider on the Work page (only the
// clients' logo files) and the moving logo strip on Home and Work (logos, or names as the logo). Projects:
// work with pictures, in the project cards. A brand can be both; The Blue Crimson is a project only.

const isFirefox = (page: import("@playwright/test").Page) => page.context().browser()?.browserType().name() === "firefox";

test.describe("clients and projects", () => {
  test("the data: Blue Crimson is a project, not a client; every logo in the strip is a real file", () => {
    expect(CLIENTS.map((c) => c.id)).not.toContain("blue-crimson");
    expect(PROJECTS.map((c) => c.id)).toContain("blue-crimson");
    expect(CLIENTS.map((c) => c.id)).toContain("astra-energy");
    expect(PROJECTS.map((c) => c.id)).toContain("astra-energy");
    for (const c of CLIENTS) if (c.logo) expect(c.logo).toMatch(/^\/clients\/case-files\/.+\.png$/);
    // Every logo has its slider image (scripts/make-logo-slides.mjs).
    for (const c of LOGO_CLIENTS) expect(fs.existsSync(`public${logoSlide(c)}`), c.id).toBe(true);
  });

  test("home: the client strip lists every client once; clients with a write-up open their snapshot", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/");
    const strip = page.locator(".bo-loop-set:not([aria-hidden])").first();
    await expect(strip.locator("li")).toHaveCount(CLIENTS.length);
    // Colour without hovering: logos in their own colours (no grey filter) with a gradient bar; name tiles
    // filled with a gradient.
    expect(await strip.locator("img").first().evaluate((img) => getComputedStyle(img).filter)).toBe("none");
    await expect(strip.locator(".bo-grad-bottom")).toHaveCount(CLIENTS.filter((c) => c.logo).length);
    await expect(strip.locator(".bo-grad-fill")).toHaveCount(CLIENTS.filter((c) => !c.logo).length);
    await expect(strip.locator(".bo-grad-fill").first()).toContainText("Gift Card Home");
    await expect(page.getByRole("button", { name: /^View our work with/ })).toHaveCount(CLIENTS.filter(hasSnapshot).length);
    // Name tiles for clients without a logo file; never the project-only Blue Crimson.
    await expect(strip.getByRole("img", { name: "Eddyliz Printz Xpress Ltd" })).toBeAttached();
    await expect(strip).toContainText("Gift Card Home");
    await expect(page.locator("body")).not.toContainText("The Blue Crimson");
    // The duplicate set for the seamless loop is hidden from screen readers and the keyboard.
    await expect(page.locator(".bo-loop-set[aria-hidden=true]").first()).toHaveAttribute("inert", "");
    await expectNoHorizontalScroll(page);
    expect(errors).toEqual([]);
  });

  test("a logo opens the project drawer by keyboard; Esc closes it and focus returns", async ({ page }) => {
    await page.goto("/");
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
    await page.goto("/");
    await page.getByRole("button", { name: "View our work with Nexus Global Shelters Ltd" }).focus();
    await page.keyboard.press("Enter");
    const drawer = page.getByRole("dialog", { name: "Nexus Global Shelters Ltd" });
    await drawer.getByRole("link", { name: "Book a free strategy call" }).click();
    await expect(drawer).toBeHidden();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toBeVisible();
  });

  test("Work page: heading, clients (logo slider and strip), then project cards", async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto("/work");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Our work");
    await expect(page.getByRole("heading", { level: 2, name: "Brands we've worked with" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Projects" })).toBeVisible();
    await expect(page.locator(".bo-loop-set:not([aria-hidden]) li")).toHaveCount(CLIENTS.length);
    await expect(page.locator("#main ul.grid > li")).toHaveCount(PROJECTS.length);
    await expect(page.locator("#main ul.grid")).toContainText("The Blue Crimson");
    await expectNoHorizontalScroll(page);
    if (!isFirefox(page)) await expectNoSeriousA11yViolations(page);
    expect(errors).toEqual([]);
  });

  test("slider: only the logo files, a button per logo, and choosing one shows it", async ({ page }) => {
    await page.goto("/work");
    const slider = page.getByRole("region", { name: "Client logos" });
    await expect(slider.locator(".slide-nav-item")).toHaveCount(LOGO_CLIENTS.length);
    await expect(slider).not.toContainText("The Blue Crimson");
    await expect(slider).not.toContainText("Gift Card Home");
    const third = LOGO_CLIENTS[2];
    await slider.getByRole("button", { name: third.name }).click();
    await expect(slider.locator(".slide-nav-item").nth(2)).toHaveAttribute("aria-current", "true");
    await expect(slider.getByText(`Slide 3 of ${LOGO_CLIENTS.length}: ${third.name}`)).toBeAttached();
    await expect(slider.getByRole("link", { name: /^View our work/ })).toHaveAttribute("href", `/work/${third.id}`);
  });

  test("service filters narrow the project cards", async ({ page }) => {
    await page.goto("/work");
    const cards = page.locator("#main ul.grid > li");
    await page.getByRole("button", { name: "Brand identity", exact: true }).click();
    await expect(page.getByRole("button", { name: "Brand identity", exact: true })).toHaveAttribute("aria-pressed", "true");
    const brand = ["Brand identity", "Brand naming", "Brand messaging", "Print and stationery", "Vehicle livery"];
    await expect(cards).toHaveCount(PROJECTS.filter((c) => c.services.some((s) => brand.includes(s))).length);
    await page.getByRole("button", { name: "All", exact: true }).click();
    await expect(cards).toHaveCount(PROJECTS.length);
  });

  test("every write-up has its own page; anything else returns 404", async ({ request }) => {
    for (const c of WORK_PAGES) expect((await request.get(`/work/${c.id}`)).status(), c.id).toBe(200);
    for (const c of ALL_CLIENTS.filter((x) => !hasSnapshot(x))) expect((await request.get(`/work/${c.id}`)).status(), c.id).toBe(404);
    for (const path of ["/work/not-a-client", "/lab/clients"]) expect((await request.get(path)).status(), path).toBe(404);
  });

  test("a project page: one h1, gallery opens larger, and founders' notes never show", async ({ page }) => {
    await page.goto("/work/doxnplay");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("DoxnPlay");
    for (const note of ["[[TBD", "(Confirm", "(if produced)"]) await expect(page.locator("body")).not.toContainText(note);
    await expect(page.getByRole("link", { name: /Our work/ })).toHaveAttribute("href", "/work");
    await page.getByRole("button", { name: /DoxnPlay explainer ad proposal cover/ }).click();
    const big = page.getByRole("dialog", { name: "DoxnPlay explainer ad proposal cover" });
    await expect(big).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(big).toBeHidden();
    await expectNoSeriousA11yViolations(page);
  });

  test("a client without pictures (proposal work) has a page with its write-up and a name tile", async ({ page }) => {
    await page.goto("/work/gift-card-home");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Gift Card Home");
    await expect(page.getByRole("heading", { name: "What we did" })).toBeVisible();
    await expect(page.locator("body")).not.toContainText("(Confirm");
  });
});
