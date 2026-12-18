# Test Plan — Multi-Role Deposit Refund E2E Workflow (Sanitized Case Study)

**ID:** TP-DEPOSIT-002 · **Version:** 1.0 · **Author:** Firman Aji Prasetyo · **Updated:** 2026-12-18  
**Domain:** Property Management Back-Deposit Refund (Anonymized Architecture) · **Standard:** ISTQB CTFL v4.0

This case study documents the multi-role E2E test architecture and sequential scenario orchestration pattern used in hospitality deposit-refund automation. All property names, reservation codes, endpoints, and monetary values below are synthetic—no proprietary code, internal staging URLs, or real guest data are included.

## Workflow & Role Handoffs

```mermaid
flowchart LR
    FO1["Front Office: Reservation & Check-In"] --> FO2["Front Office: Check-Out & Refund Request"]
    FO2 --> HK1["Housekeeping: Room Inspection"]
    HK1 -->|All Good| TECH0["Technical: Verification (Rp 0)"]
    HK1 -->|Minor Damage| TECH1["Technical: Low Estimation (< Rp 500k)"]
    HK1 -->|Major Damage| TECH2["Technical: High Estimation (>= Rp 500k)"]
    TECH0 --> HK2["Housekeeping: Deposit Confirmation"]
    TECH1 --> HK2
    TECH2 --> HK2
    HK2 --> FO3["Front Office: Deposit & Sale Verification"]
    FO3 --> FA["Finance: Admin Check, Approval & Transfer Realization"]
```

## Sequential Regression Scenarios

Each scenario runs sequentially with fail-fast orchestration (`scenarios.json` + `run-scenarios.js`) because downstream roles depend on reservation state produced by upstream steps:

| Scenario | Branch Condition | Synthetic Damage Estimate | Expected Settlement Outcome |
|---|---|---|---|
| **Scenario 1 — Clean Room** | Housekeeping marks room condition as Good (0 defects) | `Rp 0` | Full deposit refund queued; resident charge = `Rp 0` |
| **Scenario 2 — Low Deduction** | Housekeeping uploads photo evidence of minor wear | `Rp 150,000` (`< Rp 500k` threshold) | Partial refund (`Deposit - Rp 150,000`); standard approval path |
| **Scenario 3 — High Deduction** | Housekeeping logs technical/inventory damage with photos | `Rp 650,000` (`>= Rp 500k` threshold) | Escalated nominal approval + resident extra-charge validation |

## Key QA Patterns Demonstrated

- **State Chaining Across Roles:** Upstream reservation creation persists synthetic IDs (`RSV-DEMO-001`) to a local fixture so Check-Out, Housekeeping, Technical, and Finance specs target the exact same transaction without hardcoded database IDs.
- **Boundary Value Testing on Thresholds:** Estimation logic is explicitly tested across `Rp 0`, below threshold (`< Rp 500k`), and above threshold (`>= Rp 500k`) because approval routing changes at the boundary.
- **Fail-Fast Orchestration:** If `login` or `reservation` fails, downstream steps are automatically marked `SKIPPED` to avoid cascading false failures and wasted CI minutes.
- **Environment Isolation:** Base URLs and role credentials are injected strictly via `.env` / CI secrets (never hardcoded in specs).
