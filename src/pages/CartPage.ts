import { expect, type Page } from "@playwright/test";
import { environment } from "../../config/environment";

export class CartPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(`${environment.automationExerciseBaseUrl}/view_cart`);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/view_cart/);
  }

  async expectItemCount(expectedCount: number): Promise<void> {
    await expect(this.page.locator("#cart_info_table tbody tr")).toHaveCount(expectedCount);
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByText("Proceed To Checkout", { exact: true }).click();
  }

  async removeFirstProduct(): Promise<void> {
    await this.page.getByRole("link", { name: /remove|delete/i }).first().click();
  }
}
