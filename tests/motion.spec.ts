import { expect, test } from "./fixtures";

// Runs in the "motion-*" projects, after everything else and one browser at a
// time: animated 3D layers and canvases in a software-rendered browser are slow
// (real devices draw them on the GPU).
test.use({ motion: "on" });
test.describe.configure({ timeout: 120_000 });

// While the hero plays, its section is a tall scroll track (the morph follows the
// scroll); shown still, it is one screen tall.
const heroIsTrack = (page: import("@playwright/test").Page) =>
  page.locator('section[aria-labelledby="hero-title"]').evaluate((el) => el.getBoundingClientRect().height > window.innerHeight + 1000);

test("pause animations stops motion and survives a reload", async ({ page }) => {
  await page.goto("/");
  await expect.poll(() => heroIsTrack(page)).toBe(true);
  await page.getByRole("button", { name: /pause animations/i }).first().click();

  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  await expect.poll(() => heroIsTrack(page)).toBe(false);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
  await expect.poll(() => heroIsTrack(page)).toBe(false);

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

test("a blue ripple covers the page on navigation, then clears", async ({ page }) => {
  await page.goto("/about");
  // The footer links show once the footer has risen in; click when a visitor could see them.
  const footerLink = page.getByRole("contentinfo").getByRole("link", { name: "Pricing", exact: true });
  await footerLink.scrollIntoViewIfNeeded();
  await expect(page.locator(".mrf-root")).toHaveClass(/mrf-in/, { timeout: 20_000 });
  // …and once its staggered entrance has finished moving the links into place.
  await page.waitForFunction(() =>
    document.querySelector(".mrf-root")!.getAnimations({ subtree: true }).every((a) => !(a instanceof CSSTransition)),
  );
  await footerLink.click();
  await expect(page.locator(".bo-ripple")).toBeAttached();
  await expect(page).toHaveURL(/\/pricing$/);
  await expect(page.locator(".bo-ripple")).toHaveCount(0, { timeout: 6000 });
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Start where you are. Scale as you grow.");
});

test("booking buttons and same-page links never trigger the ripple", async ({ page }) => {
  await page.goto("/services");
  await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "Custom projects" }).click();
  await expect(page).toHaveURL(/\/services#custom-projects$/);
  await expect(page.locator(".bo-ripple")).toHaveCount(0);
  await page.getByRole("contentinfo").getByRole("link", { name: "Book a free strategy call" }).click();
  await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toBeVisible();
  await expect(page.locator(".bo-ripple")).toHaveCount(0);
});

test("the hero headline and buttons fade in as the visitor scrolls", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator('section[aria-labelledby="hero-title"]');
  const content = hero.locator("h1").locator("..");
  await expect(hero.getByText("Strategic digital growth")).toBeVisible({ timeout: 10_000 });
  await expect.poll(() => content.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeLessThan(0.1);
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect.poll(() => content.evaluate((el) => Number(getComputedStyle(el).opacity)), { timeout: 15_000 }).toBeGreaterThan(0.9);
  await expect(hero.getByRole("link", { name: "Take the free AI Growth Audit" })).toBeVisible();
});

test("the OASIS values play once when scrolled into view", async ({ page }) => {
  await page.goto("/about");
  const values = page.locator("[data-reveal]").first();
  await expect(values).toHaveAttribute("data-reveal", "armed");
  await values.scrollIntoViewIfNeeded();
  await expect(values).toHaveAttribute("data-reveal", "shown");
});

test("the AI lead follow-up sequence plays through its four steps, and can be replayed", async ({ page }) => {
  await page.goto("/services");
  const section = page.locator("#lead-follow-up");
  const steps = section.locator("ol").last().locator("> li");
  // Before it's in view, nothing has played.
  await expect(section.getByText("Lead re-engaged · handed to your team")).toHaveCount(0);
  await section.locator("figure").scrollIntoViewIfNeeded();
  await expect(steps.nth(0)).toHaveAttribute("aria-current", "step");
  await expect(section.getByText("New enquiry · WhatsApp")).toBeVisible();
  await expect(steps.nth(1)).toHaveAttribute("aria-current", "step", { timeout: 8_000 });
  await expect(section.getByText("Lead notes")).toBeVisible();
  await expect(steps.nth(3)).toHaveAttribute("aria-current", "step", { timeout: 15_000 });
  await expect(section.getByText("Lead re-engaged · handed to your team")).toBeVisible({ timeout: 8_000 });
  await section.getByRole("button", { name: "Play again" }).click();
  await expect(steps.nth(0)).toHaveAttribute("aria-current", "step");
  await expect(section.getByText("Lead re-engaged · handed to your team")).toHaveCount(0);
});

test("Getting started rises in once, with flowing gradient numbers and titles", async ({ page }) => {
  await page.goto("/services");
  const list = page.locator("#getting-started [data-reveal]");
  await expect(list).toHaveAttribute("data-reveal", "armed");
  await list.scrollIntoViewIfNeeded();
  await expect(list).toHaveAttribute("data-reveal", "shown");
  const title = list.locator(".bo-grad-anim").nth(1);
  await expect(title).toHaveCSS("animation-name", "bo-grad-flow");
});

test("Pricing: switching packages counts the price to its new amount and slides the pill", async ({ page }) => {
  await page.goto("/pricing#web");
  const panel = page.locator("#panel-web");
  const toggle = panel.getByRole("tablist", { name: "Web Design packages" });
  await expect(toggle.getByRole("tab", { name: "Growth" })).toHaveAttribute("aria-selected", "true");
  // Record the price on every frame for a moment after choosing Premium ($2,500 to $5,000).
  const seen = await page.evaluate(async () => {
    const tab = document.querySelector<HTMLButtonElement>("#tier-web-premium")!;
    tab.click();
    const values = new Set<string>();
    const until = performance.now() + 900;
    while (performance.now() < until) {
      await new Promise(requestAnimationFrame);
      const el = document.querySelector("#tierpanel-web-premium [data-price] .bo-grad-text");
      if (el?.textContent) values.add(el.textContent);
    }
    return [...values];
  });
  expect(seen.at(-1)).toBe("$5,000");
  expect(seen.some((v) => v !== "$5,000" && v !== "$2,500")).toBe(true);
  // The white pill now sits in the Premium tab.
  await expect(toggle.getByRole("tab", { name: "Premium" }).locator("span[aria-hidden]")).toHaveCount(1);
  await expect(toggle.getByRole("tab", { name: "Growth" }).locator("span[aria-hidden]")).toHaveCount(0);
});

test("the footer hills and headline rise in when the footer comes into view", async ({ page }) => {
  await page.goto("/about");
  const footer = page.getByRole("contentinfo");
  await expect(footer).not.toHaveClass(/mrf-in/);
  await footer.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  // The reveal waits for the hills to finish painting.
  await expect(footer).toHaveClass(/mrf-in/, { timeout: 30_000 });
  await expect(footer.getByText("Strategy first.")).toBeVisible();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the footer is shown still, with nothing hidden for an entrance", async ({ page }) => {
    await page.goto("/about");
    const footer = page.getByRole("contentinfo");
    // Before the footer is ever seen, its text is already in place.
    await expect(footer.locator(".mrf-sub")).toHaveCSS("opacity", "1");
    await footer.scrollIntoViewIfNeeded();
    await expect(footer.getByText("Strategy first.")).toBeVisible();
  });

  test("the OASIS values show at once, with no entrance", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator("[data-reveal]")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Shared growth" })).toBeVisible();
  });

  test("page changes are instant, with no ripple", async ({ page }) => {
    await page.goto("/about");
    await page.getByRole("contentinfo").getByRole("link", { name: "Pricing", exact: true }).click();
    await expect(page).toHaveURL(/\/pricing$/);
    await expect(page.locator(".bo-ripple")).toHaveCount(0);
  });

  test("the AI lead follow-up shows the whole sequence at once, with no replay button", async ({ page }) => {
    await page.goto("/services");
    const section = page.locator("#lead-follow-up");
    await expect(section.locator("li[aria-current]")).toHaveCount(0);
    await expect(section.getByText("New enquiry · WhatsApp")).toBeVisible();
    await expect(section.getByText("Lead re-engaged · handed to your team")).toBeVisible();
    await expect(section.getByRole("button", { name: "Play again" })).toHaveCount(0);
  });

  test("Pricing: switching packages shows the new price at once", async ({ page }) => {
    await page.goto("/pricing#web");
    await page.locator("#tier-web-premium").click();
    await expect(page.locator("#tierpanel-web-premium [data-price]")).toHaveText("$5,000one-time");
  });

  test("Getting started shows at once, with still gradients", async ({ page }) => {
    await page.goto("/services");
    await expect(page.locator("#getting-started [data-reveal]")).toHaveCount(0);
    await expect(page.locator("#getting-started .bo-grad-anim").first()).toHaveCSS("animation-name", "none");
    await expect(page.locator("#getting-started").getByRole("heading", { name: "Handover and support" })).toBeVisible();
  });

  test("Watch it work shows the whole conversation as a static sequence", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#watch-it-work");
    await expect(section.locator("figure ol > li")).toHaveCount(6);
    await expect(section.locator("li[aria-current]")).toHaveCount(0);
    await expect(section.getByText("Hi, do you have a room this weekend?")).toBeVisible();
  });

  test("shows the finished hero still, with the headline and buttons in place", async ({ page }) => {
    await page.goto("/");
    await expect.poll(() => heroIsTrack(page)).toBe(false);
    const hero = page.locator('section[aria-labelledby="hero-title"]');
    await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(hero.getByRole("link", { name: "Take the free AI Growth Audit" })).toBeVisible();
  });
});
