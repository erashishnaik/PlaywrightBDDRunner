import { test as playwrightBddTest, createBdd } from "playwright-bdd";
import type { Browser, TestInfo } from "@playwright/test";
import { environment } from "../config/environment";
import { PageManager } from "./pageManager";

type BddFixtures = {
  pageManager: PageManager;
};

async function createPageManager(
  browser: Browser,
  testInfo: TestInfo
): Promise<PageManager> {
  const context = await browser.newContext({
    baseURL: environment.automationExerciseBaseUrl
  });
  const page = await context.newPage();
  const pageManager = new PageManager(context, page);
  const testcaseNumber = testInfo.file.match(/test-case-(\d+)/i)?.[1] ?? "";

  pageManager.testCase = testcaseNumber;
  return pageManager;
}

async function attachFailureScreenshot(
  pageManager: PageManager,
  testInfo: TestInfo
): Promise<void> {
  if (testInfo.status !== "failed") {
    return;
  }

  await testInfo.attach("failure-screenshot", {
    body: await pageManager.page.screenshot(),
    contentType: "image/png"
  });
}

const testWithWorld = playwrightBddTest.extend<BddFixtures>({
  pageManager: async function ({ browser }, use, testInfo)  {
    const pageManager = await createPageManager(browser, testInfo);

    try {
      await use(pageManager);
    } finally {
      try {
        await attachFailureScreenshot(pageManager, testInfo);
      } finally {
        await pageManager.context.close();
      }
    }
  }
});

const bddBindings = createBdd(testWithWorld, {
  worldFixture: "pageManager"
});

export { testWithWorld as test };

export const {
  Given,
  When,
  Then,
  BeforeAll,
  AfterAll,
  BeforeWorker,
  AfterWorker,
  BeforeScenario,
  AfterScenario,
  BeforeStep,
  AfterStep
} = bddBindings;