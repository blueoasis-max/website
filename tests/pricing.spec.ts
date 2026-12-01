import { SERVICES } from "../src/content/pricing";
import { PRICING_FAQS } from "../src/content/faqs";
import { expectNoHorizontalScroll, expectNoSeriousA11yViolations } from "./helpers";
import { expect, test } from "./fixtures";

type Page = import("@playwright/test").Page;
const tabs = (page: Page) => page.getByRole("tablist", { name: "Services" });
const panel = (page: Page, id: string) => page.locator(`#panel-${id}`);
const card = (page: Page, id: string, tier: string) => panel(page, id).getByRole("article", { name: tier, exact: true });

test.describe("prices in US dollars only", () => {
  for (const visitor of [
    { where: "Nigeria", locale: "en-NG", timezoneId: "Africa/Lagos" },
    { where: "the US", locale: "en-US", timezoneId: "America/New_York" },
  ]) {
    test.describe(`visitor in ${visitor.where}`, () => {
      test.use({ locale: visitor.locale, timezoneId: visitor.timezoneId });
      test("sees dollar prices, with no currency switch", async ({ page }) => {
        await page.goto("/pricing");
        await expect(page.getByText("All prices are in US dollars.").first()).toBeVisible();
        await expect(card(page, "automation", "Starter").locator("[data-price]")).toHaveText("$997one-time");
        await expect(page.locator("html")).not.toHaveAttribute("data-currency", /.*/);
        await expect(page.locator("main")).not.toContainText(/₦|naira/i);
      });
    });
  }
});

test.describe("service tabs", () => {
  test("six services, one shown at a time, switch by click or keys, every price in the HTML", async ({ page }) => {
    await page.goto("/pricing");
    await expect(tabs(page).getByRole("tab")).toHaveText(["AI Automation", "Content & Social", "Video", "YouTube", "Web Design", "Custom"]);
    await expect(tabs(page).getByRole("tab", { name: "AI Automation" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(panel(page, "automation").getByRole("article")).toHaveCount(3);

    await tabs(page).getByRole("tab", { name: "AI Automation" }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs(page).getByRole("tab", { name: "Content & Social" })).toBeFocused();
    await expect(panel(page, "content")).toBeVisible();
    await expect(page).toHaveURL(/#content$/);
    await page.keyboard.press("End");
    await expect(panel(page, "custom")).toBeVisible();
    await expect(panel(page, "custom")).toContainText("Custom quote");
    await expect(panel(page, "custom").getByRole("listitem").filter({ hasText: "Free initial strategy call" })).toBeVisible();

    // Hidden panels stay in the page source, so every price can be crawled.
    const html = await (await page.request.get("/pricing")).text();
    for (const price of ["$250", "$350", "$750", "$997", "$1,500", "$2,500", "$5,000"]) expect(html).toContain(price);
  });

  test("a link with a service's hash opens its tab", async ({ page }) => {
    await page.goto("/pricing#video");
    await expect(tabs(page).getByRole("tab", { name: "Video" })).toHaveAttribute("aria-selected", "true");
    await expect(card(page, "video", "Starter").locator("[data-price]")).toHaveText("$250one-time");
    await expect(card(page, "video", "Premium").locator("[data-price]")).toHaveText("$1,500/month");
  });

  test("each card shows its price, what's included, and what isn't (in a disclosure)", async ({ page }) => {
    await page.goto("/pricing#web");
    const growth = card(page, "web", "Growth");
    await expect(growth.locator("[data-price]")).toHaveText("$2,500one-time");
    await expect(growth).toContainText("Up to 5 website pages");
    const notIncluded = growth.locator("details").filter({ hasText: "Not included" });
    await expect(notIncluded.getByText("Domain registration or hosting fees")).toBeHidden();
    await notIncluded.locator("summary").click();
    await expect(notIncluded.getByText("Domain registration or hosting fees")).toBeVisible();
    await expectNoSeriousA11yViolations(page);
    await expectNoHorizontalScroll(page);
  });

  test("AI Automation Growth and Premium mention a setup fee without an amount", async ({ page }) => {
    await page.goto("/pricing#automation");
    for (const tier of ["Growth", "Premium"]) {
      await expect(card(page, "automation", tier)).toContainText("Plus a one-time setup fee, confirmed on your strategy call");
    }
    await expect(card(page, "automation", "Starter")).not.toContainText("setup fee");
    await expect(page.locator("main")).not.toContainText(/\$500|\$1,000/);
  });
});

test.describe("pricing page rules", () => {
  test("package buttons say 'Book a call to get started' and open booking with the service and package", async ({ page }) => {
    await page.goto("/pricing#content");
    await card(page, "content", "Growth").getByRole("link", { name: "Book a call to get started" }).click();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toContainText(
      "You're interested in: Content Creation & Social Media — Growth",
    );
  });

  test("no button or link offers buying, subscribing or checkout", async ({ page }) => {
    await page.goto("/pricing");
    const purchase = /\b(buy|subscribe|checkout|check out|add to cart|pay now)\b/i;
    await expect(page.getByRole("link", { name: purchase })).toHaveCount(0);
    await expect(page.getByRole("button", { name: purchase })).toHaveCount(0);
  });

  test("shows 'Prices may change', no founding offer and none of the retired packages", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByText("Prices may change.").first()).toBeVisible();
    await expect(page.locator("main")).not.toContainText(/spots? left|founding|Care plan|Scale & Authority|Foundation/i);
  });

  test("price summary lists every service and opens its tab", async ({ page }) => {
    await page.goto("/pricing");
    const table = page.getByRole("table", { name: "Every price at a glance" });
    for (const s of SERVICES) await expect(table.getByRole("rowheader", { name: s.name })).toBeVisible();
    await expect(table).toContainText("$2,500/month");
    await table.getByRole("link", { name: "AI YouTube Channel Creation & Management" }).click();
    await expect(tabs(page).getByRole("tab", { name: "YouTube" })).toHaveAttribute("aria-selected", "true");
  });

  test("how we work states no guaranteed results and who pays third-party costs", async ({ page }) => {
    await page.goto("/pricing");
    const how = page.getByRole("region", { name: "How we work" });
    await expect(how).toContainText("No package guarantees");
    await expect(how).toContainText("paid by you");
  });

  test("question prompts jump to written answers, published as FAQPage data", async ({ page }) => {
    await page.goto("/pricing#automation");
    await panel(page, "automation").getByRole("link", { name: "Is there a setup fee for AI Automation?" }).click();
    await expect(page).toHaveURL(/#faq-setup-fee$/);
    await expect(page.locator("#faq-setup-fee")).toContainText("one-time setup fee");

    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
    expect(ld["@type"]).toBe("FAQPage");
    expect(ld.mainEntity).toHaveLength(PRICING_FAQS.length);
  });
});
