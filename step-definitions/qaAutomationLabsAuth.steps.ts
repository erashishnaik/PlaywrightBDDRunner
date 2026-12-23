import { expect } from "@playwright/test";
import { environment } from "../config/environment";
import { Then, When } from "../support/bdd";
import { recordApiResponse } from "../support/api";
import type { PageManager } from "../support/pageManager";

type AuthenticationResponseBody = {
  data?: {
    accessToken?: string;
    refreshToken?: string;
    tokenType?: string;
    email?: string;
  };
};

function authEndpoint(path: string): string {
  return `${environment.qaAutomationLabsApiBaseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

function responseData(world: PageManager): AuthenticationResponseBody["data"] {
  return (world.apiResponseBody as AuthenticationResponseBody | undefined)?.data;
}

async function login(
  world: PageManager,
  credentials: Record<string, string>
): Promise<void> {
  const response = await world.context.request.post(authEndpoint("/auth/login"), {
    data: credentials
  });
  await recordApiResponse(world, response);

  const data = responseData(world);
  if (data?.accessToken) {
    world.apiAccessToken = data.accessToken;
  }
  if (data?.refreshToken) {
    world.apiRefreshToken = data.refreshToken;
  }
}

When(
  "I log in with the QA Automation Labs demo credentials",
  async function (this: PageManager) {
    await login(this, {
      email: environment.qaAutomationLabsDemoEmail,
      password: environment.qaAutomationLabsDemoPassword
    });
  }
);

When(
  "I log in with invalid QA Automation Labs credentials",
  async function (this: PageManager) {
    await login(this, {
      email: "invalid-user@example.com",
      password: "invalid-password"
    });
  }
);

When(
  "I log in to QA Automation Labs without a password",
  async function (this: PageManager) {
    await login(this, { email: environment.qaAutomationLabsDemoEmail });
  }
);

When(
  "I request the current user without a bearer token",
  async function (this: PageManager) {
    const response = await this.context.request.get(authEndpoint("/auth/me"));
    await recordApiResponse(this, response);
  }
);

When(
  "I request the current user with the access token",
  async function (this: PageManager) {
    expect(this.apiAccessToken, "Login or refresh must provide an access token").not.toBe("");
    const response = await this.context.request.get(authEndpoint("/auth/me"), {
      headers: { Authorization: `Bearer ${this.apiAccessToken}` }
    });
    await recordApiResponse(this, response);
  }
);

When(
  "I refresh the authentication token",
  async function (this: PageManager) {
    expect(this.apiRefreshToken, "Login must provide a refresh token").not.toBe("");
    const response = await this.context.request.post(authEndpoint("/auth/refresh"), {
      data: { refreshToken: this.apiRefreshToken }
    });
    await recordApiResponse(this, response);

    const accessToken = responseData(this)?.accessToken;
    if (accessToken) {
      this.apiAccessToken = accessToken;
    }
  }
);

When(
  "I log out with the access token",
  async function (this: PageManager) {
    expect(this.apiAccessToken, "Login or refresh must provide an access token").not.toBe("");
    const response = await this.context.request.post(authEndpoint("/auth/logout"), {
      headers: { Authorization: `Bearer ${this.apiAccessToken}` }
    });
    await recordApiResponse(this, response);
  }
);

Then(
  "the login response should match the expected JSON",
  async function (this: PageManager) {
    expect(this.apiResponseBody).toStrictEqual({
      data: {
        tokenType: "Bearer",
        accessToken: expect.stringMatching(/^[\w-]+\.[\w-]+\.[\w-]+$/),
        refreshToken: expect.stringMatching(/^[\w-]+\.[\w-]+\.[\w-]+$/),
        expiresIn: 3600,
        user: {
          id: expect.any(Number),
          email: environment.qaAutomationLabsDemoEmail,
          name: expect.any(String),
          role: expect.any(String)
        }
      },
      meta: {
        requestId: expect.stringMatching(/^req_/),
        responseTimeMs: expect.any(Number),
        timestamp: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
        apiVersion: "1.0.0"
      }
    });
  }
);

Then(
  "the refresh response should include a new access token",
  async function (this: PageManager) {
    expect(responseData(this)?.accessToken).toBeTruthy();
    expect(this.apiAccessToken).toBeTruthy();
  }
);

Then(
  "the current-user response should identify the demo account",
  async function (this: PageManager) {
    expect(responseData(this)?.email).toBe(environment.qaAutomationLabsDemoEmail);
  }
);
