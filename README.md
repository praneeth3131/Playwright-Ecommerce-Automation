# Playwright Ecommerce Automation

A TypeScript Playwright framework for testing the SauceDemo ecommerce application with Page Object Model, fixtures, JSON test data, cross-browser projects, retries, screenshots, traces, video, and HTML reports.

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npm test
npm run test:headed
npm run test:debug
npm run typecheck
npm run report
```

The configured projects are `chromium`, `firefox`, and `edge`. Use `--project=edge` when Microsoft Edge is installed locally. CI runs Chromium and Firefox on Ubuntu-hosted runners.

Failed tests automatically retain screenshots, traces, and videos under `test-results/`. The HTML report is generated under `playwright-report/`.
