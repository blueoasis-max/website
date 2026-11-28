import type { Page } from "@playwright/test";
import { anonymise } from "../src/lib/ask-oasis/question-log";
import { expectNoSeriousA11yViolations } from "./helpers";
import { expect, test } from "./fixtures";
import { ASK_PORT, MOCK_ANTHROPIC_PORT, TEST_ANTHROPIC_KEY } from "./test-env";

const ASK_URL = `http://localhost:${ASK_PORT}`;
const MOCK_URL = `http://127.0.0.1:${MOCK_ANTHROPIC_PORT}`;
// Replies stream in; headless pages render the WebGL hero in software and can be slow, so wait longer than the default.
const REPLY = { timeout: 15_000 };

type MockRequest = {
  apiKey: string | null;
  beta: string | null;
  body: {
    model: string;
    max_tokens: number;
    fallbacks: unknown;
    output_config: { effort: string };
    system: { text: string; cache_control?: unknown }[];
    tools: { name: string }[];
    messages: { role: string; content: unknown }[];
  };
};

async function lastMockRequest(request: import("@playwright/test").APIRequestContext): Promise<MockRequest> {
  return (await (await request.get(`${MOCK_URL}/__last`)).json()) as MockRequest;
}

/** Each test looks like a different visitor, so the per-visitor rate limit doesn't carry over. */
async function asNewVisitor(page: Page) {
  const n = () => Math.floor(Math.random() * 250) + 1;
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${n()}.${n()}.${n()}` });
}

test.describe("Ask Oasis without an API key", () => {
  test("the hero shows it isn't live yet, and there's no chat bubble", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("textbox", { name: "Ask Oasis" })).toBeDisabled();
    await expect(page.getByText("Coming soon")).toBeVisible();
    await expect(page.getByRole("button", { name: /^Ask Oasis/ })).toHaveCount(0);
  });

  test("pricing keeps its written answers, and the API says it isn't configured", async ({ page, request }) => {
    await page.goto("/pricing");
    await expect(page.getByText("Common questions")).toBeVisible();
    await page.getByRole("link", { name: "Who pays WhatsApp and SMS fees?" }).first().click();
    await expect(page).toHaveURL(/#faq-messaging-fees$/);

    const res = await request.post("/api/ask-oasis", {
      data: { messages: [{ role: "user", text: "Hello" }], currency: "USD", page: "/" },
    });
    expect(res.status()).toBe(503);
    expect(await res.json()).toEqual({ t: "error", v: "not_configured" });
  });
});

test.describe("Ask Oasis with an API key (mock Anthropic API)", () => {
  test.use({ baseURL: ASK_URL });
  test.beforeEach(async ({ page }) => asNewVisitor(page));

  test("answers inline under the hero bar, and the key never reaches the browser", async ({ page, request }) => {
    const browserCalls: string[] = [];
    page.on("request", (r) => browserCalls.push(r.url()));
    // The currency otherwise follows the machine's location (NGN in Lagos).
    await page.addInitScript(() => localStorage.setItem("bo:currency", "USD"));
    const response = await page.goto("/");
    expect(await response!.text()).not.toContain(TEST_ANTHROPIC_KEY);

    const input = page.getByRole("textbox", { name: /Ask Oasis/ });
    await input.fill("Who are you?");
    await page.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(page.getByText("Blue Oasis is a Lagos-based strategic digital growth firm.", { exact: true })).toBeVisible(REPLY);
    await expect(page.getByRole("button", { name: "Continue in chat" })).toBeVisible();

    // Only the site's own route was called from the browser.
    expect(browserCalls.some((u) => u.includes("/api/ask-oasis"))).toBe(true);
    expect(browserCalls.some((u) => u.includes(String(MOCK_ANTHROPIC_PORT)) || u.includes("anthropic.com"))).toBe(false);

    // What the server sent to the Messages API.
    const sent = await lastMockRequest(request);
    expect(sent.apiKey).toBe(TEST_ANTHROPIC_KEY);
    expect(sent.beta).toContain("server-side-fallback-2026-07-01");
    expect(sent.body.model).toBe("claude-opus-5-5");
    expect(sent.body.fallbacks).toBe("default");
    expect(sent.body.output_config.effort).toBe("low");
    expect(sent.body.tools.map((t) => t.name)).toEqual(["show_package", "open_booking", "handoff"]);
    expect(sent.body.system[0].cache_control).toEqual({ type: "ephemeral" });
    // The knowledge comes from the content files, prices included.
    expect(sent.body.system[0].text).toContain("# Approved content");
    expect(sent.body.system[0].text).toContain("$397/month");
    expect(sent.body.system[0].text).toContain("₦100,000/month");
    expect(sent.body.system[0].text).not.toContain("gmail");
    const lastMsg = sent.body.messages.at(-1)!;
    expect(lastMsg.role).toBe("system");
    expect(String(lastMsg.content)).toContain("USD (US dollars)");
  });

  test("a package answer shows the price in the visitor's currency, with a booking button", async ({ page, request }) => {
    await page.addInitScript(() => localStorage.setItem("bo:currency", "NGN"));
    await page.goto("/");
    await page.getByRole("button", { name: "What does the Care plan include?" }).click();
    const card = page.getByRole("region", { name: "Care plan" });
    await expect(card).toBeVisible(REPLY);
    await expect(card).toContainText("₦100,000/month");
    await expect(card.getByText("$397/month")).toBeHidden();
    await expect(card).toContainText("Prices may change.");

    const sent = await lastMockRequest(request);
    expect(String(sent.body.messages.at(-1)!.content)).toContain("NGN (Nigerian naira)");

    await card.getByRole("link", { name: "Book a call to get started" }).click();
    await expect(page.getByRole("dialog", { name: /strategy call/i })).toBeVisible();
  });

  test("the chat bubble continues the same conversation, and can open booking", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Do you work with US businesses?" }).click();
    await expect(page.getByText("Blue Oasis is a Lagos-based strategic digital growth firm.", { exact: true })).toBeVisible(REPLY);

    // One memory per visit: the conversation follows the visitor to another page.
    await page.goto("/about");
    await page.getByRole("button", { name: /^Ask Oasis/ }).click();
    const panel = page.getByRole("dialog", { name: "Ask Oasis" });
    await expect(panel).toBeVisible();
    await expect(panel.getByText("Do you work with US businesses?")).toBeVisible();
    await expect(panel.getByRole("textbox")).toBeFocused();

    await panel.getByRole("textbox").fill("Can we book a call?");
    await panel.getByRole("textbox").press("Enter");
    await expect(panel.getByText("Happy to set that up.")).toBeVisible(REPLY);
    // Cal.com isn't configured on the test server, so the button opens the booking dialog's fallback.
    await expect(panel.getByRole("link", { name: "Book a free strategy call" }).last()).toBeVisible();
    await expectNoSeriousA11yViolations(page);

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(page.getByRole("button", { name: /^Ask Oasis/ })).toBeFocused();
  });

  test("a WhatsApp handoff offers email until a number is set, with the summary filled in", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: /^Ask Oasis/ }).click();
    const panel = page.getByRole("dialog", { name: "Ask Oasis" });
    await panel.getByRole("textbox").fill("I'm Ada, ada@example.com — can we talk on WhatsApp?");
    await panel.getByRole("button", { name: "Ask", exact: true }).click();
    await expect(panel.getByText("WhatsApp isn't connected yet")).toBeVisible(REPLY);
    const mail = panel.getByRole("link", { name: "Send your request by email" });
    const href = decodeURIComponent((await mail.getAttribute("href"))!);
    expect(href).toMatch(/^mailto:blueoasis@blueoasis\.me\?subject=Request from Ada/);
    expect(href).toContain("Wants AI follow-up for a salon in Lagos.");
    expect(href).toContain("Contact: ada@example.com");
  });

  test("refusals and errors are explained, and the next question still works", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /^Ask Oasis/ }).click();
    const panel = page.getByRole("dialog", { name: "Ask Oasis" });
    const box = panel.getByRole("textbox");

    await box.fill("refuse-test");
    await box.press("Enter");
    await expect(panel.getByText("I can't help with that one.")).toBeVisible(REPLY);

    await box.fill("error-test");
    await box.press("Enter");
    await expect(panel.getByText("Sorry, I couldn't reply just now.")).toBeVisible(REPLY);
    await expect(panel.getByRole("link", { name: "blueoasis@blueoasis.me" }).last()).toBeVisible();

    await box.fill("fallback-test");
    await box.press("Enter");
    await expect(panel.getByText("Clean answer.")).toBeVisible(REPLY);
    await expect(panel.getByText("Partial words")).toHaveCount(0);

    // An invalid button request from the model is dropped; the text still shows.
    await box.fill("bad-tool");
    await box.press("Enter");
    await expect(panel.getByText("Here you go.")).toBeVisible(REPLY);
    await expect(panel.getByRole("region", { name: /package/i })).toHaveCount(0);
  });

  test("the pricing ask bar and the \"?\" prompts open answers in Ask Oasis", async ({ page }) => {
    await page.goto("/pricing");
    await expect(page.getByText("Common questions")).toHaveCount(0);
    // The fees prompt sits beside the Care plan, one of the package tabs.
    await page.getByRole("tab", { name: /Care plan/ }).click();
    await page.getByRole("link", { name: "Who pays WhatsApp and SMS fees?" }).first().click();
    const panel = page.getByRole("dialog", { name: "Ask Oasis" });
    await expect(panel).toBeVisible();
    await expect(panel.getByText("Who pays WhatsApp and SMS fees?")).toBeVisible(REPLY);
    await expect(page).not.toHaveURL(/#faq-/);
  });

  test("the Services page starts the 60-second Growth check", async ({ page }) => {
    await page.goto("/services");
    await page.getByRole("button", { name: "Take the 60-second Growth check" }).click();
    const panel = page.getByRole("dialog", { name: "Ask Oasis" });
    await expect(panel.getByText("What type of business do you run?")).toBeVisible(REPLY);
  });

  test("the API validates requests, accepts only this site, and limits each visitor", async ({ request }) => {
    const ok = { messages: [{ role: "user", text: "Hello" }], currency: "USD", page: "/" };
    const ip = { "x-forwarded-for": "192.0.2.77" };
    expect((await request.post("/api/ask-oasis", { data: { ...ok, currency: "EUR" }, headers: ip })).status()).toBe(400);
    expect(
      (await request.post("/api/ask-oasis", { data: { ...ok, messages: [{ role: "assistant", text: "Hi", actions: [] }] }, headers: ip })).status(),
    ).toBe(400);
    expect(
      (await request.post("/api/ask-oasis", { data: { ...ok, messages: [{ role: "user", text: "x".repeat(601) }] }, headers: ip })).status(),
    ).toBe(400);
    expect(
      (await request.post("/api/ask-oasis", { data: ok, headers: { ...ip, origin: "https://example.com" } })).status(),
    ).toBe(403);

    const limitIp = { "x-forwarded-for": "192.0.2.78" };
    let last = 0;
    for (let i = 0; i < 31; i++) last = (await request.post("/api/ask-oasis", { data: ok, headers: limitIp })).status();
    expect(last).toBe(429);
  });
});

test.describe("Ask Oasis question log", () => {
  test("removes email addresses and phone numbers before logging", () => {
    expect(anonymise("I'm at ada@example.com or +234 801 234 5678, call me")).toBe("I'm at [email] or [number], call me");
    expect(anonymise("We have 2-10 staff and $500 a month")).toBe("We have 2-10 staff and $500 a month");
  });
});
