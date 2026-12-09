import { defineConfig } from "@playwright/test";

const baseURL = process.env.BASE_URL ?? "http://127.0.0.1:5050";
const useLocalServer = !process.env.BASE_URL;

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 90_000,

  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,

  outputDir: "./test-results/playwrightartifacts",

  use: {
    baseURL,
    browserName: "chromium",

    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    video: "retain-on-failure",

    actionTimeout: 15_000,
    navigationTimeout: 30_000,

    // headless: false,
    // launchOptions: {
    //   slowMo: 500,
    // },
  },

  reporter: [
    ["list"],
    ["html", { outputFolder: "test-results/playwright-report", open: "never" }],
    [
      "allure-playwright",
      {
        resultsDir: "test-results/allure-results",
      },
    ],
  ],

  ...(useLocalServer && {
    webServer: {
      command: "pnpm dev --host 127.0.0.1 --port 5050 --strictPort",
      url: baseURL,
      reuseExistingServer: !process.env.CI,
    },
  }),
});
