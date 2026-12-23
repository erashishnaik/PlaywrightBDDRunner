import { expect } from "@playwright/test";
import { Then, When } from "../support/bdd";
import type { PageManager } from "../support/pageManager";

When("I enter a product name in the search input", async function (
  this: PageManager
) {
  await this.productsPage.fillSearchInput(this.searchTerm);
});

When("I click the search button", async function (this: PageManager) {
  await this.productsPage.submitSearch();
});

When(/^I click "View Product" for (?:the first product|any product on the home page)$/, async function (
  this: PageManager
) {
  await this.productsPage.openFirstProductDetails();
});

When("I hover over the first product", async function (this: PageManager) {
  this.productIndex = 0;
  await this.productsPage.hoverProduct(this.productIndex);
});

When("I hover over the second product", async function (this: PageManager) {
  this.productIndex = 1;
  await this.productsPage.hoverProduct(this.productIndex);
});

When("I increase the quantity to 4", async function (this: PageManager) {
  await this.page.getByRole("spinbutton").fill("4");
});

When("I add a product to the cart", async function (this: PageManager) {
  await this.productsPage.addProductToCart();
  await this.productsPage.continueShopping();
});

When("I add those products to the cart", async function (this: PageManager) {
  await this.productsPage.addSearchResultsToCart();
});

When("I click a brand name", async function (this: PageManager) {
  this.selectedBrand = "Polo";
  await this.page.getByRole("link", { name: /Polo/i }).click();
});

When("I click another brand name", async function (this: PageManager) {
  this.selectedBrand = "H&M";
  await this.page.getByRole("link", { name: /H&M/i }).click();
});

When(/^I click "([^"]+)" under "Women"$/, async function (
  this: PageManager,
  subcategory: string
) {
  await this.page.getByRole("link", { name: /\sWomen$/i }).click();
  await this.page.getByRole("link", { name: subcategory, exact: true }).click();
  this.selectedCategoryId = "1";
});

When('I click a "Men" sub-category', async function (this: PageManager) {
  await this.page.getByRole("link", { name: /\sMen$/i }).click();
  await this.page.getByRole("link", { name: "Jeans", exact: true }).click();
  this.selectedCategoryId = "6";
});

When("I enter name, email and review", async function (this: PageManager) {
  await this.productsPage.fillReview(
    "Test User",
    this.testUser.email,
    "Excellent product quality."
  );
});

When('I click "Add To Cart" on a recommended product', async function (
  this: PageManager
) {
  await this.productsPage.addRecommendedProductToCart();
});

When('I click "X" for a product', async function (this: PageManager) {
  await this.cartPage.removeFirstProduct();
});

Then("verify the user is navigated to the test cases page successfully", async function (
  this: PageManager
) {
  await expect(this.page).toHaveURL(/\/test_cases/);
  await expect(this.page.getByRole("heading", { name: "Test Cases", exact: true }).first())
    .toBeVisible();
});

Then('verify the user is navigated to "ALL PRODUCTS" successfully', async function (
  this: PageManager
) {
  await expect(this.page).toHaveURL(/\/products/);
  await expect(this.page.getByRole("heading", { name: "All Products", exact: true })).toBeVisible();
});

Then("verify the products list is visible", async function (this: PageManager) {
  await expect(this.page.locator(".features_items .product-image-wrapper").first()).toBeVisible();
});

Then("verify the user is landed on the product detail page", async function (
  this: PageManager
) {
  await expect(this.page).toHaveURL(/\/product_details\/\d+/);
});

Then("verify product detail is opened", async function (this: PageManager) {
  await expect(this.page.locator(".product-information")).toBeVisible();
});

Then(
  "verify product name, category, price, availability, condition and brand are visible",
  async function (this: PageManager) {
    const details = this.page.locator(".product-information");
    await expect(details).toContainText(/Category:/i);
    await expect(details).toContainText(/Rs\./);
    await expect(details).toContainText(/Availability:/i);
    await expect(details).toContainText(/Condition:/i);
    await expect(details).toContainText(/Brand:/i);
  }
);

Then("verify all the products related to the search are visible", async function (
  this: PageManager
) {
  await expect(this.page.getByRole("heading", { name: "Searched Products", exact: true })).toBeVisible();
  await expect(this.page.locator(".features_items .product-image-wrapper").first()).toBeVisible();
});

Then("verify all related products are visible", async function (
  this: PageManager
) {
  await expect(this.page.locator(".features_items .product-image-wrapper").first()).toBeVisible();
});

Then("verify both products are added to the cart", async function (
  this: PageManager
) {
  await this.cartPage.expectItemCount(2);
});

Then("verify their prices, quantity and total price", async function (
  this: PageManager
) {
  const cartTable = this.page.locator("#cart_info_table");
  await expect(cartTable).toContainText("Rs.");
  await expect(cartTable.locator(".cart_quantity")).toHaveCount(2);
  await expect(cartTable.locator(".cart_quantity")).toHaveText(["1", "1"]);
});

Then(
  /^verify the product is displayed in the cart(?: page)?(?: with quantity 4)?$/,
  async function (this: PageManager) {
    await expect(this.page.locator("#cart_info_table tbody tr").first()).toBeVisible();
    if (this.testCase === "13") {
      await expect(this.page.locator("#cart_info_table tbody tr").first().locator(".cart_quantity"))
        .toContainText("4");
    }
  }
);

Then("verify the product is removed from the cart", async function (
  this: PageManager
) {
  await expect(this.page.getByText("Cart is empty!", { exact: false })).toBeVisible();
});

Then("verify that the categories are visible on the left side bar", async function (
  this: PageManager
) {
  await expect(this.page.getByRole("heading", { name: "Category", exact: true })).toBeVisible();
  await expect(this.page.getByRole("link", { name: /\sWomen$/i })).toBeVisible();
  await expect(this.page.getByRole("link", { name: /\sMen$/i })).toBeVisible();
});

Then("verify the user is navigated to the selected category page", async function (
  this: PageManager
) {
  await expect(this.page).toHaveURL(new RegExp(`/category_products/${this.selectedCategoryId}$`));
});

Then("verify that brands are visible on the left side bar", async function (
  this: PageManager
) {
  await expect(this.page.getByRole("heading", { name: "Brands", exact: true })).toBeVisible();
});

Then("verify the user is navigated to the brand page", async function (
  this: PageManager
) {
  await expect(this.page).toHaveURL(new RegExp(`/brand_products/${this.selectedBrand}`));
});

Then("verify brand products are displayed", async function (this: PageManager) {
  await expect(this.page.locator(".features_items .product-image-wrapper").first()).toBeVisible();
});

Then("verify the user is navigated to that brand page", async function (
  this: PageManager
) {
  await expect(this.page).toHaveURL(new RegExp(`/brand_products/${this.selectedBrand}`));
});

Then("verify those products are visible in the cart", async function (
  this: PageManager
) {
  await expect(this.page.locator("#cart_info_table tbody tr").first()).toBeVisible();
});

Then("verify the searched products remain visible in the cart", async function (
  this: PageManager
) {
  await expect(this.page.locator("#cart_info_table tbody tr").first()).toBeVisible();
});

