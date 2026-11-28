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

  test("what we offer shows every service and the one-off projects", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("section", { has: page.getByRole("heading", { name: /Everything you need to grow/ }) });
    await expect(section.getByRole("heading", { name: "Never lose an enquiry again." })).toBeVisible();
    for (const area of ["Strategy", "Content & video", "Paid ads", "Funnels & lead gen", "Executive advisory"]) {
      await expect(section.getByRole("heading", { name: area, exact: true })).toBeVisible();
    }
    for (const addOn of ["Website build", "Brand identity package"]) await expect(section.getByText(addOn)).toBeVisible();
    await expect(page.locator("#calculator")).toHaveCount(0);
  });

  test("offer buttons open booking with the offer pre-selected", async ({ page }) => {
    await page.goto("/");
    const card = page.getByRole("article", { name: "Never lose an enquiry again." });
    await card.getByRole("link", { name: "Book a call to get started" }).click();
    const dialog = page.getByRole("dialog", { name: "Book your free strategy call" });
    await expect(dialog).toContainText("You're interested in: AI follow-up");
  });

  test("never shows testimonials or invented proof", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main")).not.toContainText(/testimonial|clients served|\d+\+? clients/i);
  });
});
