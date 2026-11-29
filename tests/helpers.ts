import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

/** Collects console errors and uncaught exceptions for the life of the page. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

// Playwright's Firefox build crashes the page when these axe rules run after a getByRole lookup by name.
// It reproduces on a bare page with two labelled <section>s, so it's a tool bug, not the site. The Chrome
// and phone projects still run every rule on every page.
const FIREFOX_CRASHING_RULES = [
  "aria-allowed-attr",
  "aria-conditional-attr",
  "aria-prohibited-attr",
  "label-content-name-mismatch",
  "nested-interactive",
];

/** Fails on serious or critical WCAG 2.1 A/AA violations. */
export async function expectNoSeriousA11yViolations(page: Page) {
  const isFirefox = page.context().browser()?.browserType().name() === "firefox";
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .disableRules(isFirefox ? FIREFOX_CRASHING_RULES : [])
    .analyze();
  const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  expect(
    serious.map((v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`),
  ).toEqual([]);
}

export async function expectNoHorizontalScroll(page: Page) {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
}
