# MindGuard — Project definition

**Draft v0.1 | 21 December 2026 | Data Science final project**

Owner: Gal Kenan (GitHub: Galkenan). Supervisor, institution, team membership and academic deadlines: to be confirmed.

## Problem
Outpatient psychiatric appointments provide intermittent observations. Patients may struggle to recall how their activity, sleep, mood or medication routine changed between appointments. Raw wearable data are noisy, incomplete and difficult to interpret. A clinician needs a concise longitudinal account, not a stream of sensor readings.

## Proposed system
MindGuard combines permission-based phone/wearable summaries and voluntary patient inputs. It learns a personal baseline, identifies sustained measurable changes and presents the underlying observations with uncertainty. Patients receive reminders, non-clinical supportive content and summaries. Clinicians review changes; they retain authority over clinical decisions.

## Research question
Can personalized longitudinal modeling improve detection of independently documented changes in daily functioning, compared with common population-level rules, at a comparable false-alert rate?

### Hypotheses
- H1: within-person robust baselines reduce false alerts at matched sensitivity compared with fixed rules.
- H2: multivariate sensing adds value over single-feature rules when coverage is adequate.
- H3: reporting coverage and abstaining on insufficient data is more robust to sensor dropout than interpreting missing readings as zero.

These are hypotheses, not results. Quantitative targets will be set after inspecting a suitable dataset.

## Stakeholders
| Actor | Need |
|---|---|
| Adult outpatient (initial proposal: depression follow-up) | Understand own trends, remember prescribed schedule, control data sharing |
| Treating clinician | See explained changes and reliable summaries; review follow-up requests |
| Researcher | Reproducible feature extraction and evaluation without identifiable information |
| Admin | Manage test accounts and clinician assignments, not inspect health data by default |

## Scope
Must: reproducible import of permitted de-identified data, daily features, personal baseline, comparison models, synthetic patient app, simulated medication reminders/confirmations, clinician dashboard, explained review alerts, provenance and privacy controls.
Should: one real device integration in a sandbox, voluntary check-ins, weekly summaries, clinician feedback.
Later: multiple device vendors, patient-authorized location-derived aggregates, free-text assistant, clinical pilot and EHR integration.
Excluded: diagnosis, treatment selection or dosage changes, clinical suicide risk classification, autonomous emergency dispatch, actual patient surveillance, real-world clinical promises.

## Success criteria
1. A reviewer can reproduce the dataset audit and experiment using documented steps.
2. The same held-out population and time periods are used for model comparisons.
3. The demo shows both meaningful changes and ordinary behavior without false certainty.
4. Insufficient or stale data are visible as missing, not interpreted as clinical stability or deterioration.
5. A clinician account can only see assigned consenting synthetic patients; unrelated accounts cannot access records.

## Clinical boundary
The system may help initiate a human review; it cannot guarantee detection or response. Explicit requests for help remain visible independently of any model score. A real-world deployment requires defined human staffing, consent, clinical oversight, privacy and ethical approvals. No real patient data or emergency notifications in the student demo.

## One-sentence pitch
A longitudinal, personalized and explainable behavioral monitoring research prototype supporting psychiatric follow-up between appointments.
