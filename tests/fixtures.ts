import { test as base } from "@playwright/test";

/**
 * By default pages open with animations paused (exactly as if the visitor had
 * pressed "Pause animations"). CI and headless browsers render WebGL and 3D
 * layers in software, and several animated pages at once starve the CPU.
 * Tests about motion opt back in with `test.use({ motion: "on" })`.
 */
export const test = base.extend<{ motion: "paused" | "on" }>({
  motion: ["paused", { option: true }],
  page: async ({ page, motion }, provide) => {
    if (motion === "paused") {
      await page.addInitScript(() => {
        try {
          if (!sessionStorage.getItem("bo:test-init")) {
            sessionStorage.setItem("bo:test-init", "1");
            localStorage.setItem("bo:motion", "paused");
          }
        } catch {}
      });
    }
    await provide(page);
  },
});

export { expect } from "@playwright/test";
