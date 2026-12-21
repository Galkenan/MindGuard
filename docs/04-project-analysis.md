# Engineering and algorithmic analysis

Draft v0.2 — academic prototype. Requirements: [06](06-requirements.md). Evaluation: [08](08-data-and-evaluation.md).

## Architecture (proposed)
A modular Python back end and relational DB, with a responsive patient UI and clinician UI. CSV import is the first adapter, followed by one device sandbox integration if feasible. Separate offline research from product-demo storage.

```mermaid
flowchart TB
  P[Patient UI] --> API[REST API and access control]
  C[Clinician UI] --> API
  A[CSV or permitted device adapter] --> V[Validation and daily / short-window aggregation]
  API --> V
  V --> DB[(Relational storage)]
  DB --> F[Feature and coverage computation]
  F --> M[Long-term personal baseline]
  F --> E[Acute event model]
  E --> S[Patient check-in and support workflow]
  S --> DB
  API --> G[Curated resource directory]
  M --> Q[Reviewable alert service]
  Q --> DB
  API --> DB
  R[Offline experiment runner] -. shared feature/model code .-> M
```

Candidate stack: Python/FastAPI, PostgreSQL, pandas, scikit-learn, pytest, React or Flutter for UI. Choose one frontend after device-access feasibility. No external LLM or wearable service needed for the core demo.

## Data contracts
| Entity | Essential columns |
|---|---|
| Subject | pseudonymous id, timezone, status |
| Consent | subject, scope, version, granted_at, revoked_at |
| ClinicianAssignment | clinician, subject, valid_from, valid_to |
| DailyFeature | subject, local_date, feature_code, value nullable, unit, source, coverage, quality, ingestion_version |
| CheckIn | subject, timestamp, mood ordinal, energy ordinal, optional consented note |
| Reminder | subject, schedule, time zone, label, active_from/to |
| Confirmation | reminder, occurrence, status (confirmed/not taken/unknown), timestamp |
| Baseline | subject, feature, reference dates, center, scale, n, model version |
| ChangeObservation | subject, evaluated_date, contributing features, score, coverage, model version |
| ReviewItem | observation/referral, status, assigned reviewer, timestamps, resolution |
| AuditEvent | actor, action, resource id, time, result; no sensitive text |

Unique daily feature keys include source and version. Deduplicate input event IDs. Store clock time in UTC with local day computed using a documented timezone; avoid double-counting vendor totals. Keep raw location out of the demo. Missing and explicitly zero are separate states.

## Candidate features
Steps/activity counts (do not mix units), sleep duration where available, day-to-day variability, deviation from weekday pattern, self-report changes and medication confirmation completeness. HR/HRV and time outside home are optional research extensions, not required fields.

## Modeling
For feature x at day t, define a historical reference window ending before t. Let m be the median, MAD the median absolute deviation and epsilon a nonzero, feature-specific minimum scale:
```
z = (x - m) / max(1.4826 * MAD, epsilon)
```
Use adequate coverage and a minimum baseline length; initial proposal 14 observed days in 28 days, to be checked against data availability. The baseline window is fitted using only earlier records. Avoid rapid adaptation during an unresolved change; compare freeze versus rolling update in development. A score is an observed deviation, not a diagnosis or probability of deterioration.

| Model | Approach |
|---|---|
| M0 | fixed feature or population thresholds learned on training participants only |
| M1 | robust within-person deviations, persistence and missingness checks |
| M2 | multivariate Isolation Forest or change-point method, trained on calibration data only |
| M3 | sensor features + self-report where available, with ablation against sensor-only |

One initial alert rule: combine available absolute deviations via weighted mean of clipped values with fixed weights normalized over valid features; require minimum feature coverage, persistence on two of three eligible days and one alert per defined cooldown. These are engineering candidates, not validated clinical criteria. Tune weights, thresholds and cooldown only on development data at a fixed alert budget. Never use medication confirmation or missingness alone as proof of symptom change.

## Explainability
Store source measurements, coverage, reference values, deviations, time range and model version. For M2 report contributing feature deviations rather than implying causal attributions. Generate summaries from checked numerical templates; optional LLM text is later and must be grounded and evaluated separately.

## Failures
No device data: show missing and retain check-in functionality. Stale data: show last successful sync. No baseline: show collecting data. Conflicting sources: deduplicate or choose documented source priority. No clinician response: keep status visible; demo does not represent a monitored emergency channel. Device is offline: queue only consented, minimal test data and do not claim delivery.

## Development risks
Clinical labels, missingness, low sample size, changes due to work or illness, device differences, consent withdrawal, access boundaries and alert burden. Mitigations: task feasibility gate, participant-level splits, sensitivity analysis, coverage and abstention, review feedback, synthetic demo and explicit limitations.

## Additional modules and data contracts

| Entity | Essential columns |
|---|---|
| ShortWindowFeature | subject, window start/end, sensor modality, sample coverage, activity context, feature values, version |
| DistressEvent | subject, event timestamp, duration if supplied, evidence, source (model cue or self-report), confirmation status, review link |
| CopingPlan | subject, clinician-approved content/version, selected actions, language, availability offline |
| TrustedContact | subject, user-entered contact reference, explicit sharing consent, allowed channel, revoked_at |
| SupportAction | subject, trigger, chosen action, outcome/delivery status; no chat transcript by default |
| LocalResource | category, public provider, area, accessibility, cost if verified, source, verification date, provider contact, clinical/non-clinical distinction |
| ResourcePreference | optional coarse area and interests, explicit permission, revocation |

Acute engine: compare heart-rate-only against activity-context and optional other sensor features using causal short windows, robust reference statistics, and a simple classifier; abstain on low quality. Candidate metrics include event-level precision, recall, time-to-detection and false prompts/day. For retrospective analysis, distinguish a post-event window from genuine early warning. Do not interpret arbitrary HRV or heart-rate variation as PTSD or panic. Subject-level split and event timestamp required.

Support workflow: the patient's own request always bypasses the detector; a possible event cue invites a voluntary confirm/dismiss/check-in. Confirmed events may be aggregated into daily event-history features only if complete enough to distinguish no report from no event. No cross-cohort person-level join. The resource finder ranks verified public entries by consented coarse area, interests, accessibility and user preference, not clinical score. See [11](11-patient-support.md). For prototype all calls/messages and resource entries are simulated/clearly labeled; real integrations separate.
