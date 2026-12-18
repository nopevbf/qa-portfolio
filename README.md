# QA Engineering & AI Evaluation Portfolio — Firman Aji Prasetyo

Centralized Quality Assurance & AI Evaluation portfolio showcasing **Manual Testing (ISTQB)**, **UI Test Automation (Playwright & Selenium)**, **API Testing (Postman/Newman)**, **Performance Testing (JMeter)**, **AI/LLM Evaluation (RLHF & Safety)**, and **CI/CD Quality Gates (GitHub Actions)**.

- **Author:** Firman Aji Prasetyo — Software QA Engineer | AI Trainer (RLHF & Multimodal Evaluator)
- **LinkedIn:** [linkedin.com/in/nopevbf](https://www.linkedin.com/in/nopevbf)
- **GitHub:** [github.com/nopevbf](https://github.com/nopevbf)

> **Confidentiality & Data Policy:** Seluruh artefak dalam portfolio ini menggunakan **aplikasi demo publik** (`Demoblaze`, `SauceDemo`, `JSONPlaceholder`) dan **synthetic data**. Tidak ada source code perusahaan, credential internal, informasi customer, ataupun dokumentasi internal yang bersifat confidential.

---

## Repository Structure

```text
qa-portfolio/
├── README.md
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
└── evidence/
```

---

## Portfolio Artifacts

### 1. Manual Testing (ISTQB-Aligned)
- **Test Plans:** [Demoblaze E-Commerce Test Plan](manual-testing/test-plans/TestPlan_Demoblaze_ECommerce.md) — Scope, ISTQB design techniques (EP, BVA, State Transition, Error Guessing), entry/exit criteria.
- **Test Cases:**
  - [Demoblaze Cart & Checkout (ISTQB Format)](manual-testing/test-cases/Test_Case_Demoblaze_Checkout_ISTQB.md) — 8 structured ISTQB functional & UI test cases.
  - [Camera Feature Test Cases](manual-testing/test-cases/TestCase_Camera.md) — 36 test cases (Functional + Complete Test Coverage), with original [PDF](manual-testing/test-cases/Testcase%20[Camera].pdf) and Excel workbook.
- **Bug Reports:** [Demoblaze Online Store Bug Report](manual-testing/bug-reports/BugReport_OnlineStore.md) — 16 documented defects (`1 Critical`, `10 Major/High`, `5 Minor/Medium`) with [PDF export](manual-testing/bug-reports/Bug%20Tracking%20[Online%20Store].pdf) and visual evidence.
- **Test Summary Reports:** [Demoblaze Cycle 1 Test Summary Report](manual-testing/test-summary-reports/TestSummaryReport_Demoblaze_v1.md) — Severity/module breakdown, exit criteria check, and No-Go release recommendation.

### 2. UI Automation
- **Playwright (TypeScript + POM):** [`automation/playwright/`](automation/playwright/README.md) — E2E checkout & authentication tests on SauceDemo + catalog smoke tests on Demoblaze.
- **Selenium (Java 11+ + Maven + JUnit 5 + POM):** [`automation/selenium/`](automation/selenium/README.md) — Headless Chrome POM tests on SauceDemo.

### 3. API Testing
- **Postman & Newman:** [`api-testing/postman/`](api-testing/postman/README.md) — Postman Collection v2.1 + Environment targeting JSONPlaceholder (`GET`, `POST`, `PUT`, `DELETE`, negative `404`, schema & latency SLA assertions).

### 4. Performance Testing
- **Apache JMeter:** [`performance-testing/jmeter/`](performance-testing/jmeter/README.md) — Polite portfolio-scale load test plan (`jsonplaceholder-load-test.jmx`) with HTTP status & duration SLA assertions.

### 5. AI & LLM Testing (RLHF, Safety & Multimodal)
- **Evaluation Scenarios:** [LLM RLHF & Multimodal SxS Rubric](ai-testing/evaluation-scenarios/llm-rlhf-sxs-scenarios.md) — 10 synthetic evaluation scenarios covering Instruction Following, Hallucination Detection, Indonesian Domain Nuance, Prompt Injection Safety, and Multimodal Grounding.
- **Evaluation Results:** [Synthetic SxS Evaluation Report](ai-testing/evaluation-results/llm-sxs-evaluation-report.md) & [Scorecard CSV](ai-testing/evaluation-results/evaluation-scores.csv).

### 6. CI/CD Workflows
- [QA Automation CI](.github/workflows/qa-automation-ci.yml) — Automated Newman API + Playwright Chromium E2E pipeline with HTML report artifacts.
- [AI PR Review (ISTQB-Based)](.github/workflows/ai-pr-review.yml) — Automated pull-request quality gate powered by Gemini API (uses GitHub Secrets, zero hardcoded keys).

### 7. Visual Evidence
- [Evidence Index](evidence/README.md) — 16 screenshots & GIFs (`evidence/bug-reports/1.png` – `16.png`) mapped directly to `BUG-001` – `BUG-016`.

---

## Related QA & Engineering Repositories

| Project / Repo | Focus Area | Tech Stack |
|---|---|---|
| [Playwright-Tutorial-Indo](https://github.com/nopevbf/Playwright-Tutorial-Indo) | Web UI Automation | TypeScript, Playwright |
| [Selenium-UI-Testing-Java](https://github.com/nopevbf/Selenium-UI-Testing-Java) | Web UI Automation | Java, Selenium, Maven |
| [Robotframework-Basic](https://github.com/nopevbf/Robotframework-Basic) | Keyword-Driven Automation | Python, Robot Framework |
| [android-automation](https://github.com/nopevbf/android-automation) | Mobile Automation | Appium / Mobile Testing |
| [Quality-Assurance-SkillTest](https://github.com/nopevbf/Quality-Assurance-SkillTest) | QA Skill Assessment | Java, Test Cases |

---

## Quick Run Commands

```bash
# 1. Run API Tests (Postman / Newman)
npx newman run api-testing/postman/jsonplaceholder-demo-api.postman_collection.json \
  -e api-testing/postman/demo-api.postman_environment.json

# 2. Run Playwright E2E Tests
cd automation/playwright && npm install && npx playwright install chromium && npm test

# 3. Run Selenium Java Tests
cd automation/selenium && mvn test

# 4. Run JMeter Load Test (CLI)
jmeter -n -t performance-testing/jmeter/jsonplaceholder-load-test.jmx \
  -l performance-testing/jmeter/results.jtl -e -o performance-testing/jmeter/html-report
```
