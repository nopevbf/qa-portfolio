# Playwright Automation (TypeScript + POM)

UI tests for public demo apps using Page Object Model and a sequential fail-fast scenario runner (`run-scenarios.js` + `scenarios.json`):

- **SauceDemo** (`https://www.saucedemo.com`) — Valid login, locked-out account, invalid credentials, and synthetic checkout.
- **Demoblaze** (`https://www.demoblaze.com`) — Catalog render and `Monitors` category filter smoke checks.

## Run Tests

```bash
cd automation/playwright
npm install
npx playwright install chromium

# Full suite (parallel)
npm test

# Sequential fail-fast scenario runner
npm run test:scenario full
npm run test:scenario checkout -- --headed
```

## HTML Report

```bash
npm run report
```
