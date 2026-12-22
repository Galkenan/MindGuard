# Detailed design: behavioral change observation and clinician review

Draft v0.2. Scope: R07–R12 and R18–R25. This is a **simulated review workflow**, not a medical emergency service.

## Responsibilities
Ingestion validates data and consent; analytics evaluates eligible days; review service creates deduplicated items; clinician UI shows evidence; access service verifies assignment on every read/write. Explicit patient requests bypass score thresholds. All messages remain in the demo DB.

```mermaid
sequenceDiagram
  participant A as Data adapter
  participant F as Feature service
  participant M as Model
  participant Q as Review queue
  actor C as Demo clinician
  A->>F: Upsert daily aggregate
  F->>M: Features and data coverage
  alt insufficient or stale data
    M-->>F: Ineligible with reason
  else eligible
    M-->>F: Score and evidence
    F->>Q: Create or deduplicate sustained-change item
    C->>Q: View evidence and acknowledge
    C->>Q: Resolve with review outcome
  end
```

## State machine
```mermaid
stateDiagram-v2
  [*] --> OPEN
  OPEN --> ACKNOWLEDGED: assigned clinician
  ACKNOWLEDGED --> RESOLVED: review recorded
  OPEN --> CLOSED_CONSENT_REVOKED: consent withdrawn
  ACKNOWLEDGED --> CLOSED_CONSENT_REVOKED: consent withdrawn
  RESOLVED --> [*]
  CLOSED_CONSENT_REVOKED --> [*]
```

Review item types: OBSERVED_CHANGE, PATIENT_HELP_REQUEST, CONFIRMED_DISTRESS_EVENT (subject to consent and review policy). Data unavailable is a dashboard status, not a clinical alert. No hidden automatic resolution; on missing sync, show last update. No claim that no alert means no problem.

## API sketch
| Method | Contract |
|---|---|
| POST /v1/features/import | authorized demo ingestion; idempotency key, schema/units validation; report accepted/rejected rows |
| POST /v1/check-ins | current patient; validate ordinal scales and timestamp |
| POST /v1/help-requests | current patient; create demo item and clearly show it is not a real emergency channel |
| GET /v1/patients/{id}/summary | patient self or assigned consenting clinician only; date range and coverage |
| GET /v1/review-items | assigned clinician, status filter |
| POST /v1/review-items/{id}/acknowledge | authorized clinician, expected version, idempotency key |
| POST /v1/review-items/{id}/resolve | authorized clinician; resolution category and optional demo note |

Errors: 401 not authenticated, 403/404 inaccessible, 409 stale version/conflicting state, 422 invalid input. No PHI in error or log. Use transactions for state and audit events; unique key on observation subject/date/model version and alert-window identity; store idempotency key scoped to actor and operation along with request hash. Reused key with different payload returns conflict.

## Example (synthetic)
Reference observed daily activity: 7,500 steps. New valid days: 2,200, 1,850 and missing. If sufficient persistence and coverage criteria are met, create an OBSERVED_CHANGE item showing dates, measurement source, reference, coverage and explanatory deviations. Do not infer PTSD worsening or imminent risk from this pattern. A clinician may mark reviewed, context explained, or follow-up considered in the simulated outcome.

## Acceptance checks
| Test | Expected |
|---|---|
| AT01 normal data | no sustained-change item on calibrated normal fixture |
| AT02 sustained synthetic shift | one item, evidence matches fixture, no clinical label |
| AT03 missing entire day | unavailable, not zero activity |
| AT04 cold start | ineligible reason |
| AT05 repeated import | no duplicate aggregate or alert |
| AT06 simultaneous acknowledgement | one success, stale request conflicts |
| AT07 wrong clinician | inaccessible, audit event |
| AT08 consent revocation | future ingest and clinician read rejected; review item closed |
| AT09 explicit help request with no phone data | separate demo queue item, no dependence on ML score |
| AT10 reminder confirmation absent | shown as unknown, not confirmed missed dose |
| AT11 unavailable notification | UI does not claim delivery or real clinician availability |
| AT12 summary reproducibility | source dates, numbers and model version match observations |

## Implementation order
Schema and fixtures → authorization → import and baseline → observation and review service → dashboard and summary → concurrency/access tests → optional device connector. The [offline demo](prototype/README.md) implements a subset in memory. Server APIs, access controls and concurrency tests remain planned.

## Acute cue and support workflow
```mermaid
flowchart TD
  A[Consented short-window signals] --> B{Adequate coverage?}
  B -- No --> C[No score; manual support remains]
  B -- Yes --> D[Possible acute distress cue]
  D --> E[Ask how patient feels]
  F[Patient requests help directly] --> G[Personal support menu]
  E --> G
  E --> H[Confirm / dismiss / unknown]
  G --> I[Curated coping plan or supportive dialogue]
  G --> J[Patient-selected contact; simulated action]
  G --> K[Explicit simulated clinician help request]
  H --> L[Reviewable event history if consented]
```

Additional proposed API: POST /v1/distress-events (optional manual or model-generated cue), POST /v1/distress-events/{id}/response (confirm/dismiss/unknown), GET /v1/coping-plan, GET /v1/resources?area=... (user-selected coarse area), POST /v1/support-actions (mock). All subject-specific calls enforce consent and patient ownership. Directory search does not send health status or precise GPS to providers.

Additional acceptance tests: AT13 low-quality acute signal abstains; AT14 manual support available offline/no score; AT15 false cue dismissed and not counted as confirmed episode; AT16 contact preview and explicit action, no real communication; AT17 simulated failure or unacknowledged review visible; AT18 missing location shows manual region filter; AT19 resource source/date/category visible; AT20 curated dialogue avoids medical diagnosis, reassurance or medication changes; AT21 revocation stops data sharing; AT22 event-history aggregation excludes future data and distinguishes unknown from measured absence. See [11](11-patient-support.md).
