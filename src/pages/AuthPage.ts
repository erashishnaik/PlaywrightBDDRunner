import { expect, type Page } from "@playwright/test";
import type { AutomationExerciseUser } from "../data/automationExerciseTestData";

export class AuthPage  {
  constructor(private readonly page: Page) {};

  async openLogin(): Promise<void> {
    await this.page.getByRole("link", { name: "Signup / Login" }).click();
    await expect(this.page).toHaveURL(/\/login/);
  }

  async verifyUserIsOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login/);
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.openLogin();
    await this.fillSignupIdentity(name, email);
    await this.page.getByRole("button", { name: "Signup", exact: true }).click();
  }

  async fillSignupIdentity(name: string, email: string): Promise<void> {
    await this.page.getByRole("textbox", { name: "Name", exact: true }).fill(name);
    await this.page.getByRole("textbox", { name: "Email Address", exact: true }).nth(1).fill(email);
  }

  async registerNewUser(user: AutomationExerciseUser): Promise<void> {
    await this.startSignup(user.name, user.email);
    await this.fillAccountDetails(user);
    await this.createAccount();
    await this.continueAfterAccountCreation();
    await expect(this.page.getByText(`Logged in as ${user.name}`).first()).toBeVisible();
  }

  async signupWithExistingEmail(name: string, email: string): Promise<void> {
    await this.openLogin();
    await this.page.getByRole("textbox", { name: "Name", exact: true }).fill(name);
    await this.page.getByRole("textbox", { name: "Email Address", exact: true }).nth(1).fill(email);
    await this.page.getByRole("button", { name: "Signup", exact: true }).click();
    await expect(this.page.getByText("Email Address already exist!", { exact: true })).toBeVisible();
  }

  async fillAccountDetails(user: AutomationExerciseUser): Promise<void> {
    await this.fillAccountInformation(user);
    await this.fillAddressInformation(user);
  }

  async fillAccountInformation(user: AutomationExerciseUser): Promise<void> {
    const accountInformation = this.page
      .getByRole("heading", { name: "Enter Account Information", exact: true })
      .locator("..");
    await expect(accountInformation).toBeVisible();
    await this.page.getByLabel("Mr.").check();
    await this.page.getByLabel("Password *").fill(user.password);
    await accountInformation.getByRole("combobox").nth(0).selectOption("10");
    await accountInformation.getByRole("combobox").nth(1).selectOption("5");
    await accountInformation.getByRole("combobox").nth(2).selectOption("1990");
  }

  async fillAddressInformation(user: AutomationExerciseUser): Promise<void> {
    const accountInformation = this.page
      .getByRole("heading", { name: "Enter Account Information", exact: true })
      .locator("..");
    await this.page.getByLabel("First name").fill(user.firstName);
    await this.page.getByLabel("Last name").fill(user.lastName);
    await accountInformation
      .getByRole("textbox", { name: /^Address \* \(Street address, P\.O\. Box, Company name/ })
      .fill(user.address);
    await this.page.getByLabel("Country").selectOption(user.country);
    await this.page.getByLabel("State").fill(user.state);
    await this.page.getByLabel("City").fill(user.city);
    await accountInformation.getByRole("textbox").nth(10).fill(user.zipcode);
    await this.page.getByLabel("Mobile Number").fill(user.mobileNumber);
  }

  async fillLoginCredentials(email: string, password: string): Promise<void> {
    await this.page.getByRole("textbox", { name: "Email Address", exact: true }).first().fill(email);
    await this.page.getByLabel("Password").fill(password);
  }

  async createAccount(): Promise<void> {
    await this.page.getByRole("button", { name: "Create Account" }).click();
    await expect(this.page.getByRole("heading", { name: "Account Created!", exact: true })).toBeVisible();
  }

  async continueAfterAccountCreation(): Promise<void> {
    await this.page.getByRole("link", { name: "Continue" }).click();
  }

  async login(email: string, password = "Password123!"): Promise<void> {
    await this.openLogin();
    await this.fillLoginCredentials(email, password);
    await this.page.getByRole("button", { name: "Login", exact: true }).click();
  }

  async logout(): Promise<void> {
    await this.page.getByRole("link", { name: "Logout" }).click();
  }

  async deleteAccount(): Promise<void> {
    await this.clickDeleteAccount();
    await expect(this.page.getByRole("heading", { name: "Account Deleted!", exact: true })).toBeVisible();
    await this.continueAfterAccountCreation();
  }

  async clickDeleteAccount(): Promise<void> {
    await this.page.getByRole("link", { name: "Delete Account" }).click();
  }

  async rejectLogin(email: string, password: string): Promise<void> {
    await this.openLogin();
    await this.page.getByRole("textbox", { name: "Email Address", exact: true }).first().fill(email);
    await this.page.getByLabel("Password").fill(password);
    await this.page.getByRole("button", { name: "Login", exact: true }).click();
    await expect(this.page.getByText("Your email or password is incorrect!", { exact: true })).toBeVisible();
  }
}
