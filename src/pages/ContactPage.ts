import { expect, type Page } from "@playwright/test";

export class ContactPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.getByRole("link", { name: "Contact us" }).click();
  }

  async submit(name: string, email: string, subject: string, message: string): Promise<void> {
    await this.page.getByRole("textbox", { name: "Name", exact: true }).fill(name);
    await this.page.getByRole("textbox", { name: "Email", exact: true }).fill(email);
    await this.page.getByRole("textbox", { name: "Subject", exact: true }).fill(subject);
    await this.page.getByRole("textbox", { name: "Your Message Here" }).fill(message);
  }

  async uploadTestFile(): Promise<void> {
    await this.page.locator('input[name="upload_file"]').setInputFiles({
      name: "test.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("Automation Exercise test")
    });
  }
}
