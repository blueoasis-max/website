import { expect, test } from "./fixtures";

const visiblePrice = (page: import("@playwright/test").Page, pkgName: string) =>
  page.getByRole("article", { name: pkgName }).locator("p.font-bold").first();

test.describe("currency detection", () => {
  test.describe("visitor in Nigeria (locale)", () => {
    test.use({ locale: "en-NG", timezoneId: "Africa/Lagos" });
    test("defaults to naira, and retainers ask to contact for naira pricing", async ({ page }) => {
      await page.goto("/pricing");
      await expect(page.locator("html")).toHaveAttribute("data-currency", "NGN");
      await expect(visiblePrice(page, "Starter setup")).toHaveText("₦200,000", { useInnerText: true });
      await expect(visiblePrice(page, "Foundation")).toHaveText("Contact us for naira pricing", { useInnerText: true });
    });
  });

  test.describe("visitor in the US", () => {
    test.use({ locale: "en-US", timezoneId: "America/New_York" });
    test("defaults to dollars", async ({ page }) => {
      await page.goto("/pricing");
      await expect(page.locator("html")).toHaveAttribute("data-currency", "USD");
      await expect(visiblePrice(page, "Starter setup")).toHaveText("$997", { useInnerText: true });
      await expect(visiblePrice(page, "Foundation")).toHaveText("$750/month", { useInnerText: true });
    });

    test("a country cookie from the host's geo header wins over the browser locale", async ({ page, context }) => {
      await context.addCookies([{ name: "bo-country", value: "NG", url: "http://localhost:3200" }]);
      await page.goto("/pricing");
      await expect(page.locator("html")).toHaveAttribute("data-currency", "NGN");
    });

    test("the visible toggle switches currency and the choice persists", async ({ page, context }) => {
      await context.addCookies([{ name: "bo-country", value: "US", url: "http://localhost:3200" }]);
      await page.goto("/pricing");
      await page.getByText("₦ NGN").click();
      await expect(page.locator("html")).toHaveAttribute("data-currency", "NGN");
      await page.getByRole("tab", { name: /Care plan/ }).click();
      await expect(visiblePrice(page, "Care plan")).toHaveText("₦100,000/month", { useInnerText: true });
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-currency", "NGN");
      await expect(page.getByRole("radio", { name: "Nigerian naira" })).toBeChecked();
    });
  });
});

test.describe("AI follow-up package tabs", () => {
  test("show one package at a time, switch by click or arrow keys, and keep every price in the HTML", async ({ page }) => {
    await page.goto("/pricing");
    const tabs = page.getByRole("tablist", { name: "AI follow-up packages" });
    await expect(tabs.getByRole("tab")).toHaveText([/Starter setup/, /Care plan/, /Premium/]);
    await expect(tabs.getByRole("tab", { name: /Starter setup/ })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toHaveCount(1);
    await expect(page.getByRole("tabpanel").getByRole("heading", { name: "Starter setup" })).toBeVisible();

    await tabs.getByRole("tab", { name: /Starter setup/ }).focus();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.getByRole("tab", { name: /Care plan/ })).toBeFocused();
    await expect(tabs.getByRole("tab", { name: /Care plan/ })).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("End");
    await expect(page.getByRole("tabpanel").getByRole("heading", { name: "Premium" })).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(tabs.getByRole("tab", { name: /Starter setup/ })).toHaveAttribute("aria-selected", "true");

    // Hidden panels stay in the page source, so every price can be crawled.
    const html = await (await page.request.get("/pricing")).text();
    for (const price of ["$997", "$397/month", "$1,500/month", "₦200,000", "₦100,000/month"]) expect(html).toContain(price);
  });
});

test.describe("pricing page rules", () => {
  test("package buttons say 'Book a call to get started' and open booking with the package", async ({ page }) => {
    await page.goto("/pricing");
    // One AI follow-up package shows at a time (tabs), plus the three retainer tiers.
    await expect(page.getByRole("link", { name: "Book a call to get started" })).toHaveCount(4);
    await page.getByRole("tab", { name: /Care plan/ }).click();
    await page.getByRole("article", { name: "Care plan" }).getByRole("link", { name: "Book a call to get started" }).click();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toContainText(
      "You're interested in: AI follow-up — Care plan",
    );
  });

  test("no button or link offers buying, subscribing or checkout", async ({ page }) => {
    await page.goto("/pricing");
    const purchase = /\b(buy|subscribe|checkout|check out|add to cart|pay now)\b/i;
    await expect(page.getByRole("link", { name: purchase })).toHaveCount(0);
    await expect(page.getByRole("button", { name: purchase })).toHaveCount(0);
  });

  test("shows 'Prices may change' and no founding-spots counter", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByText("Prices may change.").first()).toBeVisible();
    await expect(page.locator("main")).not.toContainText(/spots? left/i);
  });

  test("question prompts jump to written answers, published as FAQPage data", async ({ page }) => {
    await page.goto("/pricing");
    await page.getByRole("tab", { name: /Care plan/ }).click();
    await page
      .getByRole("article", { name: "Care plan" })
      .getByRole("link", { name: "Who pays WhatsApp and SMS fees?" })
      .click();
    await expect(page).toHaveURL(/#faq-messaging-fees$/);
    await expect(page.locator("#faq-messaging-fees")).toContainText("at cost");

    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent())!);
    expect(ld["@type"]).toBe("FAQPage");
    expect(ld.mainEntity).toHaveLength(6);
  });
});
