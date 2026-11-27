import { expect, test } from "./fixtures";

test.describe("missed-enquiry calculator", () => {
  test.use({ locale: "en-NG", timezoneId: "Africa/Lagos" });

  test("estimates yearly revenue at risk, labelled as an upper-limit estimate", async ({ page }) => {
    await page.goto("/#calculator");
    const calc = page.locator("#calculator");
    await expect(calc.locator("output")).toContainText("Enter your numbers");

    await calc.getByLabel("Enquiries missed or answered too late, per week").fill("5");
    await calc.getByLabel("Average value of a customer").fill("50,000");
    await expect(calc.locator("output")).toHaveText("up to ₦13,000,000");
    await expect(calc).toContainText("an estimate, not a prediction or a result we promise");
    await expect(calc).toContainText("Calculated over 52 weeks.");
  });

  test("switching currency re-labels the result", async ({ page }) => {
    await page.goto("/#calculator");
    const calc = page.locator("#calculator");
    await calc.getByLabel("Enquiries missed or answered too late, per week").fill("2");
    await calc.getByLabel("Average value of a customer").fill("100");
    await calc.getByLabel("Currency").selectOption("USD");
    await expect(calc.locator("output")).toHaveText("up to $10,400");
  });

  test("rejects invalid input with a clear message", async ({ page }) => {
    await page.goto("/#calculator");
    const calc = page.locator("#calculator");
    const missed = calc.getByLabel("Enquiries missed or answered too late, per week");
    await missed.fill("-3");
    await expect(missed).toHaveAttribute("aria-invalid", "true");
    await expect(calc).toContainText("Enter a number of 0 or more.");
    await expect(calc.locator("output")).toContainText("Enter your numbers");
  });

  test("its call to action opens booking", async ({ page }) => {
    await page.goto("/#calculator");
    await page.locator("#calculator").getByRole("link", { name: "Book a call to stop losing enquiries" }).click();
    await expect(page.getByRole("dialog", { name: "Book your free strategy call" })).toBeVisible();
  });
});
