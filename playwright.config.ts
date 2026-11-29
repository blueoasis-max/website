import { defineConfig, devices } from "@playwright/test";

import { ASK_PORT, MOCK_ANTHROPIC_PORT, TEST_ANTHROPIC_KEY, TEST_CAL_SECRET, TEST_GA_ID } from "./tests/test-env";

const PORT = 3200;

// Hermetic: a fake GA4 ID (so the cookie banner can be tested; requests to Google are stubbed),
// a test webhook secret, and every real key blanked so a local .env.local never sends anything.
const HERMETIC_ENV = {
  NEXT_PUBLIC_GA_MEASUREMENT_ID: TEST_GA_ID,
  CAL_WEBHOOK_SECRET: TEST_CAL_SECRET,
  NEXT_PUBLIC_CAL_LINK: "",
  NEXT_PUBLIC_CAL_ORIGIN: "",
  RESEND_API_KEY: "",
  CONTACT_TO_EMAIL: "",
  CONTACT_FROM_EMAIL: "",
  GOOGLE_SHEET_WEBHOOK_URL: "",
  GOOGLE_SHEET_WEBHOOK_SECRET: "",
  ASK_OASIS_MODEL: "",
  ASK_OASIS_EFFORT: "",
};

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // Headless rendering is CPU-bound (no GPU); parallel pages starve each other and time out on a busy machine.
  workers: 1,
  timeout: 60_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      testIgnore: /motion\.spec/,
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
    { name: "mobile", testIgnore: /motion\.spec/, use: { ...devices["Pixel 7"] } },
    // Firefox's own engine (Gecko), desktop only: Playwright can't emulate phones in Firefox.
    {
      name: "firefox",
      testIgnore: /motion\.spec/,
      use: { ...devices["Desktop Firefox"], viewport: { width: 1280, height: 800 } },
    },
    // Animation-on tests run last and one browser at a time (see tests/motion.spec.ts).
    {
      name: "motion-desktop",
      testMatch: /motion\.spec/,
      dependencies: ["desktop", "mobile"],
      fullyParallel: false,
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
    {
      name: "motion-mobile",
      testMatch: /motion\.spec/,
      dependencies: ["motion-desktop"],
      fullyParallel: false,
      use: { ...devices["Pixel 7"] },
    },
    {
      name: "motion-firefox",
      testMatch: /motion\.spec/,
      dependencies: ["firefox"],
      fullyParallel: false,
      use: { ...devices["Desktop Firefox"], viewport: { width: 1280, height: 800 } },
    },
  ],
  webServer: [
    {
      command: `npm run build && npm run start -- -p ${PORT}`,
      url: `http://localhost:${PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 240_000,
      env: { ...HERMETIC_ENV, ANTHROPIC_API_KEY: "", ANTHROPIC_BASE_URL: "" },
    },
    {
      command: `node tests/mock-anthropic.mjs ${MOCK_ANTHROPIC_PORT}`,
      url: `http://127.0.0.1:${MOCK_ANTHROPIC_PORT}/health`,
      reuseExistingServer: false,
    },
    {
      // A second build in its own folder, with Ask Oasis on and pointed at the mock API (tests/ask-oasis.spec.ts).
      command: `npm run build && npm run start -- -p ${ASK_PORT}`,
      url: `http://localhost:${ASK_PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 300_000,
      env: {
        ...HERMETIC_ENV,
        NEXT_DIST_DIR: ".next-ask-test",
        ANTHROPIC_API_KEY: TEST_ANTHROPIC_KEY,
        ANTHROPIC_BASE_URL: `http://127.0.0.1:${MOCK_ANTHROPIC_PORT}`,
      },
    },
  ],
});
