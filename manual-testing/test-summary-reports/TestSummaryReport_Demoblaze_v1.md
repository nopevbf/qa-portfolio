# Test Summary Report — Demoblaze Online Store (Cycle 1)

**Report ID:** TSR-DEMO-001  
**Author:** Firman Aji Prasetyo (Software QA Engineer)  
**Target System:** Demoblaze E-Commerce Demo (`https://www.demoblaze.com`)  
**Testing Type:** Manual Functional, Exploratory, UI/UX, and Validation Testing  
**Standard:** ISTQB CTFL v4.0  
**Report Date:** 2026-12-18

---

## 1. Executive Summary

Manual functional and exploratory testing was conducted across the Demoblaze demo online store covering Navigation, Contact Form, Product Catalog, Pagination, Cart, and Checkout/Payment flows. A total of **16 defects** were discovered and documented with full reproduction steps and visual evidence (`evidence/bug-reports/`).

**Release Recommendation:** **NO-GO (Hold Release)**  
**Rationale:** 1 Critical defect (`BUG-014`: checkout allowed on an empty cart) and 10 Major/High defects (including unvalidated credit card inputs, unauthenticated checkout, off-by-one confirmation month, and broken category pagination) violate release exit criteria.

---

## 2. Defect Distribution Summary

### By Severity & Priority

| Severity | Priority | Count | Defect IDs | Share |
|---|---|---|---|---|
| **Critical** | Critical | 1 | `BUG-014` | 6.3% |
| **Major** | High | 10 | `BUG-001`, `BUG-002`, `BUG-003`, `BUG-004`, `BUG-006`, `BUG-008`, `BUG-009`, `BUG-013`, `BUG-015`, `BUG-016` | 62.5% |
| **Minor** | Medium | 5 | `BUG-005`, `BUG-007`, `BUG-010`, `BUG-011`, `BUG-012` | 31.2% |
| **Total** | — | **16** | `BUG-001` – `BUG-016` | **100%** |

### By Functional Module

| Module | Defects Found | Key Risk / Finding |
|---|---|---|
| **Checkout & Payment** | 8 | Empty-cart checkout (`BUG-014`), alphabetic/overflow card input (`BUG-004`, `BUG-006`), guest checkout (`BUG-008`), wrong confirmation month (`BUG-009`), missing order history (`BUG-016`), unclear input hints (`BUG-005`, `BUG-007`). |
| **Catalog & Pagination** | 3 | Missing product after `Next` → `Previous` (`BUG-003`), category filter reset on `Next` (`BUG-013`), missing active category highlight (`BUG-012`). |
| **Layout / UI** | 2 | Broken/uneven footer alignment on Product Detail (`BUG-010`) and Cart (`BUG-011`). |
| **Navbar** | 1 | Non-functional `Welcome {username}` clickable link (`BUG-001`). |
| **Contact Form** | 1 | Empty form accepted with success alert (`BUG-002`). |
| **Shopping Cart** | 1 | Rapid clicks duplicate items without quantity merge (`BUG-015`). |

---

## 3. Exit Criteria Evaluation

| Criterion | Target | Actual | Status |
|---|---|---|---|
| Planned test scenarios executed | 100% | 100% | Met |
| Open Critical defects | 0 | 1 (`BUG-014`) | **Not Met** |
| Open Major/High defects | 0 | 10 | **Not Met** |
| Visual evidence attached for all defects | 100% | 100% (16/16 files) | Met |

---

## 4. Key Recommendations for Engineering

1. **Enforce Checkout Guards (Priority 0):** Block `Place Order` when `cart.length === 0` (`BUG-014`) and enforce authentication checks (`BUG-008`).
2. **Harden Payment Form Validation (Priority 1):** Restrict Credit Card to 13–19 numeric digits (`BUG-004`, `BUG-006`), constrain Month to `01–12` (`BUG-007`), and fix the zero-indexed month bug (`getMonth() + 1`) in the confirmation modal (`BUG-009`).
3. **Stabilize Pagination & Cart State (Priority 1):** Preserve active category state across pagination (`BUG-003`, `BUG-013`) and debounce `Add to cart` / merge duplicate item quantities (`BUG-015`).

---

## 5. Linked Artifacts

- [Test Plan — Demoblaze E-Commerce](../test-plans/TestPlan_Demoblaze_ECommerce.md)
- [Test Cases — Demoblaze Checkout (ISTQB)](../test-cases/Test_Case_Demoblaze_Checkout_ISTQB.md)
- [Bug Reports — Online Store (16 Bugs)](../bug-reports/BugReport_OnlineStore.md)
- [Bug Visual Evidence Index](../../evidence/README.md)
