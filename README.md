# Cypress E2E Testing Demo

This repository shows how to add Stark accessibility scans to a Cypress test suite, using [`@stark-lab-inc/cypress`](https://www.npmjs.com/package/@stark-lab-inc/cypress).

## Add Stark to your own project

1. Install the package from the public npm registry. You don't need an access token or any registry configuration:

   ```bash
   npm install --save-dev @stark-lab-inc/cypress
   ```

2. Import it in your [support file](cypress/support/e2e.js) to add the `cy.starkScan()` command:

   ```javascript
   import "@stark-lab-inc/cypress";
   ```

3. If you use TypeScript, add `@stark-lab-inc/cypress` to `types` in your [`tsconfig.json`](tsconfig.json).

4. Call `cy.starkScan()` [from your tests](cypress/e2e/spec.cy.ts), after visiting the page you want to scan:

   ```typescript
   it("is accessible", () => {
     cy.visit("https://example.com/");
     cy.starkScan().then((results) => {
       expect(results.failed).to.equal(0);
     });
   });
   ```

Moving from `@stark-ci/cypress`? Follow the [migration steps](https://www.npmjs.com/package/@stark-lab-inc/cypress#migrating-from-stark-cicypress).

## Run this demo

You need Node.js 24 or later.

1. Clone the repository:

   ```bash
   git clone https://github.com/stark-projects-demos/e2e-testing-cypress.git
   cd e2e-testing-cypress
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Optional: to send results to Stark, copy `.env.example` to `.env` and set `STARK_PROJECT_TOKEN` to your project's token, which you can find in your project in the Stark web app. Without a token, the test that sends results is skipped.

4. Run the tests:

   ```bash
   npm test
   ```

   Or open them in the Cypress app with `npx cypress open`.

### Cypress version

This demo uses Cypress 15. `@stark-lab-inc/cypress` 3.2.0 doesn't work with Cypress 16, which removed the `Cypress.env()` API that the package uses. For the same reason, don't set `allowCypressEnv: false` in your Cypress configuration. Cypress 15 prints a warning about this setting when it starts; you can ignore it.

## What the tests show

The tests in [`cypress/e2e/spec.cy.ts`](cypress/e2e/spec.cy.ts) scan the [TeamSync demo page](https://www.getstark.co/demos/teamsync/), which has known accessibility issues. They show how to:

- **Scan a whole page** against a WCAG version and conformance level (`wcagVersion`, `conformanceLevel`), then check the number of failures, the Stark Score and the results for one WCAG guideline.
- **Scan part of a page** with `elementSelector` and `scanDepth`.
- **Focus on certain issues** with `severity` (`high`, `medium`, `low`) and `category` (such as `Accessible Names` or `Color & Contrast`). These filter the result counts, but not the Stark Score.
- **Send results to Stark** with `sendResults`, `name` and `token`. The page's URL is sent too, so Stark can group results by page. `"errorOnFailure"` fails the test if the upload fails; use `true` to ignore upload failures.

The limits in the tests are set just above the page's current number of issues, so they catch new ones. On your own site, lower them as you fix issues.

To send results from CI, store the token as a secret and expose it to the test step as the `STARK_PROJECT_TOKEN` environment variable.

See the [package documentation](https://www.npmjs.com/package/@stark-lab-inc/cypress) for what each option does and exactly what is sent to Stark.
