# Test Plan — Demoblaze Online Store

**ID:** TP-DEMO-001 · **Version:** 1.0 · **Author:** Firman Aji Prasetyo · **Updated:** 2026-12-18  
**Target:** `https://www.demoblaze.com` (public demo store) · **Standard:** ISTQB CTFL v4.0

All accounts, names, and payment strings in this plan are synthetic. No private code, real PII, or internal credentials are used.

## Goal

Check whether Demoblaze's core shopping flows—browsing categories, paginating products, managing cart items, submitting the contact form, and completing checkout—handle both normal usage and invalid inputs without silent failures or broken state.

## Scope

**Tested**
- Navbar and post-login UI (`Welcome {username}` behavior, guest vs. authenticated checkout).
- Category filtering (`Phones`, `Laptops`, `Monitors`) and `Next` / `Previous` pagination state.
- Cart additions, rapid repeated clicks, and empty-cart checkout guards.
- Checkout modal validation (credit card format/length, month input format, confirmation date accuracy).
- Contact modal validation and footer layout on Product Detail and Cart pages.

**Excluded**
- Live payment gateway settlement (checkout is simulated client-side).
- High-concurrency stress or security penetration testing against third-party demo hosting.

## Test Design Techniques

| Technique | Where It's Applied |
|---|---|
| **Equivalence Partitioning** | Numeric vs. alphabetic strings in the Credit Card field; filled vs. empty Contact/Checkout forms. |
| **Boundary Value Analysis** | Cart with `0` items vs. `1+` items; Credit Card length at `0`, `13–19`, and `>30` digits. |
| **State Transition** | Guest vs. logged-in checkout path; category filter state across `Next` → `Previous` clicks. |
| **Error Guessing** | Rapid multi-click on `Add to cart`, clicking `Welcome {username}`, checking confirmation date against system calendar. |
| **Risk-Based Priority** | Checkout guards, payment field validation, and cart integrity tested first. |

## Environment & Test Data

- **Browsers:** Chrome (stable) and Playwright Chromium headless on Windows 11 x64.
- **Synthetic Inputs:** Demo account `qa_demo_user_01`, dummy card strings (`4111111111111111`, `ABCDEF`, 35-digit overflow), name `Test Buyer`, city `Yogyakarta`.

## Entry & Exit Criteria

- **Entry:** Target URL returns HTTP 200; test cases and screenshot/GIF capture tools are ready.
- **Exit:** 100% of planned high-priority cases executed; every defect logged with repro steps and evidence; **0 Critical** open defects required for a Go recommendation.

## Related Artifacts

- Test Cases: [`Test_Case_Demoblaze_Checkout_ISTQB.md`](../test-cases/Test_Case_Demoblaze_Checkout_ISTQB.md)
- Bug Reports: [`BugReport_OnlineStore.md`](../bug-reports/BugReport_OnlineStore.md)
- Summary Report: [`TestSummaryReport_Demoblaze_v1.md`](../test-summary-reports/TestSummaryReport_Demoblaze_v1.md)
- Visual Evidence: [`evidence/README.md`](../../evidence/README.md)
