import { test as base } from "@playwright/test";

/**
 * By default pages open with animations paused (exactly as if the visitor had
 * pressed "Pause animations"). CI and headless browsers render WebGL and 3D
 * layers in software, and several animated pages at once starve the CPU.
 * Tests about motion opt back in with `test.use({ motion: "on" })`.
 *
 * Likewise the cookie choice starts as "declined" so the banner doesn't cover
 * the page; tests about the banner use `test.use({ consent: "unset" })`.
 */
export const test = base.extend<{ motion: "paused" | "on"; consent: "denied" | "unset" }>({
  motion: ["paused", { option: true }],
  consent: ["denied", { option: true }],
  page: async ({ page, motion, consent }, provide) => {
    await page.addInitScript(
      ({ pauseMotion, declineCookies }) => {
        try {
          if (!sessionStorage.getItem("bo:test-init")) {
            sessionStorage.setItem("bo:test-init", "1");
            if (pauseMotion) localStorage.setItem("bo:motion", "paused");
            if (declineCookies) localStorage.setItem("bo:consent", "denied");
          }
        } catch {}
      },
      { pauseMotion: motion === "paused", declineCookies: consent === "denied" },
    );
    // Never contact Google from tests.
    await page.route("https://www.googletagmanager.com/**", (route) =>
      route.fulfill({ status: 200, contentType: "text/javascript", body: "" }),
    );
    await provide(page);
  },
});

export { expect } from "@playwright/test";
