# MindGuard — PTSD project definition

Draft v0.2 | December 2026 | Owner: Gal Kenan (Galkenan). Supervisor, institution, team and academic deadlines: pending.

## Population and problem
Adults with diagnosed PTSD undergoing outpatient care are the intended users. A clinic visit may not capture day-to-day fluctuations in symptoms, avoidance, activity, sleep and medication routines. Acute distress and panic-like episodes can also occur between appointments. The app supports patients and their treating team; it does not diagnose PTSD or assume that a sensor change proves a symptom.

## Primary research question
Among adults with PTSD, does combining deviations from an individual's usual behavioral and physiological patterns with self-reported symptoms and frequency/duration of acute distress events improve prediction of independently measured PTSD symptom worsening over the next seven days, compared with population-level and single-modality baselines, at comparable false-alert burden?

## Hypotheses
- H1: personal baseline deviations add predictive value relative to population-level rules.
- H2: short-window heart-rate and movement features can discriminate reported acute events from other observed windows more effectively than heart rate alone.
- H3: confirmed acute-event frequency/duration adds incremental value beyond daily sensor and survey features in predicting later symptom worsening (conditional on linked longitudinal data).
- H4: explicit coverage/abstention reduces false certainty under missing measurements.

Primary endpoint: independently measured change in a prespecified validated PTSD symptom measure with repeated dated assessments, linked to the same participant, measured strictly after the prediction cutoff. Define a clinically reviewed meaningful change threshold and follow-up cadence before fitting. Acute event labels must have time and duration (and ideally clinical corroboration). No claim of clinical effectiveness or joint model feasibility from current datasets.

Fallback: study prospective post-trauma questionnaire status using PerMed before/after data as exploratory association, and separately evaluate panic-like event classification if a suitable dataset is secured; synthetic sequences are engineering test data only.

## Stakeholders
Patient (autonomy, actionable support), treating psychiatrist/clinician (interpretable changes and review), chosen trusted contact (consented communication only), resource curator (verified listings), researcher (reproducibility), admin (limited access).

## Product scope
Long-term monitoring; functioning/avoidance-related proxies; acute-event cues; personalized AI; medication reminders and reported confirmation; coping plan and optional supportive chat; contact chosen person; geographically relevant optional activities/workshops and treatment/resource discovery; clinician dashboard with explained review items. See [support design](11-patient-support.md).

MVP: offline research, simulated sensor streams, curated coping content and local catalog, mock contacts and notifications, role-based dashboard; no live clinical deployment. Actual wearable streaming, live directory, LLM and clinical pilot require separate feasibility, permission and safety gates.

## Success criteria
Reproducible audit and model comparisons, held-out participant/time evaluation, incremental feature ablations when feasible, alert burden/coverage, explicit unsupported data tasks, visible support regardless of model score, patient control of sharing, clear simulated notification state, clinician review of explained observations. No target performance assumed.

## One-sentence pitch
A personalized PTSD research and support companion combining day-to-day changes, acute distress cues and patient-directed support with clinician-reviewed insights.
