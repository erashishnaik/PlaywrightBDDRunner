import { expect } from "@playwright/test";
import { Given, Then, When } from "../support/bdd";
import { recordApiResponse } from "../support/api";
import type { PageManager } from "../support/pageManager";

function accountForm(world: PageManager): Record<string, string> {
  const user = world.testUser;
  return {
    name: user.name,
    email: user.email,
    password: user.password,
    title: "Mr",
    birth_date: "10",
    birth_month: "12",
    birth_year: "1990",
    firstname: user.firstName,
    lastname: user.lastName,
    company: "Example Company",
    address1: user.address,
    address2: "Suite 100",
    country: user.country,
    zipcode: user.zipcode,
    state: user.state,
    city: user.city,
    mobile_number: user.mobileNumber
  };
}

async function createApiAccount(world: PageManager) {
  const response = await world.context.request.post("/api/createAccount", {
    form: accountForm(world)
  });
  await recordApiResponse(world, response);
  const body = world.apiResponseBody as { responseCode?: number; message?: string } | undefined;
  expect(body?.responseCode ?? response.status()).toBe(201);
  if ((body?.responseCode ?? response.status()) === 201) {
    world.apiAccountCreated = true;
  }
}

Given("I create an API test account", async function (this: PageManager) {
  await createApiAccount(this);
});

When(/^I send a (GET|POST|PUT|DELETE) request to "([^"]+)"$/, async function (
  this: PageManager,
  method: "GET" | "POST" | "PUT" | "DELETE",
  path: string
) {
  const request = this.context.request;
  let response;
  switch (method) {
    case "GET":
      response = await request.get(path);
      break;
    case "POST":
      response = await request.post(path);
      break;
    case "PUT":
      response = await request.put(path);
      break;
    case "DELETE":
      response = await request.delete(path);
      break;
  }
  await recordApiResponse(this, response);
});

When(/^I POST "([^"]+)" with "([^"]+)" to "([^"]+)"$/, async function (
  this: PageManager,
  field: string,
  value: string,
  path: string
) {
  const response = await this.context.request.post(path, {
    form: { [field]: value }
  });
  await recordApiResponse(this, response);
});

When(/^I POST the test account login details to "([^"]+)"$/, async function (
  this: PageManager,
  path: string
) {
  const response = await this.context.request.post(path, {
    form: { email: this.testUser.email, password: this.testUser.password }
  });
  await recordApiResponse(this, response);
});

When(/^I POST invalid login details to "([^"]+)"$/, async function (
  this: PageManager,
  path: string
) {
  const response = await this.context.request.post(path, {
    form: { email: `missing-${Date.now()}@example.com`, password: "invalid-password" }
  });
  await recordApiResponse(this, response);
});

When(/^I create the test account through "([^"]+)"$/, async function (
  this: PageManager,
  path: string
) {
  const response = await this.context.request.post(path, {
    form: accountForm(this)
  });
  await recordApiResponse(this, response);
  const body = this.apiResponseBody as { responseCode?: number } | undefined;
  if ((body?.responseCode ?? response.status()) === 201) {
    this.apiAccountCreated = true;
  }
});

When(/^I delete the test account through "([^"]+)"$/, async function (
  this: PageManager,
  path: string
) {
  const response = await this.context.request.delete(path, {
    form: { email: this.testUser.email, password: this.testUser.password }
  });
  await recordApiResponse(this, response);
  if (response.status() === 200) {
    this.apiAccountCreated = false;
  }
});

When(/^I update the test account through "([^"]+)"$/, async function (
  this: PageManager,
  path: string
) {
  const form = accountForm(this);
  form.name = `${form.name} Updated`;
  form.address1 = "2 Updated Street";
  const response = await this.context.request.put(path, { form });
  await recordApiResponse(this, response);
});

When(/^I get test account details through "([^"]+)"$/, async function (
  this: PageManager,
  path: string
) {
  const response = await this.context.request.get(`${path}?email=${encodeURIComponent(this.testUser.email)}`);
  await recordApiResponse(this, response);
});

Then(/^the API status code should be (\d+)$/, async function (
  this: PageManager,
  statusCode: string
) {
  expect(this.apiResponse, "API response must be recorded").toBeDefined();
  const body = this.apiResponseBody as { responseCode?: number } | undefined;
  const effectiveStatus = body?.responseCode ?? this.apiResponse!.status();
  expect(effectiveStatus).toBe(Number(statusCode));
});

Then(/^the API (?:response|message) should contain "([^"]+)"$/, async function (
  this: PageManager,
  text: string
) {
  expect(this.apiResponseText.toLowerCase()).toContain(text.toLowerCase());
});
