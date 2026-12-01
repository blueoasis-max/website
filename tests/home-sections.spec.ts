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
});
