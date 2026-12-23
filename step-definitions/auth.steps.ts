import { expect, Page } from "@playwright/test";
import { Then, When } from "../support/bdd";
import type { PageManager } from "../support/pageManager";

When("I enter name and email address", async function (this: PageManager) {
  await this.authPage.fillSignupIdentity(this.testUser.name, this.testUser.email);
});

When("I enter name and an already registered email address", async function (
  this: PageManager
) {
  await this.authPage.fillSignupIdentity(this.testUser.name, this.testUser.email);
});

When("I fill title, name, email, password and date of birth", async function (
  this: PageManager
) {
  await this.authPage.fillAccountInformation(this.testUser);
});

When(
  "I fill first name, last name, company, address, address2, country, state, city, zipcode and mobile number",
  async function (this: PageManager) {
    await this.authPage.fillAddressInformation(this.testUser);
  }
);

When("I fill all signup details and create account", async function (
  this: PageManager
) {
  await this.authPage.startSignup(this.testUser.name, this.testUser.email);
  await this.authPage.fillAccountDetails(this.testUser);
  await this.authPage.createAccount();
});

When("I enter the correct email address and password", async function (
  this: PageManager
) {
  await this.authPage.fillLoginCredentials(this.testUser.email, this.testUser.password);
});

When("I enter an incorrect email address and password", async function (
  this: PageManager
) {
  await this.authPage.fillLoginCredentials("wrong@example.com", "wrong-password");
});

When("I fill email and password", async function (this: PageManager) {
  await this.authPage.fillLoginCredentials(this.testUser.email, this.testUser.password);
});

When("I submit login details", async function (this: PageManager) {
  await this.authPage.fillLoginCredentials(this.testUser.email, this.testUser.password);
  await this.page.getByRole("button", { name: "Login", exact: true }).click();
});

Then("verify that the user is navigated to the login page", async function (
  this: PageManager
) {
  await this.authPage.verifyUserIsOnLoginPage();
});
