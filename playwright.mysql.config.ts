import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/mysql",
  testMatch: "**/*.spec.ts",
  fullyParallel: false,
  reporter: [
    ["list"],
    ["junit", { outputFile: "test-results/mysql/results.xml" }]
  ],
  outputDir: "test-results/mysql",
  timeout: 30_000
});
