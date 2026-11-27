import { defineConfig, devices } from "@playwright/test";

const PORT = 3200;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  // Headless rendering is CPU-bound (no GPU); more parallel pages starve each other and time out.
  workers: process.env.CI ? 1 : 2,
  timeout: 60_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    // Headless Chromium has no GPU; SwiftShader gives the WebGL hero something to render with.
    launchOptions: { args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] },
  },
  projects: [
    {
      name: "desktop",
      testIgnore: /motion\.spec/,
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
    { name: "mobile", testIgnore: /motion\.spec/, use: { ...devices["Pixel 7"] } },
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
  ],
  webServer: {
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});
