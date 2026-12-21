# MindGuard AI

**Personalized PTSD monitoring, early warning and in-the-moment support**

Data Science Final Project | Research and interactive prototype | Draft v0.3 — December 2026

## Try the English prototype

Open [demo/index.html](demo/index.html) locally from the downloaded repository. Choose **Get support** to try grounding, guided chat or a simulated call. Run **High pulse at rest** on Today, then open **Psychiatrist** to review confirmed events. Explore includes fictional pottery workshops, guided surfing and professional services filtered by region.

The demo uses synthetic data and runs offline. Reloading clears the session. No one receives calls, messages or alerts. See the [walkthrough, algorithms and limitations](docs/prototype/README.md). Run `node --test tests/*.test.js` for the automated checks.

## Problem and goal

MindGuard is designed around adults diagnosed with post-traumatic stress disorder (PTSD) who receive outpatient psychiatric or psychological follow-up. Between appointments, shifts in sleep, everyday functioning, avoidance, distress and treatment engagement may be difficult to notice or communicate. The project investigates whether consented smartphone/wearable measurements, voluntary reports and personal baselines can help identify changes earlier and support the patient and treating team.

## Primary research question

**Among adults with PTSD, does combining deviations from an individual's usual behavioral and physiological patterns with self-reported symptoms and the frequency/duration of acute distress events improve prediction of independently measured PTSD symptom worsening over the following seven days, compared with population-level and single-modality baselines, at a comparable false-alert burden?**

This is a prospective research question, not a demonstrated capability. The primary outcome requires repeated, dated PTSD symptom assessments in the same participants. If suitable linked longitudinal data cannot be obtained, the empirical project will narrow to the two separately testable tasks below, not fabricate a joint outcome.

- **Long-term monitoring:** test whether personal baseline deviations and multimodal features improve detection/forecasting of symptom change compared with general rules.
- **Acute event detection:** test whether short-window physiological and movement features identify self-reported acute panic/distress events while distinguishing ordinary activity, artifacts and insufficient data.
- **Integration hypothesis:** evaluate incremental value of confirmed acute-event history for later symptom worsening only if both types of labels are available in the same cohort.

## Product vision

| Module | Purpose |
|---|---|
| Long-Term Monitoring | Detect unusual trends in sleep, mobility, activity, mood and functioning |
| Acute Distress / Panic Detection | Identify possible hyperarousal or panic-like events; ask the patient for confirmation, never diagnose from a sensor alone |
| Personalized AI | Learn each patient's reference patterns; explain observable deviations and abstain when data are insufficient |
| Patient Companion | Medication reminders, check-ins, accessible summaries, a personalized coping plan and on-demand support |
| Support Network | Patient-selected trusted contacts, one-tap call/message options and a simulated clinician review workflow |
| Local Recovery Explorer | Discover optional nearby peer groups, rehabilitation services, supervised activities and workshops (e.g., pottery, surfing, art, gentle activity) matched to preferences and clinician guidance |
| Psychiatrist Dashboard | Review trends, symptom reports, confirmed events, medication confirmations, coverage and explained alerts |

The companion aims to offer a timely cue, similar in spirit to an assistive companion, not to replace a service animal or human support. It can suggest previously agreed coping steps, offer a bounded supportive conversation, and let the patient choose to contact someone. Acute distress never requires a model alert to access support. Activities are optional wellbeing/community resources, not prescribed PTSD treatment or proof of benefit.

```mermaid
flowchart TD
  A[Consented phone and wearable data] --> D[Daily feature pipeline]
  A --> W[Short-window feature pipeline]
  B[Patient check-ins and medication confirmations] --> D
  D --> L[Personal baseline and longitudinal model]
  W --> E[Acute event model]
  E --> F[Ask patient to confirm or dismiss]
  F --> L
  F --> S[Patient coping plan and optional support contact]
  L --> R[Explained review item]
  R --> C[Clinician dashboard]
  S --> P[Patient companion]
  G[Opt-in area and activity preferences] --> H[Curated resource explorer]
  H --> P
```

## Phase 1 feasibility results

We inspected four files from the Israeli PerMed research archive (Zenodo record 15298806). The regression CSV has 2,336 rows (535 questionnaire-positive); Fig3B contains 478 participant-level before/after records (83 questionnaire-positive) with 158 complete across four paired measures. Fig3A has 252,612 dated stress observations but no participant identifier. Preliminary held-out ROC-AUC is about 0.665 for survey/demographic regression and 0.560 for the combined before/after model on all 478 records. These exploratory results concern later questionnaire status, not clinical relapse or real-time panic detection. See [data audit](docs/08-data-and-evaluation.md).

## MVP and boundaries

The planned academic MVP includes a reproducible offline analysis, synthetic patient and clinician workflows, a demonstrable long-term monitor, an acute-event research pipeline conditional on data, curated coping-plan UI, mock contact and clinician notifications, and a fictional/curated local activity catalog. Real device access, conversational AI, verified live resources and any real clinical pilot are separate gated milestones. No clinical deployment, automatic medication decisions, diagnosis, suicide prediction, unattended emergency dispatch or guaranteed real-time coverage.

## Documentation

- [Project definition and hypotheses](docs/01-project-definition.md)
- [Literature review](docs/02-literature-review.md)
- [Competitor review](docs/03-competitors-review.md)
- [Engineering analysis](docs/04-project-analysis.md)
- [Evidence and alternatives](docs/05-evidence-and-alternatives.md)
- [Testable requirements](docs/06-requirements.md)
- [Detailed design](docs/07-detailed-design.md)
- [Data audit and evaluation](docs/08-data-and-evaluation.md)
- [Privacy and clinical safety](docs/09-privacy-and-clinical-safety.md)
- [Roadmap](docs/10-roadmap.md)
- [Patient support and local recovery resources](docs/11-patient-support.md)
- [Prototype walkthrough](docs/prototype/README.md) · [Business planning](docs/business-plan/README.md) · [Meeting log](docs/meetings/README.md)

No personal health records, raw sensor files or location traces are stored in Git. This is a research prototype, not an approved clinical device. Supervisor, academic requirements and deadlines remain to be confirmed.
