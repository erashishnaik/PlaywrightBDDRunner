import "dotenv/config";

export type BrowserName = "chromium" | "firefox" | "webkit";

export const environment = {
  automationExerciseBaseUrl: process.env.AUTOMATION_EXERCISE_BASE_URL ?? "https://automationexercise.com",
  qaAutomationLabsApiBaseUrl:
    process.env.QA_AUTOMATION_LABS_API_BASE_URL ?? "https://api.qaautomationlabs.com/v1",
  qaAutomationLabsDemoEmail: process.env.QA_AUTOMATION_LABS_DEMO_EMAIL ?? "qa@demo.io",
  qaAutomationLabsDemoPassword: process.env.QA_AUTOMATION_LABS_DEMO_PASSWORD ?? "Password123",
  mysqlHost: process.env.MYSQL_HOST ?? "localhost",
  mysqlPort: Number(process.env.MYSQL_PORT ?? "3306"),
  mysqlUser: process.env.MYSQL_USER,
  mysqlPassword: process.env.MYSQL_PASSWORD,
  mysqlDatabase: process.env.MYSQL_DATABASE ?? "demo_shop",
  browser: (process.env.BROWSER ?? "firefox") as BrowserName,
  headless: (process.env.HEADLESS ?? "true") === "true"
};
