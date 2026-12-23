import { expect, type Page } from "@playwright/test";

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async expectOrderSummary(): Promise<void> {
    await expect(this.page.getByText("Address Details", { exact: true })).toBeVisible();
    await expect(this.page.getByText("Review Your Order", { exact: true })).toBeVisible();
  }

  async placeOrder(comment: string): Promise<void> {
    await this.fillComment(comment);
    await this.page.getByRole("link", { name: "Place Order" }).click();
  }

  async fillComment(comment: string): Promise<void> {
    await this.page
      .getByText("If you would like to add a comment about your order, please write it in the field below.")
      .locator("..")
      .getByRole("textbox")
      .fill(comment);
  }

  async payAndConfirm(): Promise<void> {
    await this.fillPaymentDetails();
    await this.page.getByRole("button", { name: "Pay and Confirm Order" }).click();
  }

  async fillPaymentDetails(): Promise<void> {
    await this.page.getByText("Name on Card", { exact: true }).locator("..").getByRole("textbox").fill("Test User");
    await this.page.getByText("Card Number", { exact: true }).locator("..").getByRole("textbox").fill("4242424242424242");
    await this.page.getByRole("textbox", { name: "ex. 311" }).fill("123");
    await this.page.getByRole("textbox", { name: "MM" }).fill("12");
    await this.page.getByRole("textbox", { name: "YYYY" }).fill("2030");
  }

  async expectConfirmation(): Promise<void> {
    await expect(
      this.page.getByText("Congratulations! Your order has been confirmed!", {
        exact: false
      })
    ).toBeVisible();
  }
}
