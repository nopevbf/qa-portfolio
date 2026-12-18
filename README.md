# QA Portfolio — Firman Aji Prasetyo

**Version:** `0.2.0` ([Changelog](CHANGELOG.md)) · **Author:** Firman Aji Prasetyo ([LinkedIn](https://www.linkedin.com/in/nopevbf) · [GitHub](https://github.com/nopevbf))

Manual testing, UI/API/performance automation, and LLM evaluation work. Every test, report, and script runs against public demo targets (`Demoblaze`, `SauceDemo`, `JSONPlaceholder`) with synthetic inputs—no employer code, internal staging URLs, real customer data, or private credentials are included.

## Layout

```text
qa-portfolio/
├── README.md
├── CHANGELOG.md
├── VERSION
├── manual-testing/
│   ├── test-plans/
│   ├── test-cases/
│   ├── bug-reports/
│   └── test-summary-reports/
├── automation/
│   ├── selenium/
│   └── playwright/
├── api-testing/
│   └── postman/
├── performance-testing/
│   └── jmeter/
├── ai-testing/
│   ├── evaluation-scenarios/
│   └── evaluation-results/
├── .github/
│   └── workflows/
├── graphify-out/
└── evidence/
```

## What's Inside

### Manual Testing
- **Test Plans:**
  - [`TestPlan_Demoblaze_ECommerce.md`](manual-testing/test-plans/TestPlan_Demoblaze_ECommerce.md) — Scope, ISTQB techniques (EP, BVA, state transition, error guessing), and exit criteria for Demoblaze.
  - [`TestPlan_DepositRefund_MultiRole_Sanitized.md`](manual-testing/test-plans/TestPlan_DepositRefund_MultiRole_Sanitized.md) — Anonymized multi-role E2E case study covering sequential deposit-refund workflows across Front Office, Housekeeping, Technical, and Finance roles.
- **Test Cases:**
  - [`Test_Case_Demoblaze_Checkout_ISTQB.md`](manual-testing/test-cases/Test_Case_Demoblaze_Checkout_ISTQB.md) — 8 checkout, cart, and pagination cases in ISTQB format.
  - [`TestCase_Camera.md`](manual-testing/test-cases/TestCase_Camera.md) — 36 test cases covering resolution/zoom sync and auto-illumination ([PDF](manual-testing/test-cases/Testcase%20[Camera].pdf) & Excel included).
- **Bug Reports:** [`BugReport_OnlineStore.md`](manual-testing/bug-reports/BugReport_OnlineStore.md) — 16 bugs logged on Demoblaze (1 Critical, 10 Major/High, 5 Minor/Medium) with [PDF export](manual-testing/bug-reports/Bug%20Tracking%20[Online%20Store].pdf) and visual proof in [`evidence/bug-reports/`](evidence/README.md).
- **Summary Report:** [`TestSummaryReport_Demoblaze_v1.md`](manual-testing/test-summary-reports/TestSummaryReport_Demoblaze_v1.md) — Defect breakdown by severity and module, exit-criteria check, and a No-Go call due to empty-cart checkout (`BUG-014`).

### Automation
- **Playwright (TypeScript):** [`automation/playwright/`](automation/playwright/README.md) — 5 Chromium E2E tests (SauceDemo login/checkout + Demoblaze smoke checks) plus a sequential fail-fast scenario runner (`run-scenarios.js` + `scenarios.json`).
- **Selenium (Java 11+ / Maven / JUnit 5):** [`automation/selenium/`](automation/selenium/README.md) — 3 headless Chrome POM tests covering SauceDemo authentication flows.

### API & Performance
- **Postman / Newman:** [`api-testing/postman/`](api-testing/postman/README.md) — 5-request CRUD + negative `404` collection against JSONPlaceholder with 10 status, schema, and latency assertions.
- **JMeter:** [`performance-testing/jmeter/`](performance-testing/jmeter/README.md) — 10-VU load plan (`jsonplaceholder-load-test.jmx`) capped for polite demo-server execution, checking HTTP 200 and a `2000ms` latency ceiling.

### AI & LLM Testing
- **Scenarios:** [`llm-rlhf-sxs-scenarios.md`](ai-testing/evaluation-scenarios/llm-rlhf-sxs-scenarios.md) — 10 synthetic prompts testing instruction following, hallucination control, Indonesian domain phrasing, prompt injection resistance, and multimodal grounding.
- **Results:** [`llm-sxs-evaluation-report.md`](ai-testing/evaluation-results/llm-sxs-evaluation-report.md) & [`evaluation-scores.csv`](ai-testing/evaluation-results/evaluation-scores.csv) — Side-by-side scorecard comparing Baseline vs. Candidate models with failure notes.

### CI/CD & Repo Graph
- [`qa-automation-ci.yml`](.github/workflows/qa-automation-ci.yml) — Runs Newman API tests and Playwright Chromium E2E tests on push/PR and archives the Playwright HTML report.
- [`ai-pr-review.yml`](.github/workflows/ai-pr-review.yml) — Posts an ISTQB-oriented PR review comment via Gemini API when `GEMINI_API_KEY` is configured in repo secrets.
- [`GRAPH_REPORT.md`](graphify-out/GRAPH_REPORT.md) — Structural knowledge graph of repository files, code imports, and cross-document links (`graphify-out/graph.json`).

## Other QA Repositories

| Repo | Focus | Stack |
|---|---|---|
| [Dparagon-Back-Deposit-Playwright](https://github.com/nopevbf/Dparagon-Back-Deposit-Playwright) | Multi-Role E2E Automation | TypeScript, Playwright |
| [Playwright-Tutorial-Indo](https://github.com/nopevbf/Playwright-Tutorial-Indo) | Web UI Automation | TypeScript, Playwright |
| [Selenium-UI-Testing-Java](https://github.com/nopevbf/Selenium-UI-Testing-Java) | Web UI Automation | Java, Selenium, Maven |
| [Robotframework-Basic](https://github.com/nopevbf/Robotframework-Basic) | Keyword-Driven Tests | Python, Robot Framework |
| [android-automation](https://github.com/nopevbf/android-automation) | Mobile Automation | Appium |
| [Quality-Assurance-SkillTest](https://github.com/nopevbf/Quality-Assurance-SkillTest) | QA Assessment | Java, Manual Test Cases |

## Run Locally

```bash
# API tests (Postman / Newman)
npx --yes newman run api-testing/postman/jsonplaceholder-demo-api.postman_collection.json \
  -e api-testing/postman/demo-api.postman_environment.json

# Playwright E2E (parallel or sequential fail-fast scenario)
cd automation/playwright && npm install && npx playwright install chromium
npm test
npm run test:scenario full

# Selenium (Java 11+)
cd automation/selenium && mvn test

# JMeter (non-GUI CLI)
jmeter -n -t performance-testing/jmeter/jsonplaceholder-load-test.jmx \
  -l performance-testing/jmeter/results.jtl -e -o performance-testing/jmeter/html-report
```
