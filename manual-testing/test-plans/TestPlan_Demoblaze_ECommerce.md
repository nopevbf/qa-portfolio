# Test Plan — Demoblaze E-Commerce Demo Web Application

**Document ID:** TP-DEMO-001  
**Version:** 1.0  
**Author:** Firman Aji Prasetyo (Software QA Engineer)  
**Target Application:** Demoblaze Online Store (`https://www.demoblaze.com`) — Public Demo E-Commerce  
**Testing Standard:** ISTQB Foundation Level (CTFL v4.0)  
**Last Updated:** 2026-12-18

> **Data & Confidentiality Policy:** This test plan targets a public demo application using 100% synthetic test data. No proprietary source code, real customer PII, or internal company credentials are used.

---

## 1. Objectives

Validate core user journeys on the Demoblaze online store—product discovery, category filtering, pagination, cart management, contact form submission, and checkout/payment validation—to identify functional defects, UI/UX regressions, and input validation gaps prior to release.

## 2. Scope

### In Scope
- **Navigation & Authentication UI:** Navbar links, post-login state (`Welcome {username}`), session enforcement on checkout.
- **Product Catalog & Filtering:** Category filters (Phones, Laptops, Monitors), pagination (`Next` / `Previous`), product detail pages.
- **Shopping Cart:** Adding items, duplicate rapid-click handling, cart total calculation, item deletion.
- **Checkout & Payment Form:** Mandatory field validation, credit card format/length validation, month/year format validation, order confirmation modal, empty-cart guard.
- **Contact Form & Layout:** Empty form validation, footer alignment across pages.

### Out of Scope
- Real payment gateway settlement (demo app simulates checkout client-side).
- Penetration testing / production load stress testing on third-party public demo infrastructure.

## 3. Test Approach & ISTQB Design Techniques

| Technique | Application in This Cycle |
|---|---|
| **Equivalence Partitioning (EP)** | Valid vs. invalid Credit Card input (numeric vs. alphabetic), valid vs. empty Contact/Checkout forms. |
| **Boundary Value Analysis (BVA)** | Credit Card length boundaries (0 digits, 13–19 digits standard, >30 digits overflow), empty cart (0 items) vs. 1+ items. |
| **State Transition Testing** | Guest vs. Logged-in checkout flow; Category filter state across `Next` → `Previous` pagination transitions. |
| **Error Guessing & Exploratory Testing** | Rapid double-clicks on `Add to cart`, checkout with empty cart, clicking `Welcome {username}`, checking date/month accuracy in confirmation modal. |
| **Risk-Based Testing** | Prioritizing Checkout, Payment Validation, and Cart Integrity as Critical/High risk areas. |

## 4. Test Environment & Synthetic Data

- **Browser:** Google Chrome (Latest Stable), Chromium headless (Playwright)
- **OS:** Windows 11 (64-bit)
- **Test Data Policy:** Synthetic accounts (`qa_demo_user_01`), dummy payment inputs (non-Luhn synthetic strings like `4111111111111111` or `ABCDEF` for negative tests), synthetic names (`Test Buyer`), and dummy cities (`Yogyakarta`).

## 5. Entry & Exit Criteria

### Entry Criteria
- Demo application (`https://www.demoblaze.com`) is reachable (HTTP 200).
- Test cases and exploratory charter are finalized and reviewed.
- Evidence capture tools (screenshot & GIF recorder) are ready.

### Exit Criteria
- 100% of planned high-priority test cases executed.
- All discovered defects logged with reproduction steps, severity/priority, and visual evidence in `manual-testing/bug-reports/` and `evidence/bug-reports/`.
- Zero **Critical** open defects for a "Go" release recommendation (currently **No-Go** due to `BUG-014`).

## 6. Deliverables

- **Test Cases:** `manual-testing/test-cases/Test_Case_Demoblaze_Checkout_ISTQB.md`
- **Bug Reports:** `manual-testing/bug-reports/BugReport_OnlineStore.md` (16 defects logged)
- **Test Summary Report:** `manual-testing/test-summary-reports/TestSummaryReport_Demoblaze_v1.md`
- **Visual Evidence:** `evidence/bug-reports/` (`1.png` – `16.png`, including `.gif` recordings)
