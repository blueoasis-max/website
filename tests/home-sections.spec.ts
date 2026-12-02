import { CLIENTS } from "../src/content/clients";
import { expectNoHorizontalScroll } from "./helpers";
import { expect, test } from "./fixtures";

test.describe("homepage sections", () => {
  test("every statistic shows its source link", async ({ page }) => {
    await page.goto("/");
    const problem = page.locator("section", { has: page.getByRole("heading", { name: /Missed enquiries/ }) });
    await expect(problem.getByText("Source:")).toHaveCount(3);
    for (const name of ["411 Locals, via dev.to", "Callingly (Lead Response Management study)", "Neil Patel"]) {
      const link = problem.getByRole("link", { name: new RegExp(name.replace(/[()]/g, "\\$&")) });
      await expect(link).toHaveAttribute("href", /^https:\/\//);
      await expect(link).toHaveAttribute("target", "_blank");
    }
  });

  test("shows the approved sections in order", async ({ page }) => {
    await page.goto("/");
    const headings = await page.getByRole("main").getByRole("heading", { level: 2 }).allTextContents();
    expect(headings).toEqual([
      "Missed enquiries and slow replies cost customers.",
      "See an enquiry turn into a booking.",
      "Everything you need to grow, measured in leads and revenue.",
      "Growth architects for ambitious businesses.",
      "How we work with you.",
      "Owner-led businesses with 2–10 people, in Nigeria and worldwide.",
    ]);
    // The closing call to action now lives in the footer on every page (tests/shell.spec.ts).
  });

  test("what we offer shows the six services with their starting prices", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("section", { has: page.getByRole("heading", { name: /Everything you need to grow/ }) });
    const cards = section.locator("ul > li");
    await expect(cards).toHaveCount(6);
    for (const [name, from] of [
      ["AI Automation & Business Systems", "From $997 one-time"],
      ["Content Creation & Social Media", "From $350 one-time"],
      ["Video Production & Editing", "From $250 one-time"],
      ["AI YouTube Channel Creation & Management", "From $750/month"],
      ["AI Web Design & Digital Experiences", "From $997 one-time"],
      ["Custom Solutions & Strategic Projects", "Custom quote"],
    ]) {
      const card = cards.filter({ has: page.getByRole("heading", { name, exact: true }) });
      await expect(card, name).toContainText(from);
    }
    await expect(section).not.toContainText(/Care plan|Paid ads|Executive advisory|Foundation/);
    await expect(page.locator("#calculator")).toHaveCount(0);
  });

  test("the booking button under the services opens booking", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("section", { has: page.getByRole("heading", { name: /Everything you need to grow/ }) });
    await section.getByRole("link", { name: "Book a free strategy call" }).click();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toBeVisible();
  });

  test("who we help lists the industries", async ({ page }) => {
    await page.goto("/");
    for (const i of ["Healthcare", "Banking and fintech", "Professional services"]) await expect(page.getByText(i, { exact: true })).toBeVisible();
  });

  test("never shows testimonials or invented proof", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main")).not.toContainText(/testimonial|clients served|\d+\+? clients/i);
  });
  test("the client logo strip lists every client once, in colour, with no links (Work page archived)", async ({ page }) => {
    await page.goto("/");
    const strip = page.locator(".bo-loop-set:not([aria-hidden])").first();
    await expect(strip.locator("li")).toHaveCount(CLIENTS.length);
    // Logos in their own colours with a gradient bar; name tiles filled with a gradient; never Blue Crimson.
    await expect(strip.locator(".bo-grad-bottom")).toHaveCount(CLIENTS.filter((c) => c.logo).length);
    await expect(strip.locator(".bo-grad-fill")).toHaveCount(CLIENTS.filter((c) => !c.logo).length);
    for (const c of CLIENTS) await expect(strip.getByRole("img", { name: c.name, exact: true })).toBeAttached();
    await expect(page.locator("body")).not.toContainText("The Blue Crimson");
    await expect(strip.locator("a, button")).toHaveCount(0);
    // The duplicate set for the seamless loop is hidden from screen readers and the keyboard.
    await expect(page.locator(".bo-loop-set[aria-hidden=true]").first()).toHaveAttribute("inert", "");
    await expectNoHorizontalScroll(page);
  });
});
