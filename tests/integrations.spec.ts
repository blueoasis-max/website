import { createHmac } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { CAL_BOOKING_QUESTIONS } from "../src/lib/cal-questions";
import { bookingRow } from "../src/lib/integrations/cal-booking";
import { expectNoSeriousA11yViolations } from "./helpers";
import { expect, test } from "./fixtures";
import { TEST_CAL_SECRET, TEST_GA_ID } from "./test-env";

/** A moment in Lagos time (UTC+1, no daylight saving) as a Date. */
const lagos = (isoLocal: string) => new Date(`${isoLocal}+01:00`);

test.describe("Lagos status line (Mon–Fri 9:00–17:00)", () => {
  const cases: [string, string, RegExp][] = [
    ["a Wednesday at 10:00", "2026-12-02T10:00:00", /We're in the studio in Lagos right now\./],
    ["a Wednesday at 08:59", "2026-12-02T08:59:00", /It's 08:59 in Lagos, Nigeria/],
    ["a Wednesday at 17:00", "2026-12-02T17:00:00", /It's 17:00 in Lagos, Nigeria/],
    ["a Saturday at 11:00", "2026-12-05T11:00:00", /It's 11:00 in Lagos, Nigeria/],
  ];
  for (const [name, when, expected] of cases) {
    test(`shows the right line on ${name}`, async ({ page }) => {
      await page.clock.setFixedTime(lagos(when));
      await page.goto("/about");
      await expect(page.getByRole("contentinfo")).toContainText(expected);
    });
  }
});

test.describe("light/dark crossover at 06:30 and 18:30 Lagos", () => {
  const cases: [string, "light" | "dark"][] = [
    ["2026-12-02T06:29:00", "dark"],
    ["2026-12-02T06:30:00", "light"],
    ["2026-12-02T18:29:00", "light"],
    ["2026-12-02T18:30:00", "dark"],
  ];
  for (const [when, family] of cases) {
    test(`${when.slice(11, 16)} is ${family}`, async ({ page }) => {
      await page.clock.setFixedTime(lagos(when));
      await page.goto("/about");
      await expect(page.locator("html")).toHaveAttribute("data-family", family);
      await expect(page.locator("html")).toHaveAttribute("data-hero-set", family === "light" ? "day" : "night");
    });
  }
});

test.describe("legal pages from the drafts", () => {
  const docs = [
    { route: "/privacy", file: "privacy-policy.md", title: "Privacy policy" },
    { route: "/terms", file: "terms.md", title: "Terms of use" },
  ];
  for (const { route, file, title } of docs) {
    test(`${route} shows the draft with every [[TBD]] visible, and stays out of search`, async ({ page }) => {
      const source = readFileSync(join(process.cwd(), "legal", file), "utf8");
      // TBDs outside inline code (the drafts mention `[[TBD]]` itself in code).
      const tbds = [...source.replace(/`[^`]*`/g, "").matchAll(/\[\[TBD[^\]]*\]\]/g)].map((m) => m[0]);
      expect(tbds.length).toBeGreaterThan(0);

      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
      const main = page.getByRole("main");
      for (const tbd of new Set(tbds)) await expect(main).toContainText(tbd);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(main).not.toContainText("gmail");
      await expect(main.getByRole("link", { name: "blueoasis@blueoasis.me" }).first()).toHaveAttribute(
        "href",
        "mailto:blueoasis@blueoasis.me",
      );
      await expectNoSeriousA11yViolations(page);
    });
  }

  test("the privacy policy's tables and the terms' link to it work", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page.getByRole("columnheader", { name: "Provider" })).toBeVisible();
    await expect(page.getByRole("cell", { name: "Resend", exact: true })).toBeVisible();
    await page.goto("/terms");
    await page.getByRole("main").getByRole("link", { name: "Privacy policy" }).click();
    await expect(page).toHaveURL(/\/privacy$/);
  });
});

test.describe("cookie consent and Google Analytics", () => {
  test.use({ consent: "unset" });

  const gaRequests = (page: import("@playwright/test").Page) => {
    const urls: string[] = [];
    page.on("request", (r) => {
      if (r.url().includes("googletagmanager.com")) urls.push(r.url());
    });
    return urls;
  };

  test("nothing loads before a choice, and declining keeps it that way", async ({ page }) => {
    const ga = gaRequests(page);
    await page.goto("/");
    const banner = page.getByRole("region", { name: "Cookies" });
    await expect(banner).toBeVisible();
    await expect(banner.getByRole("button", { name: "Accept analytics" })).toBeVisible();
    await expectNoSeriousA11yViolations(page);

    await banner.getByRole("button", { name: "Decline" }).click();
    await expect(banner).toHaveCount(0);
    expect(await page.evaluate(() => localStorage.getItem("bo:consent"))).toBe("denied");

    await page.reload();
    await expect(page.getByRole("region", { name: "Cookies" })).toHaveCount(0);
    await page.waitForTimeout(500);
    expect(ga).toEqual([]);
  });

  test("accepting loads GA4 with Consent Mode; Cookie settings can withdraw it", async ({ page }) => {
    const ga = gaRequests(page);
    await page.goto("/");
    await page.getByRole("region", { name: "Cookies" }).getByRole("button", { name: "Accept analytics" }).click();
    await expect.poll(() => ga.length).toBeGreaterThan(0);
    expect(ga[0]).toContain(`id=${TEST_GA_ID}`);
    const consentCalls = await page.evaluate(() =>
      (window.dataLayer ?? []).map((a) => Array.from(a as ArrayLike<unknown>)).filter((a) => a[0] === "consent"),
    );
    expect(consentCalls[0]).toEqual(["consent", "default", expect.objectContaining({ analytics_storage: "denied" })]);
    expect(consentCalls[1]).toEqual(["consent", "update", { analytics_storage: "granted" }]);

    await page.getByRole("contentinfo").getByRole("button", { name: "Cookie settings" }).click();
    const banner = page.getByRole("region", { name: "Cookies" });
    await expect(banner).toContainText("Analytics cookies are currently on.");
    await banner.getByRole("button", { name: "Decline" }).click();
    await expect(banner).toHaveCount(0);
    expect(await page.evaluate((id) => (window as unknown as Record<string, unknown>)[`ga-disable-${id}`], TEST_GA_ID)).toBe(
      true,
    );
    expect(await page.evaluate(() => localStorage.getItem("bo:consent"))).toBe("denied");
  });
});

test.describe("Cal.com booking row for the lead log", () => {
  test("puts each booking question under its Cal.com identifier, in a fixed column order", () => {
    const row = bookingRow("BOOKING_CREATED", "2026-12-02T09:00:00.000Z", {
      uid: "abc",
      startTime: "2026-12-03T10:00:00.000Z",
      attendees: [{ name: "Ada", email: "ada@example.com", timeZone: "Africa/Lagos" }],
      responses: {
        name: { label: "Your name", value: "Ada" },
        email: { label: "Email", value: "ada@example.com" },
        business_name: { label: "Business name", value: "Ada's Salon" },
        industry: { label: "Industry", value: "Beauty" },
        team_size: { label: "Team size", value: "2–10" },
        country: { label: "Country", value: "Nigeria" },
        main_goal: { label: "Main goal", value: "Reply faster" },
        budget: { label: "Budget", value: "Under $500" },
        package: { label: "Package", value: "AI Automation & Business Systems — Starter" },
        whatsapp: { label: "WhatsApp", value: "+2348000000000" },
        notes: { label: "Additional notes", value: "Mornings are best" },
        how_heard: { label: "How did you hear about us?", value: "A friend" },
      },
      metadata: { source: "pricing-card", package: "AI Automation & Business Systems — Starter" },
    });
    expect(Object.keys(row)).toEqual([
      "Received (Lagos time)",
      "Event",
      "Call time (Lagos time)",
      "Name",
      "Email",
      "Visitor time zone",
      ...CAL_BOOKING_QUESTIONS,
      "Booked from (website)",
      "Package (website)",
      "Cancellation reason",
      "Booking ID",
      "how_heard",
    ]);
    expect(row).toMatchObject({
      Event: "Booked",
      "Call time (Lagos time)": "3 Dec 2026, 11:00",
      business_name: "Ada's Salon",
      team_size: "2–10",
      whatsapp: "+2348000000000",
      package: "AI Automation & Business Systems — Starter",
      notes: "Mornings are best",
      "Booked from (website)": "pricing-card",
      how_heard: "A friend",
    });
  });

  test("keeps every column, empty, when questions weren't answered", () => {
    const row = bookingRow("BOOKING_CANCELLED", undefined, { uid: "x", cancellationReason: "Clash" });
    for (const id of CAL_BOOKING_QUESTIONS) expect(row[id]).toBe("");
    expect(row.Event).toBe("Cancelled");
    expect(row["Cancellation reason"]).toBe("Clash");
  });
});

test.describe("Cal.com booking webhook", () => {
  const sign = (body: string, secret = TEST_CAL_SECRET) => createHmac("sha256", secret).update(body).digest("hex");
  const booking = JSON.stringify({
    triggerEvent: "BOOKING_CREATED",
    createdAt: "2026-12-02T09:00:00.000Z",
    payload: {
      uid: "test-uid",
      startTime: "2026-12-03T10:00:00.000Z",
      attendees: [{ name: "Test Visitor", email: "visitor@example.com", timeZone: "America/New_York" }],
      responses: {
        name: { label: "Your name", value: "Test Visitor" },
        business_name: { label: "Business name", value: "Test Clinic" },
        main_goal: { label: "Main goal", value: "More leads" },
        package: { label: "Package", value: "Content Creation & Social Media — Growth" },
      },
      metadata: { source: "hero", package: "Content Creation & Social Media" },
    },
  });

  test("rejects unsigned or wrongly signed requests", async ({ request }) => {
    expect((await request.post("/api/cal-webhook", { data: booking })).status()).toBe(401);
    const res = await request.post("/api/cal-webhook", {
      data: booking,
      headers: { "content-type": "application/json", "x-cal-signature-256": sign(booking, "wrong-secret") },
    });
    expect(res.status()).toBe(401);
  });

  test("accepts signed bookings and says plainly when the sheet isn't configured", async ({ request }) => {
    const res = await request.post("/api/cal-webhook", {
      data: booking,
      headers: { "content-type": "application/json", "x-cal-signature-256": sign(booking) },
    });
    expect(res.status()).toBe(202);
    expect(await res.json()).toEqual({ ok: true, logged: false });

    const ping = JSON.stringify({ triggerEvent: "PING", payload: {} });
    const pong = await request.post("/api/cal-webhook", {
      data: ping,
      headers: { "content-type": "application/json", "x-cal-signature-256": sign(ping) },
    });
    expect(pong.status()).toBe(200);
  });
});
