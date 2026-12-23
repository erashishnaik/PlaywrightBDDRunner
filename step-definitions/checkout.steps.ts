import { expect } from "@playwright/test";
import { Then, When } from "../support/bdd";
import type { PageManager } from "../support/pageManager";

When(/^I enter a description(?: in the comment text area)?$/, async function (
  this: PageManager
) {
  const comment = this.testCase === "24" ? "Invoice test" : "Please deliver promptly.";
  await this.checkoutPage.fillComment(comment);
});

When(
  "I enter name on card, card number, CVC, expiration month and expiration year",
  async function (this: PageManager) {
    await this.checkoutPage.fillPaymentDetails();
  }
);

When("I click Download Invoice", async function (this: PageManager) {
  const downloadPromise = this.page.waitForEvent("download");
  await this.page.getByRole("link", { name: "Download Invoice" }).click();
  const download = await downloadPromise;
  this.invoiceFileName = download.suggestedFilename();
});

Then("verify that the cart page is displayed", async function (
  this: PageManager
) {
  await expect(this.page).toHaveURL(/\/view_cart/);
});

Then("verify address details and review your order", async function (
  this: PageManager
) {
  await this.checkoutPage.expectOrderSummary();
});

Then("verify the delivery address matches the registration address", async function (
  this: PageManager
) {
  const address = this.page.locator("#address_delivery");
  await expect(address).toContainText(this.testUser.address);
  await expect(address).toContainText(this.testUser.city);
  await expect(address).toContainText(this.testUser.state);
  await expect(address).toContainText(this.testUser.zipcode);
});

Then("verify the billing address matches the registration address", async function (
  this: PageManager
) {
  const address = this.page.locator("#address_invoice");
  await expect(address).toContainText(this.testUser.address);
  await expect(address).toContainText(this.testUser.city);
  await expect(address).toContainText(this.testUser.state);
  await expect(address).toContainText(this.testUser.zipcode);
});

Then("verify the invoice is downloaded successfully", async function (
  this: PageManager
) {
  expect(this.invoiceFileName).not.toBe("");
});
