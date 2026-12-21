# Evidence, alternatives and feasibility gates

Draft v0.1. Sources: [literature review](02-literature-review.md), [platform review](03-competitors-review.md).

| Decision | Evidence | Choice | Reconsider if |
|---|---|---|---|
| D1: population or personal baseline | Individual variability is inherent in digital phenotyping; RADAR-MDD data availability varies | Compare both using the same test set | Insufficient baseline per person |
| D2: phone or wearable | StudentLife and Depresjon demonstrate different modalities | One data adapter first, optional sensors | Features or labels unavailable |
| D3: ML vs rules | 2024 review reports moderate performance and limited external validation | Simple baseline and multivariate model; no deep learning by default | Larger suitable dataset supports additional methods |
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
