# PTSD project milestones

Draft v0.3. No dates or course requirements confirmed.

| Milestone | Deliverable / gate |
|---|---|
| M0 Scope | Population defined as adults diagnosed with PTSD. Confirm the research protocol, supervisor and acceptance criteria |
| M1 Data feasibility | PerMed audit recorded; reproduce experiment code; audit Korean panic archive, Reeves and Hebrew University data; request linked cohort via supervisor |
| M2 Longitudinal baseline | Compare personal and population models for symptom and functional changes. Evaluate detection and forecasting separately where repeated assessments allow |
| M3 Acute baseline | Verify time resolution and event labels. Evaluate contextual models, detection delay, false alerts and coverage |
| M4 Integration | Test added event-history value only with linked cohort; otherwise separate tasks with transparent synthetic workflow |
| M5 Patient companion | Coping plan, manual help, optional scripted chat, mock contact and resource browser |
| M6 Clinician dashboard | Explain trends, confirmed events, reminder confirmations and review queue; test access/consent/notification states |
| M7 Evaluation | Held-out metrics, error analysis, ablations, missingness, simulated UX usability |
| M8 Submission | Report, slides, reproducible scripts and demo; clinical claims limited to evidence |

The [English offline prototype](prototype/README.md) demonstrates parts of M2–M6 with synthetic inputs. Follow the [application walkthrough](https://github.com/Galkenan/MindGuard/tree/development#five-minute-walkthrough) to try the patient and psychiatrist views.

## Next research decisions

- Confirm cohort eligibility and obtain repeated PTSD symptom and functional assessments for the same participants.
- Check the timing of acute events and identify which forecast intervals the data can support.
- Reproduce the exploratory PerMed analysis and keep its findings separate from the primary study.

Live clinical use and real notifications require separate approvals, device feasibility and clinical oversight.
