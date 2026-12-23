import { expect, type Page } from "@playwright/test";
import { environment } from "../../config/environment";

export class ProductsPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(`${environment.automationExerciseBaseUrl}/products`, {
      waitUntil: "domcontentloaded"
    });
  }

  async search(productName: string): Promise<void> {
    await this.fillSearchInput(productName);
    await this.submitSearch();
  }

  async fillSearchInput(productName: string): Promise<void> {
    if (!/\/products/.test(new URL(this.page.url()).pathname)) {
      await this.open();
    }
    await this.page.getByRole("textbox", { name: "Search Product" }).fill(productName);
  }

  async submitSearch(): Promise<void> {
    await this.page.getByRole("textbox", { name: "Search Product" }).press("Enter");
  }

  async openFirstProductDetails(): Promise<void> {
    if (await this.page.getByRole("link", { name: "View Product" }).count() === 0) {
      await this.open();
    }
    await this.page.getByRole("link", { name: "View Product" }).first().click();
  }

  async addProductToCart(index = 0): Promise<void> {
    await this.hoverProduct(index);
    await this.clickAddToCart(index);
  }

  async hoverProduct(index: number): Promise<void> {
    if (await this.page.locator(".product-image-wrapper").count() === 0) {
      await this.open();
    }
    const productCard = this.page.locator(".product-image-wrapper").nth(index);
    await expect(productCard).toBeVisible();
    await productCard.hover();
  }

  async clickAddToCart(index = 0): Promise<void> {
    if (/\/product_details\//.test(new URL(this.page.url()).pathname)) {
      await this.page.getByRole("button", { name: "Add to cart" }).click();
    } else {
      const productCard = this.page.locator(".product-image-wrapper").nth(index);
      await productCard.getByText("Add to cart", { exact: true }).first().click();
    }
    await expect(this.page.getByRole("heading", { name: "Added!", exact: true })).toBeVisible();
  }

  async addSearchResultsToCart(): Promise<void> {
    const productCount = await this.page.locator(".features_items .product-image-wrapper").count();
    for (let index = 0; index < productCount; index += 1) {
      await this.hoverProduct(index);
      await this.clickAddToCart(index);
      await this.continueShopping();
    }
  }

  async submitReview(name: string, email: string, review: string): Promise<void> {
    await this.fillReview(name, email, review);
    await this.page.getByRole("button", { name: "Submit", exact: true }).click();
    await expect(this.page.getByText("Thank you for your review.", { exact: false })).toBeVisible();
  }

  async fillReview(name: string, email: string, review: string): Promise<void> {
    await this.page.getByRole("textbox", { name: "Name", exact: true }).fill(name);
    await this.page.getByRole("textbox", { name: "Email", exact: true }).fill(email);
    await this.page.getByRole("textbox", { name: "Review", exact: true }).fill(review);
  }

  async addRecommendedProductToCart(): Promise<void> {
    await this.page.getByRole("heading", { name: /recommended items/i }).scrollIntoViewIfNeeded();
    const recommendedProduct = this.page.locator(".recommended_items .product-image-wrapper").first();
    await recommendedProduct.hover();
    await recommendedProduct.getByText("Add to cart", { exact: true }).first().click();
    await expect(this.page.getByRole("heading", { name: "Added!", exact: true })).toBeVisible();
  }

  async continueShopping(): Promise<void> {
    await this.page.getByRole("button", { name: "Continue Shopping" }).click();
  }
}
