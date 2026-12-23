import { expect } from "@playwright/test";
import { createSubscriptionEmail } from "../src/data/automationExerciseTestData";
import { Given, Then, When } from "../support/bdd";
import type { PageManager } from "../support/pageManager";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function clickNamedControl(world: PageManager, name: string): Promise<void> {
  const matcher = new RegExp(escapeRegExp(name), "i");
  const candidates = [
    world.page.getByRole("button", { name: matcher }),
    world.page.getByRole("link", { name: matcher }),
    world.page.getByText(name, { exact: true })
  ];

  for (const locator of candidates) {
    const count = await locator.count();
    for (let index = 0; index < count; index += 1) {
      const candidate = locator.nth(index);
      if (await candidate.isVisible()) {
        await candidate.click();
        return;
      }
    }
  }

  throw new Error(`No visible button, link, or text control found for "${name}".`);
}

async function expectTextVisible(world: PageManager, text: string): Promise<void> {
  if (/logged in as username/i.test(text)) {
    await expect(world.page.getByText(`Logged in as ${world.testUser.name}`).first()).toBeVisible();
    return;
  }
  if (/order has been placed successfully/i.test(text)) {
    await world.checkoutPage.expectConfirmation();
    return;
  }
  await expect(world.page.getByText(new RegExp(escapeRegExp(text), "i")).first()).toBeVisible();
}

Given("I launch the browser", async function (this: PageManager) {
  await this.page.setViewportSize({ width: 1440, height: 900 });
});

When(/^I navigate to url "([^"]+)"$/, async function (this: PageManager, url: string) {
  await this.page.goto(url, { waitUntil: "domcontentloaded" });
});

When(/^I click (?:on )?(?:the )?"([^"]+)"(?: button)?$/, async function (
  this: PageManager,
  name: string
) {
  switch (name.toLowerCase()) {
    case "cart":
      await this.automationExercisePage.navigateToCartFromHeader();
      return;
    case "add to cart":
      await this.productsPage.clickAddToCart(this.productIndex);
      return;
    case "continue shopping":
      await this.productsPage.continueShopping();
      return;
    case "proceed to checkout":
      await this.cartPage.proceedToCheckout();
      return;
    case "delete account":
      await this.authPage.clickDeleteAccount();
      this.accountDeleted = true;
      return;
    default:
      await clickNamedControl(this, name);
  }
});

When(/^I select "([^"]+)"$/, async function (this: PageManager, label: string) {
  await this.page.getByLabel(label, { exact: true }).check();
});

When("I enter an email address", async function (this: PageManager) {
  await this.automationExercisePage.fillSubscriptionEmail(createSubscriptionEmail());
});

When("I click the arrow button", async function (this: PageManager) {
  await this.automationExercisePage.submitSubscription();
});

When("I return to the cart page", async function (this: PageManager) {
  await this.cartPage.open();
});

When(
  /^I scroll (?:to the footer|down to the footer|to the bottom of the page|down to the bottom of the page)$/,
  async function (this: PageManager) {
    await this.automationExercisePage.scrollToBottom();
  }
);

When("I scroll up to the top of the page", async function (this: PageManager) {
  await this.automationExercisePage.scrollToTop();
});

When("I click the arrow at the bottom right", async function (this: PageManager) {
  await this.page.locator("#scrollUp").click();
});

When("I enter name, email, subject and message", async function (this: PageManager) {
  await this.contactPage.submit(
    "Test User",
    createSubscriptionEmail(),
    "Automation test",
    "Automated test submission."
  );
});

When("I upload a file", async function (this: PageManager) {
  await this.contactPage.uploadTestFile();
});

When("I submit the contact form and accept the confirmation dialog", async function (
  this: PageManager
) {
  const dialogPromise = this.page.waitForEvent("dialog");
  await this.page.getByRole("button", { name: "Submit", exact: true }).click();
  const dialog = await dialogPromise;
  await dialog.accept();
});

Then(
  /^verify that the home page is (?:visible|displayed) successfully$/,
  async function (this: PageManager) {
    await expect(
      this.page.getByRole("heading", {
        name: "Full-Fledged practice website for Automation Engineers",
        exact: true
      }).first()
    ).toBeVisible();
  }
);

Then(/^verify(?: that)? "([^"]+)" is visible$/, async function (
  this: PageManager,
  text: string
) {
  await expectTextVisible(this, text);
});

Then(/^verify "([^"]+)" is displayed$/, async function (
  this: PageManager,
  text: string
) {
  await expectTextVisible(this, text);
});

Then(/^verify error "([^"]+)" is visible$/, async function (
  this: PageManager,
  text: string
) {
  await expectTextVisible(this, text);
});

Then(/^verify success message "([^"]+)" is visible$/, async function (
  this: PageManager,
  text: string
) {
  await expectTextVisible(this, text);
});

Then(/^verify text "([^"]+)" is visible$/, async function (
  this: PageManager,
  text: string
) {
  await expectTextVisible(this, text);
});

Then(/^verify "([^"]+)" is visible on screen$/, async function (
  this: PageManager,
  text: string
) {
  await expect(this.page.getByText(new RegExp(escapeRegExp(text), "i")).first()).toBeInViewport();
});
