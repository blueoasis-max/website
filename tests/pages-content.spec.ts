import { expect, test } from "./fixtures";

test.describe("contact form", () => {
  test("shows field errors and an error summary, keeping what was typed", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Your name").fill("A");
    await page.getByLabel("Email").fill("not-an-email");
    await page.waitForTimeout(2600);
    await page.getByRole("button", { name: "Send my request" }).click();

    await expect(page.getByText("Please check the highlighted fields.")).toBeVisible();
    await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#email-error")).toHaveText(/valid email address/);
    await expect(page.locator("#message-error")).toBeVisible();
    await expect(page.getByLabel("Email")).toHaveValue("not-an-email");
  });

  test("a valid request says honestly that nothing was sent, and offers a pre-filled email", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Your name").fill("Ada Example");
    await page.getByLabel("Email").fill("ada@example.com");
    await page.getByLabel("Business name").fill("Example Studio");
    await page.getByLabel("Team size").selectOption("2–10");
    await page.getByLabel("Message").fill("We miss a lot of WhatsApp enquiries in the evenings.");
    await page.waitForTimeout(2600);
    await page.getByRole("button", { name: "Send my request" }).click();

    await expect(page.getByText(/online sending isn't switched on yet, so nothing has been sent/)).toBeVisible();
    const mail = page.getByRole("link", { name: "Email my request to Blue Oasis" });
    const href = decodeURIComponent((await mail.getAttribute("href"))!);
    expect(href).toMatch(/^mailto:blueoasis@blueoasis\.me\?subject=Free strategy call request — Example Studio/);
    expect(href).toContain("Name: Ada Example");
    expect(href).toContain("Team size: 2–10");
    expect(href).toContain("We miss a lot of WhatsApp enquiries");
    await expect(page.getByText(/received your request/)).toHaveCount(0);
  });

  test("has every booking field from the build document", async ({ page }) => {
    await page.goto("/contact");
    for (const label of [
      "Your name",
      "Email",
      "Phone or WhatsApp",
      "Business name",
      "Industry",
      "Country",
      "Team size",
      "Main goal",
      "Monthly budget range",
      "Message",
      "Preferred call time",
    ]) {
      // Required fields' names end with "(required)", so match on how the label starts.
      await expect(page.getByLabel(new RegExp(`^${label}( \\(required\\))?$`))).toBeVisible();
    }
    await expect(page.getByLabel("Team size").locator("option")).toHaveText(["Choose…", "Just me", "2–10 people", "11–50 people", "50+ people"]);
  });

  test("the spam trap is hidden from people and screen readers", async ({ page }) => {
    await page.goto("/contact");
    const trap = page.locator("#website");
    await expect(trap).toHaveAttribute("tabindex", "-1");
    await expect(trap.locator("xpath=..")).toHaveAttribute("aria-hidden", "true");
    const box = await trap.boundingBox();
    expect(box && box.x + box.width).toBeLessThan(0);
    await expect(page.getByRole("textbox", { name: "Leave this field empty" })).toHaveCount(0);
  });
});

test.describe("about, insights and case studies", () => {
  test("about shows founders' names and titles only", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Growth architects, not content managers.");
    const founders = page.locator("section", { has: page.getByRole("heading", { name: "Founders" }) });
    await expect(founders.locator("li")).toHaveCount(2);
    await expect(founders).toContainText("Wisdom Olotu");
    await expect(founders).toContainText("Founder");
    await expect(founders).toContainText("Faith Sinachi");
    await expect(founders).toContainText("Creative Director");
    await expect(founders.locator("img")).toHaveCount(0);
  });

  test("insights launches with zero posts and an honest empty state", async ({ page }) => {
    await page.goto("/insights");
    await expect(page.getByText("Our first articles are on the way.")).toBeVisible();
    await expect(page.locator('a[href^="/insights/"]')).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("case studies are hidden from navigation and search", async ({ page }) => {
    const res = await page.goto("/case-studies");
    expect(res?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.getByText("once our founding clients have approved them")).toBeVisible();
    await expect(page.locator('a[href="/case-studies"]')).toHaveCount(0);
  });
});
