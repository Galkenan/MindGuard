# MindGuard AI

**Personalized digital phenotyping and clinician-reviewed behavioral monitoring for psychiatric care**

Data Science Final Project | Phase 1: Definition, research and design | Draft v0.1 — December 2026

## Motivation

Psychiatric follow-up appointments capture snapshots of a patient's condition. Changes in daily functioning, sleep, activity and treatment engagement can occur between visits. MindGuard explores how consented smartphone and wearable measurements, combined with patient-reported information, can help patients and their care teams understand these longitudinal changes.

## Research question

Can a personalized multimodal behavioral monitoring model detect sustained changes in daily functioning more effectively than fixed population-level thresholds, while maintaining an acceptable false-alert burden?

## Proposed solution

- **Patient app:** mood check-ins, optional journal, medication reminders based on the prescribed schedule, and accessible summaries of personal trends.
- **Data pipeline:** imports consented activity and sleep aggregates from one supported source; records provenance, coverage and missingness. Additional wearable or phone integrations are future work.
- **Personalized analytics:** learns an individual's baseline, identifies sustained deviations and explains which measurements contributed.
- **Clinician dashboard:** displays longitudinal trends, reported adherence, data quality and reviewable alerts. The clinician decides whether follow-up is appropriate.
- **Safety pathway:** displays a pre-agreed support plan and routes explicit help requests through a human-reviewed workflow in the demonstration.

```mermaid
flowchart TD
  A[Consented phone / wearable data] --> D[Daily feature pipeline]
  B[Patient check-ins] --> D
  C[Medication confirmation logs] --> D
  D --> E[Quality and missingness checks]
  E --> F[Personal baseline and anomaly model]
  F --> G[Explainable change summary]
  G --> H[Patient dashboard]
  G --> I[Clinician review queue]
```

## Academic contribution

Compare fixed thresholds (M0), robust within-person baselines (M1), and multivariate anomaly detection (M2). Evaluate a combined model (M3) only if the available data support it. Candidate approaches include rolling median/MAD, change-point detection and Isolation Forest. Use held-out participants and chronological splits; report precision, recall, false alerts per patient-week, detection delay, coverage and performance under missing data. Synthetic changes may test engineering behavior but cannot establish clinical effectiveness.

## Initial MVP

| In scope | Deferred |
|---|---|
| Adults in outpatient depression follow-up (proposed population) | Broader diagnostic groups |
| Public or authorized de-identified datasets and synthetic demo data | Live clinical deployment |
| Activity, sleep and optional patient-reported check-ins | Multiple commercial wearable integrations |
| Medication reminders and self-reported confirmation | Automated medication decisions |
| Personal change score and clinician dashboard | Autonomous crisis prediction or escalation |
| Reproducible evaluation and local demo | Production medical-record integration |

## Candidate research data and prior work

- [CrossCheck and StudentLife datasets](https://pbh.tech.cornell.edu/data.html)
- [Depresjon actigraphy dataset](https://datasets.simula.no/depresjon/)
- [RADAR-MDD longitudinal study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9564033/)
- [mindLAMP digital psychiatry platform](https://docs.lamp.digital/docs/)
- [NICE self-harm guidance](https://www.nice.org.uk/guidance/ng225/chapter/recommendations)

Dataset labels, access, permitted uses and suitability for longitudinal evaluation must be checked before experiments. Existing platforms demonstrate feasibility; novelty must be demonstrated through the research comparison, not assumed.

## Safety and privacy

MindGuard is an academic research prototype, not a diagnostic tool, treatment recommendation engine, emergency service or suicide prediction system. A change in sensor data is not proof of a clinical event. Missing readings and unconfirmed medication doses are not evidence of nonadherence. No automatic treatment changes, clinical risk labels or emergency messages to real people will be generated in the MVP. Any future clinical pilot requires appropriate ethics review, informed consent, clinician oversight and a defined response protocol. Do not commit real patient records, precise locations, credentials or restricted datasets.

## Project documentation

- [01-project-definition.md](docs/01-project-definition.md) — draft
- [02-literature-review.md](docs/02-literature-review.md) — draft
- [03-competitors-review.md](docs/03-competitors-review.md) — draft
- [04-project-analysis.md](docs/04-project-analysis.md) — draft
- [05-evidence-and-alternatives.md](docs/05-evidence-and-alternatives.md) — draft
- [06-requirements.md](docs/06-requirements.md) — draft
- [07-detailed-design.md](docs/07-detailed-design.md) — draft
- [08-data-and-evaluation.md](docs/08-data-and-evaluation.md) — draft
- [09-privacy-and-clinical-safety.md](docs/09-privacy-and-clinical-safety.md) — draft
- [10-roadmap.md](docs/10-roadmap.md) — draft
- [prototype/README.md](docs/prototype/README.md) — draft
- [meetings/README.md](docs/meetings/README.md) — draft
- [business-plan/README.md](docs/business-plan/README.md) — draft

All documents are Phase 1 drafts; no implemented or validated clinical system is claimed.

## Next milestone

Select a dataset with appropriate labels and access, specify the baseline algorithms and study split, and design a small reproducible feasibility experiment. Technology choices, team roles, supervisor and deadlines are pending confirmation.
