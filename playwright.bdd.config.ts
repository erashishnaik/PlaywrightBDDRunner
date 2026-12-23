import { defineConfig } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import { environment } from "./config/environment";

const testDir = defineBddConfig({
  featuresRoot: "features",
  features: "features/**/*.feature",
  steps: ["support/bdd.ts", "step-definitions/**/*.steps.ts"],
  outputDir: ".features-gen"
});

export default defineConfig({
  testDir,
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ["list"],
    ["html", { outputFolder: "playwright-report/bdd", open: "never" }],
    ["junit", { outputFile: "test-results/bdd/results.xml" }]
  ],
  outputDir: "test-results/bdd",
  timeout: 60_000,
  use: {
    baseURL: environment.automationExerciseBaseUrl,
    browserName: environment.browser,
    headless: environment.headless,
    trace: "retain-on-failure",
    screenshot: "only-on-failure"
  }
});
