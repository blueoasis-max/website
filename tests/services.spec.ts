import { expect, test } from "./fixtures";

test.describe("services page", () => {
  test("has the message, the industries, and all four sections", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Automation, content, video, YouTube and web — working as one.");
    await expect(page.locator("main")).toContainText("healthcare, retail, real estate");
    for (const id of ["services", "lead-follow-up", "custom-projects", "getting-started"]) {
      await expect(page.locator(`#${id}`)).toBeVisible();
    }
    await expect(page.locator("#getting-started ol > li")).toHaveCount(6);
    // The custom six steps were removed (founders, 1 Dec 2026): "Getting started" covers the same process.
    await expect(page.locator("#custom-projects ol")).toHaveCount(0);
    // Plain chips, no gradients (founders, 2 Dec 2026).
    await expect(page.locator("#custom-projects li")).toHaveCount(16);
    await expect(page.locator("#custom-projects .bo-grad-fill")).toHaveCount(0);
    // Removed on 28 Nov 2026 (founders' decision): the calculator and the second "Watch it work".
    await expect(page.locator("#calculator")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "See an enquiry turn into a booking." })).toHaveCount(0);
    // AI lead follow-up: the founders' copy, the four steps, the example and channels.
    const followUp = page.locator("#lead-follow-up");
    await expect(followUp.getByRole("heading", { level: 2 })).toHaveText("How many potential customers will your business forget to follow up with?");
    for (const step of ["Capture", "Understand", "Follow up", "Re-engage"]) {
      await expect(followUp.getByRole("heading", { name: step, exact: true })).toBeVisible();
    }
    await expect(followUp).toContainText("The goal is simple: Stop losing potential customers because nobody remembered to follow up.");
    await expect(followUp).toContainText("Illustrative example with a fictional business.");
    await expect(followUp.getByRole("heading", { name: "Channels" })).toBeVisible();
    await expect(followUp).not.toContainText(/DECEMBER|2027|#BlueOasis|Happy New Month/);
    await expect(page.locator("main")).not.toContainText("Human handoff");
    // Retired on 1 Dec 2026.
    await expect(page.locator("main")).not.toContainText(/Care plan|Scale & Authority|Growth retainer|founding/i);
  });

  test("switcher tabs work by click and keyboard, and the illustration follows", async ({ page }) => {
    await page.goto("/services");
    const tablist = page.getByRole("tablist", { name: "Services" });
    const panel = page.locator("#service-panel");
    await expect(tablist.getByRole("tab")).toHaveCount(6);
    await expect(tablist.getByRole("tab", { name: "AI Automation" })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator('.bo-ill[data-area="automation"]')).toHaveAttribute("data-active", "true");

    await tablist.getByRole("tab", { name: "Video" }).click();
    await expect(panel).toContainText("Video Production & Editing");
    await expect(panel).toContainText("$250 one-time");
    await expect(page.locator('.bo-ill[data-area="video"]')).toHaveAttribute("data-active", "true");
    await expect(page.locator('.bo-ill[data-area="automation"]')).not.toHaveAttribute("data-active", "true");

    await page.keyboard.press("ArrowRight");
    await expect(tablist.getByRole("tab", { name: "YouTube" })).toHaveAttribute("aria-selected", "true");
    await expect(tablist.getByRole("tab", { name: "YouTube" })).toBeFocused();
    await expect(panel).toContainText("$2,500/month");
    await page.keyboard.press("End");
    await expect(tablist.getByRole("tab", { name: "Custom" })).toHaveAttribute("aria-selected", "true");
    await expect(panel).toContainText("Custom quote");
    await expect(page.locator('.bo-ill[data-area="custom"]')).toHaveAttribute("data-active", "true");
  });

  test("'See packages' opens that service's tab on Pricing", async ({ page }) => {
    await page.goto("/services#web");
    await expect(page.getByRole("tablist", { name: "Services" }).getByRole("tab", { name: "Web Design" })).toHaveAttribute("aria-selected", "true");
    await page.locator("#service-panel").getByRole("link", { name: "See packages and what's included" }).click();
    await expect(page).toHaveURL(/\/pricing#web$/);
    await expect(page.getByRole("tablist", { name: "Services" }).getByRole("tab", { name: "Web Design" })).toHaveAttribute("aria-selected", "true");
  });

  test("book buttons open booking with the service pre-selected", async ({ page }) => {
    await page.goto("/services#youtube");
    // The hash opens the tab once the page is interactive; wait for that before clicking.
    await expect(page.getByRole("tablist", { name: "Services" }).getByRole("tab", { name: "YouTube" })).toHaveAttribute("aria-selected", "true");
    await page.locator("#service-panel").getByRole("link", { name: "Book a call to get started" }).click();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toContainText(
      "You're interested in: AI YouTube Channel Creation & Management",
    );
  });

  test("an unsure visitor is pointed to a free strategy call", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByText("Not sure which service fits? Book a free strategy call and we'll recommend one.")).toBeVisible();
    await expect(page.getByText(/Growth check|Ask Oasis/)).toHaveCount(0);
  });

  test("home service cards land on the matching service", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Content Creation & Social Media", exact: true }).click();
    await expect(page).toHaveURL(/\/services#content$/);
    await expect(page.getByRole("tablist", { name: "Services" }).getByRole("tab", { name: "Content & Social" })).toHaveAttribute("aria-selected", "true");
  });
});
