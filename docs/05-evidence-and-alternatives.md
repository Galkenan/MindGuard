# Evidence, alternatives and feasibility gates

Draft v0.2. Sources: [literature review](02-literature-review.md), [platform review](03-competitors-review.md).

| Decision | Evidence | Choice | Reconsider if |
|---|---|---|---|
| D1: population or personal baseline | Individual variability is inherent in digital phenotyping; PerMed and MAVERICK have incomplete measurements | Compare both using the same test set | Insufficient baseline per person |
| D2: phone or wearable | PerMed and panic-symptom archive include distinct modalities | One data adapter first, optional sensors | Features or labels unavailable |
| D3: ML vs rules | 2025 PTSD sensor meta-analysis reports limited robust associations | Simple baseline and multivariate model; no deep learning by default | Larger suitable dataset supports additional methods |
| D4: automated decisions vs review | NICE guidance on self-harm prediction | Human review and explicit support pathway | No automated clinical decision in MVP |
| D5: build vs reuse | mindLAMP and Beiwe already exist | Develop small demo and reuse public research data; investigate adapter reuse | Integration burden exceeds benefit |
| D6: generative summaries vs templates | Numeric claims must remain traceable | Deterministic evidence summary initially | Evaluation and privacy review support optional generation |

## Experiment FE1 — data feasibility
Audit the data dictionary, access rights, sample count, units, repeated measurements and clinical or self-report timing. Produce coverage by participant and feature, labels/event counts and split plan. Go/no-go: if an eligible dataset has adequate dated outcome observations for longitudinal evaluation, proceed to that task; otherwise narrow claims to descriptive activity modeling, exploratory symptom associations and synthetic change-detection tests.

## FE2 — model feasibility
Run fixed thresholds and rolling median/MAD on one authorized dataset or generated sequences (clearly marked). Use a chronological holdout and report alarm rate, detected simulated changes and missed simulated changes. If labeled natural events exist, evaluate separately. Test missing values, long gaps, seasonality, constant baselines and abrupt shifts. No clinical claims based on simulations.

## FE3 — workflow feasibility
Use synthetic patients with normal, changed, missing and explicitly requesting-help cases. Ask a reviewer to identify the contributing measurements and distinguish observed change from medical diagnosis. Time the workflow, record misunderstandings and revise UI. Do not recruit vulnerable patients for this feasibility exercise.

## Alternatives
| Alternative | Advantage | Limitation |
|---|---|---|
| Diary-only | Low engineering burden | Recall and reporting gaps |
| Fixed thresholds | Easy to explain | Interindividual variability |
| Personal robust statistics | Transparent, feasible with limited data | Cold start, drift |
| Multivariate anomaly model | Captures combinations | Harder explanation and tuning |
| Large sequence model | Potentially learns richer patterns | Data volume and validation burden |

Primary recommendation for project: test transparent baselines first, then justify complexity with measurable improvement. Decisions are provisional until FE1.

## FE4 — acute detection feasibility
Audit the Korean panic dataset for timestamped events, heart rate sampling, movement context and diagnoses; seek PTSD-specific data via the hyperarousal study. Compare heart-rate rules and contextual features with subject-separated splits; evaluation must distinguish missing labels, false prompts, detection delay and ordinary exertion. Do not generalize from mixed psychiatric diagnoses to PTSD without validation.

## FE5 — combined hypothesis gate
Only if the same cohort has longitudinal PTSD assessments and timed acute events, compare daily baseline-only, daily multimodal and daily + confirmed event history with identical split/horizon. Current PerMed files cannot answer this combined question. Keep separate empirical tasks if no dataset supports it.

## FE6 — patient-support and resource usability
Synthetic scenarios test manual help, dismissing a false cue, offline coping plan, simulated call/message, unacknowledged clinician alert, and opt-in local filtering. Test clarity, accessibility, source freshness, user control and absence of unsupported treatment suggestions; not therapeutic effectiveness. No real patient enrollment or partner claims.
