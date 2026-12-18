# Test Summary Report — Demoblaze Online Store (Cycle 1)

**ID:** TSR-DEMO-001 · **Author:** Firman Aji Prasetyo · **Date:** 2026-12-18  
**Target:** `https://www.demoblaze.com` · **Scope:** Manual Functional, Exploratory & UI Testing

## Release Verdict: NO-GO

Manual testing across navigation, catalog, cart, contact form, and checkout surfaced **16 open defects**, including **1 Critical** blocker (`BUG-014`: checkout completes with an empty cart) and **10 Major/High** defects affecting payment validation, session checks, confirmation dates, and pagination state. Release exit criteria are not met.

## Defect Breakdown

### By Severity & Priority

| Severity | Priority | Count | Defect IDs | Share |
|---|---|---|---|---|
| Critical | Critical | 1 | `BUG-014` | 6.3% |
| Major | High | 10 | `BUG-001`, `BUG-002`, `BUG-003`, `BUG-004`, `BUG-006`, `BUG-008`, `BUG-009`, `BUG-013`, `BUG-015`, `BUG-016` | 62.5% |
| Minor | Medium | 5 | `BUG-005`, `BUG-007`, `BUG-010`, `BUG-011`, `BUG-012` | 31.2% |
| **Total** | — | **16** | `BUG-001` – `BUG-016` | **100%** |

### By Module

| Module | Count | Main Issues |
|---|---|---|
| Checkout & Payment | 8 | Empty-cart checkout (`BUG-014`), alphabetic & >30-digit card accepted (`BUG-004`, `BUG-006`), guest checkout allowed (`BUG-008`), confirmation month off by 1 (`BUG-009`), no order history (`BUG-016`), missing card/month input hints (`BUG-005`, `BUG-007`). |
| Catalog & Pagination | 3 | `Samsung Galaxy S6` missing after `Next` → `Previous` (`BUG-003`), `Next` drops active category filter (`BUG-013`), no active category highlight (`BUG-012`). |
| Layout / UI | 2 | Misaligned footer with blank whitespace on Product Detail (`BUG-010`) and Cart (`BUG-011`). |
| Navbar | 1 | Clicking `Welcome {username}` does nothing (`BUG-001`). |
| Contact Form | 1 | Empty form submits and shows a success alert (`BUG-002`). |
| Cart | 1 | Repeated clicks on `Add to cart` insert duplicate rows instead of merging quantity (`BUG-015`). |

## Exit Criteria Check

| Criterion | Target | Observed | Result |
|---|---|---|---|
| Planned scenarios executed | 100% | 100% | Pass |
| Open Critical defects | 0 | 1 (`BUG-014`) | **Fail** |
| Open Major/High defects | 0 | 10 | **Fail** |
| Defects backed by visual evidence | 100% | 16/16 | Pass |

## Fix Priorities

1. **Block invalid checkouts first:** Disable `Place Order` when the cart is empty (`BUG-014`) and require an authenticated session (`BUG-008`).
2. **Fix payment validation and date math:** Restrict credit card input to 13–19 digits (`BUG-004`, `BUG-006`), validate Month as `01–12` (`BUG-007`), and fix the zero-indexed `Date.getMonth()` bug (`+ 1`) in the receipt modal (`BUG-009`).
3. **Preserve catalog & cart state:** Keep the selected category active across pagination (`BUG-003`, `BUG-013`) and debounce `Add to cart` / aggregate item quantity (`BUG-015`).

## References

- [Test Plan](../test-plans/TestPlan_Demoblaze_ECommerce.md)
- [Checkout Test Cases (ISTQB)](../test-cases/Test_Case_Demoblaze_Checkout_ISTQB.md)
- [Full Bug Report (16 Defects)](../bug-reports/BugReport_OnlineStore.md)
- [Evidence Index](../../evidence/README.md)
