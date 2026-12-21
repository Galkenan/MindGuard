# MindGuard AI

### Personalized PTSD Monitoring, Early Detection and Patient Support System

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

## Design principles

- Show how an observation differs from the patient's history, how long the change has lasted and what data are missing. Withhold estimates when coverage is insufficient.
- Consider movement and signal quality before prompting. An unusual sensor reading cannot establish that a panic attack occurred. Allow patients to confirm, dismiss, skip or pause prompts.
- Keep the coping plan available offline. Let patients preview a message and select the recipient before sending. A request for follow-up does not guarantee an immediate response.
- Treat unanswered medication reminders as unknown. The system does not recommend dosage changes.
- Let patients select an area manually and filter resources by interests, accessibility and cost. Distinguish community activities from professional services.
- Restrict clinical summaries to the assigned psychiatrist with patient consent. Keep the evidence for each alert available for review.

## Example patient journey

During an ordinary week, a patient chooses a preferred grounding exercise and a trusted contact. Later, the system notices an unusual rise in resting heart rate and asks how the patient feels. The patient can dismiss the prompt, open the exercise or ask a friend to stay on the phone. At the next appointment, the patient and psychiatrist can review shared observations and discuss what happened. A sensor change alone cannot establish that a panic attack occurred.

## Working research question

**Among adults diagnosed with PTSD, can a personalized model that combines physiological data, behavioral patterns and self-reports detect and predict worsening PTSD symptoms and declines in daily functioning more accurately than population-based models at a comparable false-alert rate?**

Evaluate current change detection and forecasting separately. Measure symptom change and functional change independently. The prediction window is an open design decision. The final research protocol will specify the outcome measures, meaningful changes, timing and comparison models before held-out evaluation.

### Supporting questions and hypotheses

| Question | Proposed comparison |
|---|---|
| Does personalization improve performance? | Compare personal baselines with population-level models on the same held-out participants and observation periods. |
| Can the system identify reported acute distress as it occurs? | Compare heart rate alone with short windows that include movement and signal quality. Measure detection delay and false prompts. |
| Is advance warning of acute distress feasible? | If event timing permits, use only pre-event observations and evaluate separately from detection during an event. |
| Does confirmed event history improve forecasting? | Compare daily features with and without past event frequency and duration in the same participants. |
| Which forecasting intervals are useful and measurable? | Compare intervals supported by repeated assessments and clinical use cases, with comparable alert burdens. |
| How should missing data affect the model? | Compare coverage, missed changes and false alerts when the system withholds low-quality estimates. |

## Academic scope and success criteria

The proposed academic prototype uses synthetic patient journeys, simulated sensor signals, scripted conversation, mock calls and messages, sample local resources and a simulated psychiatrist review queue. Live integrations, open-ended conversational AI and clinical deployment require separate validation and oversight.

Success includes a reproducible data audit, transparent model comparisons where labels allow, and a demonstration that support remains available without a model output. Report coverage, false alerts and uncertainty alongside performance. If suitable data are unavailable, document the limitation and keep engineering tests separate from clinical findings.

Project definition v0.3 | December 2026 | Owner Gal Kenan (Galkenan)

The supervisor, team, institution and academic deadlines remain to be confirmed.

See the [support workflow](11-patient-support.md), [evaluation plan](08-data-and-evaluation.md), [safety boundaries](09-privacy-and-clinical-safety.md) and [roadmap](10-roadmap.md).
