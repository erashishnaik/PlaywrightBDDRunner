# Playwright BDD - Automation Exercise

The Gherkin suite is the single source of truth for the 26 UI test cases listed
on [Automation Exercise](https://www.automationexercise.com/test_cases). Each
scenario step is bound to an action or assertion; there is no parallel set of
standalone Playwright specs.

## Run

Requirements: Node.js 20+ and npm.

```powershell
npm ci
npx playwright install firefox
npm test
```

`npm test` and `npm run test:automation-exercise` both generate and run the
Automation Exercise BDD scenarios. To run a smaller smoke selection:

```powershell
npm run test:bdd:smoke
npm run typecheck
npm run build
```

BDD-generated Playwright specs live in `.features-gen/`; the HTML report is
written to `playwright-report/bdd/`. The source of truth remains the feature
files, not the generated output.

Set `AUTOMATION_EXERCISE_BASE_URL` to override the default site URL. `BROWSER`
accepts `chromium`, `firefox`, or `webkit`; `HEADLESS` defaults to `true`.

The QA Automation Labs API authentication scenarios run independently:

```powershell
npm run test:bdd:auth
```

They use `https://api.qaautomationlabs.com/v1` and the public demo account by
default. Set `QA_AUTOMATION_LABS_API_BASE_URL`,
`QA_AUTOMATION_LABS_DEMO_EMAIL`, and `QA_AUTOMATION_LABS_DEMO_PASSWORD` to
override those values.

## MySQL connection smoke test

The MySQL smoke test connects from Playwright's Node.js test runner; it does not
connect from browser-page code. Ensure the database and tables are created by
running `demo_shop_setup.sql`, then add the following settings to your local
`.env` file:

```dotenv
MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_USER=your_mysql_user
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=demo_shop
```

Run the connection check with:

```powershell
npm run test:mysql
```

The test connects to MySQL and verifies it can read the seeded customer row.

The GitHub Actions workflow runs type-checking, the complete Playwright BDD
suite across the feature files, and this MySQL smoke test on pushes to `main`,
pull requests targeting `main`, and manual dispatches. It installs Firefox,
starts a temporary MySQL service, initializes it with `demo_shop_setup.sql`,
and uploads the JUnit results and BDD HTML report as workflow artifacts. The
MySQL smoke test still runs if the BDD suite fails. The workflow does not
deploy the application.

## Framework map

- `features/` — readable Gherkin features for the Automation Exercise UI and
  QA Automation Labs API.
- `step-definitions/` — maps individual feature actions and expectations to
  Playwright behavior.
- `src/pages/` — page objects encapsulating page-specific interactions and
  locators.
- `src/data/automationExerciseTestData.ts` — creates unique account and
  subscription data for each scenario.
- `support/pageManager.ts` — scenario-scoped page objects and test data.
- `support/bdd.ts` — creates an isolated browser context and world per scenario.
- `step-definitions/hooks.steps.ts` — viewport, test annotations, registered-user
  preconditions, cleanup, and failure screenshots.
- `playwright.bdd.config.ts` — feature discovery and Playwright runner settings.

## Interview walkthrough

1. Feature files express user-visible behavior in Gherkin.
2. Step definitions perform one described action or assertion at a time.
3. Page objects keep locators and page-specific behavior out of the features.
4. The custom world provides scenario-isolated browser state and shared test
   data.
5. Hooks set up tagged preconditions and clean up those temporary accounts.
