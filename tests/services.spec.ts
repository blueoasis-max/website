import { expect, test } from "./fixtures";

test.describe("services page", () => {
  test("has the approved message and all four sections", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Strategy, content, ads and systems — working as one.",
    );
    for (const id of ["ai-follow-up", "growth-retainers", "add-ons", "onboarding"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.locator("#onboarding li")).toHaveCount(5);
    await expect(page.locator("#services-watch-it-work")).toBeVisible();
    await expect(page.locator("#calculator")).toBeVisible();
  });

  test("switcher tabs work by click and keyboard, and the illustration follows", async ({ page }) => {
    await page.goto("/services");
    const tablist = page.getByRole("tablist", { name: "Growth retainer areas" });
    // The page also has the AI follow-up package tabs, so find this switcher's own panel.
    const panelId = await tablist.getByRole("tab").first().getAttribute("aria-controls");
    const panel = page.locator(`[id="${panelId}"]`);

    await expect(tablist.getByRole("tab", { name: "Strategy" })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator('.bo-ill[data-area="strategy"]')).toHaveAttribute("data-active", "true");

    await tablist.getByRole("tab", { name: "Paid ads" }).click();
    await expect(panel).toContainText("Growth");
    await expect(panel).toContainText("Paid advertising: Setup and testing");
    await expect(panel).toContainText("Paid advertising: Full management and scaling");
    await expect(page.locator('.bo-ill[data-area="ads"]')).toHaveAttribute("data-active", "true");
    await expect(page.locator('.bo-ill[data-area="strategy"]')).not.toHaveAttribute("data-active", "true");

    await page.keyboard.press("ArrowRight");
    await expect(tablist.getByRole("tab", { name: "Funnels & lead gen" })).toHaveAttribute("aria-selected", "true");
    await expect(tablist.getByRole("tab", { name: "Funnels & lead gen" })).toBeFocused();
    await page.keyboard.press("End");
    await expect(tablist.getByRole("tab", { name: "Executive advisory" })).toHaveAttribute("aria-selected", "true");
    await expect(panel).toContainText("Executive advisory: Included");
  });

  test("package buttons open booking with the package pre-selected", async ({ page }) => {
    await page.goto("/services");
    await page
      .locator("li", { has: page.getByRole("heading", { name: "Scale & Authority" }) })
      .getByRole("link", { name: "Book a call to get started" })
      .click();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toContainText(
      "You're interested in: Growth retainer — Scale & Authority",
    );
  });

  test("the Growth check is described honestly as coming soon", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByText(/60-second Growth check is coming soon/)).toBeVisible();
    await expect(page.getByRole("link", { name: /Growth check/ })).toHaveCount(0);
  });

  test("home offer links land on the matching services section", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("article", { name: "Strategy, content, ads and systems — working as one." })
      .getByRole("link", { name: "See how it works" })
      .click();
    await expect(page).toHaveURL(/\/services#growth-retainers$/);
  });
});
