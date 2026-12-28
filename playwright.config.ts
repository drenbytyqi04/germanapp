import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:3100";

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: { baseURL: url, trace: "retain-on-failure" },
  // Most visitors arrive on a phone; 360 px is the narrowest supported width.
  projects: [
    { name: "phone", use: { ...devices["Pixel 5"], viewport: { width: 360, height: 740 } } },
  ],
  // Tests the production build: run `npm run build` first.
  webServer: [
    {
      command: "npm run start -- --port 3100",
      url,
      reuseExistingServer: false,
      env: {
        NEXT_PUBLIC_SUPABASE_URL: "http://localhost:3101",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "test-publishable",
        SUPABASE_SECRET_KEY: "test-secret",
        HASH_SALT: "only-for-the-tests",
        AI_DAILY_BUDGET_EUR: "1",
      },
    },
    { command: "node tests/e2e/fake-supabase.mjs", url: "http://localhost:3101/leads", reuseExistingServer: false },
  ],
});
