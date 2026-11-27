import { expect, test } from "./fixtures";
import { expectNoHorizontalScroll, expectNoSeriousA11yViolations, watchErrors } from "./helpers";

const PAGES = ["/contact", "/pricing"];

for (const path of PAGES) {
  test(`${path} renders accessibly with no errors`, async ({ page }) => {
    const errors = watchErrors(page);
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectNoHorizontalScroll(page);
    await expectNoSeriousA11yViolations(page);
    expect(errors).toEqual([]);
  });
}

test("the backup email never appears on public pages", async ({ page }) => {
  for (const path of ["/", ...PAGES]) {
    await page.goto(path);
    await expect(page.locator("body")).not.toContainText("blueoasis@gmail.com");
  }
});
