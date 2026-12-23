import { expect, type Page } from "@playwright/test";
import { environment } from "../../config/environment";

export class AutomationExercisePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(environment.automationExerciseBaseUrl, {
      waitUntil: "domcontentloaded"
    });
  }

  async navigateToCartFromHeader(): Promise<void> {
    await this.page.getByRole("link", { name: /Cart/ }).first().click();
    await expect(this.page).toHaveURL(/\/view_cart/);
  }

  async fillSubscriptionEmail(email: string): Promise<void> {
    await this.page.getByRole("heading", { name: "Subscription", exact: true }).scrollIntoViewIfNeeded();
    await this.page.getByRole("textbox", { name: "Your email address" }).fill(email);
  }

  async submitSubscription(): Promise<void> {
    await this.page.getByRole("textbox", { name: "Your email address" }).press("Enter");
    await expect(
      this.page.getByText("You have been successfully subscribed!", { exact: true })
    ).toBeVisible();
  }

  async scrollToBottom(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToTop(): Promise<void> {
    await this.page.evaluate(() => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}
