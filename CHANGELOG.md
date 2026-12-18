# Changelog

All notable changes to this project are documented here following [Semantic Versioning 2.0.0](https://semver.org/).

## [0.2.0] - 2026-12-18

### Added
- Add sequential fail-fast Playwright scenario orchestrator (`automation/playwright/run-scenarios.js` and `scenarios.json`) with `npm run test:scenario` CLI script.
- Add sanitized multi-role deposit-refund E2E test plan case study (`manual-testing/test-plans/TestPlan_DepositRefund_MultiRole_Sanitized.md`) using synthetic data and anonymized workflow diagrams.
- Add repository knowledge graph and structural report (`graphify-out/graph.json`, `graphify-out/GRAPH_REPORT.md`) mapping files, code imports, and cross-document references.
- Add `VERSION` and `CHANGELOG.md` for Semantic Versioning tracking.

### Changed
- Tighten documentation, Playwright/Selenium Page Objects, and AI PR Review workflow prompt to remove boilerplate and generic phrasing.
- Target Java 11+ in `automation/selenium/pom.xml` for broader local JDK compatibility.

## [0.1.0] - 2026-12-18

### Added
- Restructure portfolio into `manual-testing/`, `automation/`, `api-testing/`, `performance-testing/`, `ai-testing/`, `.github/workflows/`, and `evidence/`.
- Add Demoblaze ISTQB test plan, checkout test cases, and Cycle 1 test summary report.
- Add Playwright (TypeScript POM) and Selenium (Java Maven POM) suites targeting SauceDemo and Demoblaze.
- Add JSONPlaceholder Postman/Newman API collection and polite 10-VU JMeter load test plan.
- Add 10 synthetic AI/LLM RLHF & SxS evaluation scenarios, scorecard CSV, and benchmark report.
- Add GitHub Actions workflows for automated API/E2E CI and ISTQB-based AI PR reviews.
- Move 16 Demoblaze bug screenshots/GIFs into `evidence/bug-reports/` with an indexed `evidence/README.md`.
