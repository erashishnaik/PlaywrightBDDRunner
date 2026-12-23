import { expect, type TestInfo } from "@playwright/test";
import { AfterScenario, BeforeScenario, BeforeStep } from "../support/bdd";
import type { PageManager } from "../support/pageManager";

BeforeScenario(
  { tags: "@automation-exercise", timeout: 10_000 },
  async function (
    this: PageManager,
    { $testInfo }: { $testInfo: TestInfo }
  ) {
    $testInfo.annotations.push({
      type: "framework",
      description: "Playwright + Playwright-BDD"
    });
    $testInfo.annotations.push({
      type: "test-case",
      description: $testInfo.file.match(/test-case-(\d+)/i)?.[1] ?? "unknown"
    });
  }
);

BeforeScenario(
  { tags: "@registered-user", timeout: 60_000 },
  async function (this: PageManager) {
    await this.automationExercisePage.open();
    await this.authPage.registerNewUser(this.testUser);
    await this.authPage.logout();
    await this.automationExercisePage.open();
    this.registeredAccount = true;
  }
);

BeforeStep(
  { tags: "@automation-exercise", timeout: 5_000 },
  async function (this: { page: import("@playwright/test").Page }) {
    await expect(this.page, "Browser page must be available").toBeDefined();
  }
);

AfterScenario(
  { tags: "@automation-exercise", timeout: 10_000 },
  async function (
    this: PageManager,
    { $testInfo }: { $testInfo: TestInfo }
  ) {
    if ($testInfo.status === "failed" || $testInfo.status === "timedOut") {
      await $testInfo.attach("after-scenario-screenshot", {
        body: await this.page.screenshot({ fullPage: true }),
        contentType: "image/png"
      });
    }

    if (this.registeredAccount && !this.accountDeleted) {
      if (/\/login/.test(this.page.url())) {
        await this.authPage.login(this.testUser.email, this.testUser.password);
      }
      await this.authPage.deleteAccount();
    }

    if (this.apiAccountCreated) {
      await this.context.request.delete("/api/deleteAccount", {
        form: {
          email: this.testUser.email,
          password: this.testUser.password
        }
      });
    }
  }
);
