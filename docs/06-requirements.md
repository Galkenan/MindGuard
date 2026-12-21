# Testable MVP requirements

Draft v0.1. All acceptance tests operate on synthetic or permitted de-identified data; none have been implemented or run.

| ID | Priority | Requirement | Acceptance check |
|---|---|---|---|
| R01 | Must | Fixed patient, clinician, researcher/admin roles | Patient cannot access another patient's record; clinician access needs assignment and consent |
| R02 | Must | Record versioned consent and withdrawal | Revocation disables future ingestion and clinician access in demo; retention handling audited |
| R03 | Must | Import one documented CSV schema | Valid rows accepted; malformed rows reported, duplicate IDs do not duplicate totals |
| R04 | Must | Represent missingness and quality | Null steps differ from measured zero; stale input displays last sync |
| R05 | Must | Daily voluntary mood/energy check-in | Valid ordinal values stored; skipped question remains unknown |
| R06 | Must | Configured prescribed schedule and reminder | One reminder per local occurrence, confirmation optional; no dosage suggestions |
| R07 | Must | Personal baseline with eligibility rules | Historical data only, insufficient reference data returns ineligible |
| R08 | Must | Compute and explain sustained change | Same inputs/version reproduce score and contributing observations |
| R09 | Must | Route change observations to mock review queue | Idempotent generation; repeated sync cannot create duplicate item |
| R10 | Must | Clinician review lifecycle | Assigned clinician can acknowledge and resolve item; other users rejected |
| R11 | Must | Patient and clinician summaries | Values match underlying features; missingness explicitly shown |
| R12 | Must | Separate explicit help request | Request reaches simulated queue regardless of score or data availability; UI states no real monitoring |
| R13 | Must | Research comparison workflow | Reproducible run with participant/time split and per-model metrics |
| R14 | Must | Audit access and review actions | Unauthorized access rejected and logged without clinical text |
| R15 | Should | One device adapter | User can revoke permission; import indicates source and last sync |
| R16 | Should | Clinician-approved supportive resources | Only curated static content; no diagnosis or prescription |
| R17 | Later | Multiple vendors, NLP and clinical pilot | Separate ethics, safety, feasibility and access review |

## Quality requirements (proposed demo targets)
- Q1: at least 95% of daily scoring calls complete within 1 second on a recorded local test machine (1,000 synthetic daily histories; report p95).
- Q2: 100% of evaluation fixtures preserve zero vs missing and avoid future leakage.
- Q3: all role/assignment/consent negative tests pass.
- Q4: every generated review item links to observation or explicit request and records timestamps and model version where relevant.
- Q5: report alert rate, coverage/abstention and detection metrics; thresholds locked before test. Statistical improvement is a hypothesis, not a delivery requirement.
- Q6: accessible responsive demo; keyboard navigation, contrast and clear text; language choice pending.

## Exclusions
No actual medication dispensing, verification of ingestion, patient diagnosis, emergency detection guarantees, real-person notification, crisis classification, clinical deployment, raw location or message logs. No patient data in Git.

## Traceability
R03–R04 support FE1; R07–R09 and R13 support FE2; R01–R02, R10–R12, R14 support FE3. Detailed workflow: [07](07-detailed-design.md).
