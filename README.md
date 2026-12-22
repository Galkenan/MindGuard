# MindGuard AI

### Personalized PTSD Monitoring, Early Detection and Patient Support System

[Application and setup](https://github.com/Galkenan/MindGuard/tree/development#readme) · [Project documents](#documentation) · [Branch guide](CONTRIBUTING.md)

This is the `main` branch for project planning, research and demo videos. The [`development` branch](https://github.com/Galkenan/MindGuard/tree/development) contains the offline app and its tests.

## Demo videos

Both videos use English audio and captions. They follow Dan through two fictional scenarios with simulated data.

| Video | Length | What happens |
| --- | --- | --- |
| [In-the-moment support](docs/prototype/MindGuard-MVP-v2.mp4) | 0:52 | A rise in heart rate prompts MindGuard to check in. Dan describes how he feels and chooses a grounding exercise. |
| [Between Sessions](docs/prototype/MindGuard-Between-Sessions.mp4) | 1:40 | Dan chooses what to share. Dr. Levin reviews his daily summary, changes in sleep and activity, and his request for a call before their next appointment. |

## 1. Project Definition

MindGuard AI aims to develop an AI-powered system for continuous monitoring and personalized support for adults diagnosed with post-traumatic stress disorder (PTSD).

The system will combine physiological data, behavioral patterns and self-reports to learn each patient's daily routine. It will look for changes that may indicate psychological distress, a decline in daily functioning or an acute episode.

MindGuard AI will offer patients personalized support in real time and give their treating psychiatrist an ongoing view of how they are doing between appointments.

## 2. The Problem

- Psychiatrists often have to rely on what they can observe and discuss during appointments.
- A patient's mental health may deteriorate between visits.
- Patients may find it difficult to recognize gradual changes in their own condition.
- During a panic attack, a patient may struggle to decide what to do or ask for help.
- Behavioral patterns and physiological responses vary from person to person.
- It can be difficult to track daily functioning and adherence to a treatment plan over time.

## 3. Core Features

| Feature | Purpose |
|---|---|
| **Long-Term Monitoring** | Identify possible deterioration in mental health and daily functioning over time. |
| **Acute Distress Detection** | Recognize signs of possible panic attacks, hyperarousal and acute distress, then invite the patient to check in. |
| **Personalized AI** | Learn each patient's usual patterns and identify changes relative to their own baseline. |
| **Functional Monitoring** | Track sleep and physical activity alongside self-reported social withdrawal and avoidance. |
| **Medication Management** | Provide medication reminders and let patients report whether they took their medication. |
| **AI Patient Companion** | Offer personalized guidance, supportive conversation and practical coping tools. |
| **Support Network** | Help patients contact someone they trust during a moment of distress. |
| **Recovery & Wellness** | Suggest nearby activities, workshops and support groups based on the patient's preferences. |
| **Psychiatrist Dashboard** | Show trends, alerts, reported events and summaries that explain which observations prompted each alert. |

## 4. Project Vision

The inspiration for MindGuard AI comes from the role of a service dog in recognizing signs of distress and offering timely support. Our vision is a **personal digital companion** that learns the patient's routine, notices possible signs of distress and proactively offers help while leaving the patient in control.

For example, if the system detects an unusual change in heart rate, it could ask how the patient feels and offer several choices.

- Talk with the AI companion.
- Try a grounding or calming exercise.
- Follow steps agreed in advance as part of the patient's personal treatment plan.
- Call a trusted friend or family member.
- Request a conversation with the care team.

Patients can also open their support plan at any time, even when no alert appears. A patient can dismiss a prompt or stop an exercise. The system will only initiate contact when the patient chooses to do so.

In everyday life, the companion could suggest pottery workshops, surfing, art classes, exercise or support groups that match the patient's interests and preferred area.

MindGuard AI is designed to complement professional care while protecting patient autonomy and privacy. Patients decide what information to share with their treating psychiatrist.

## Working research question

**Among adults diagnosed with PTSD, can a personalized model that combines physiological data, behavioral patterns and self-reports detect and predict worsening PTSD symptoms and declines in daily functioning more accurately than population-based models at a comparable false-alert rate?**

The study would evaluate detection of an ongoing change separately from forecasting a future change. The forecast window remains open. Candidate windows depend on the timing of independent assessments and the needs of the care team. [Project definition](docs/01-project-definition.md) describes the hypotheses and [evaluation plan](docs/08-data-and-evaluation.md) describes the required evidence.

## Proposed workflow

```mermaid
flowchart TD
  A[Consented phone and wearable data] --> D[Daily feature pipeline]
  A --> W[Short-window feature pipeline]
  B[Patient check-ins and medication confirmations] --> D
  D --> L[Personal baseline and longitudinal model]
  W --> E[Acute event model]
  E --> F[Ask patient to confirm or dismiss]
  F -->|Confirmed events only| L
  F -->|Support requested| S[Personal coping plan]
  U[Patient opens support directly] --> S
  S -->|Patient chooses| T[Trusted contact]
  S -->|Explicit request| R
  L --> R[Explained review item]
  R --> C[Clinician dashboard]
  S --> P[Patient companion]
  G[Opt-in area and activity preferences] --> H[Curated resource explorer]
  H --> P
```

## Exploratory data audit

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
- [Prototype scope and demo logic](docs/prototype/README.md) · [Business planning](docs/business-plan/README.md) · [Meeting log](docs/meetings/README.md)

No personal health records, raw sensor files or location traces are stored in Git. This is a research prototype, not an approved clinical device. Supervisor, academic requirements and deadlines remain to be confirmed.
