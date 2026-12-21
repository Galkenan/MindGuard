# PTSD data inventory, initial audit and evaluation

Draft v0.3 — preliminary feasibility results, not clinical validation.

## Dataset inventory

| Source | Access and inspected status | Intended use / limitation |
|---|---|---|
| [PerMed](https://zenodo.org/records/15298806) | Open analysis archive, CC BY 4.0 per repository; four files inspected, checksums matched | Israeli questionnaire status and before/after features; not a diagnosed longitudinal follow-up cohort |
| [Reeves & Fisher](https://openesmdata.org/datasets/0034_reeves/) | Open, CC BY-NC 4.0; not yet inspected | 20 participants, repeated PTSD symptom reports without sensors |
| [Hebrew University](https://data.mendeley.com/datasets/d2zyvd3yj2/1) | Open CC BY 4.0; not yet inspected | 377 Israeli survey participants; cross-sectional |
| [Panic symptoms](https://zenodo.org/records/14190139) | Open, CC BY per publication; not yet inspected | Timed reports and wearable lifelogs, mixed diagnoses; confirm resolution, labels and PTSD sample |
| [MAVERICK](https://doi.org/10.1371/journal.pone.0332239) | Researcher request; not obtained | Veterans, longitudinal wearable and repeated symptom reports; no public participant records |
| [Hyperarousal study](https://doi.org/10.1371/journal.pone.0267749) | Restricted request; not obtained | PTSD-specific timed physiological events |
| [AURORA](https://nda.nih.gov/edit_collection.html?id=2526) | Controlled access; not obtained; catalog wearable availability not established | Repeated clinical/symptom outcomes, assess actual linked streams |

Never join unrelated individuals from separate datasets. No raw patient-level research records, precise locations or dataset files committed to Git.

## PerMed audit (21 December 2026)

| File | Verified shape | Key finding |
|---|---|---|
| data_for_logistic_regression_ptsd.csv | 2,336 × 10 incl. index and target; 535 positive, 1,801 negative; 8 predictors; no explicit missing values | Demographics, news exposure, prior PTSD; no sensors or subject-linked dates |
| Fig3A_data.pkl | 252,612 × 3; 1,094 dates (2020-11-29–2023-11-30) | Date, questionnaire stress and status; no participant ID. Rows are observations, not independent patients |
| Fig3B_data.pkl | 478 × 9; 83 positive, 395 negative; 158 complete paired records (26 positive) | Paired before/after weighted measures: mood, steps, self-reported sleep quality/time. No continuous sensor timeline or repeated PTSD outcome |
| Figure 3.ipynb | Published plotting notebook | Inspected as JSON, no notebook execution; verified meaning of paired periods using source article |

MD5: regression dd4da557b9a9c2b862e4f02c0c6b2a3c; Fig3A e700ccf458e70387d55c6df83ebbaa70; Fig3B 94ba3cfc7d98d5682d1a5a5e436971d4; notebook 8d9f8aefa0e8f968ef7eaf6569f5dda2. Pickle files were inspected and loaded with restricted class resolution after checksum verification; do not execute/arbitrarily unpickle unknown data.

Paired descriptive findings (negative vs positive later questionnaire groups): mean steps declined 20.2% vs 28.8% (431 paired records); mood 22.0% vs 36.1% (187); sleep quality 8.7% vs 20.7% (186); sleep time 2.6% vs 8.1% (186). Associations only, not causal or patient-specific prognoses.

### Preliminary baseline runs
Regression CSV: stratified group 5-fold CV (same exact predictor profiles kept together), logistic regression ROC-AUC 0.665, AP 0.381, F1 0.425; random forest 0.666/0.364/0.414. Prevalence 0.229. No external test or tuning. Logistic preprocessing: scale age, one-hot categorical, balanced class weights; RF 300 trees, min leaf 15.

Fig3B: 5-fold stratified CV repeated 5 times, seed 42; class-balanced logistic regression with within-fold median imputation plus missingness indicators and scaling; baseline and paired changes. All 478 rows: steps ROC-AUC 0.543/AP 0.215; self-report 0.556/0.257; combined 0.560/0.260; prevalence 0.174. Complete-case subset combined 0.649/0.369 (158 records) is a selected subset, not directly comparable. No external validation, tuning or clinical use; no reproducible script committed yet.

## Target and go/no-go
The target population consists exclusively of adults with an established PTSD diagnosis. Verify diagnosis and eligibility before treating a dataset as evidence for the primary question. The PerMed results above are exploratory. They cannot validate ongoing monitoring, functional decline or acute distress detection in the target population.

Evaluate worsening PTSD symptoms and declining everyday functioning separately. Each needs repeated, dated, independent assessments in the same individuals. Prespecify the measures and meaningful change criteria with clinical input. Do not use a feature such as step count as its own independent outcome.

For detection, use only information available by the assessment time. For forecasting, the outcome must be measured strictly after the prediction cutoff. No prediction window has been selected. Identify feasible intervals from assessment timing and intended use, compare them on development data at similar false-alert rates, then lock the evaluation protocol before testing. If future assessments are unavailable, leave forecasting unevaluated.

Acute task: timestamped reported panic/distress episodes, compare pre/event windows versus non-event windows; define detection vs prediction explicitly. Unlabeled windows are not automatically negatives. For a joint model, require both event history and repeated PTSD outcomes, linked within each person; otherwise report separate tasks and an explicitly synthetic integration demo.

## Evaluation design
- Split by participant; use chronological feature and prediction windows, only past data for personal calibration, imputation and scaling fitted within training folds. Tune on development only; freeze test and report class balance, coverage, uncertainty.
- Compare population thresholds, personal baseline, multivariate sensing, self-report and confirmed event history ablations when labels support them. Use same test subjects and alert budget; compare PR-AUC, ROC-AUC, precision, recall, F1 and calibration (if predicted probabilities are used).
- Track false alerts/patient-week for long-term and false prompts/patient-day for acute mode; event sensitivity, delay to detection, coverage/abstention, data latency and event matching policy. Participant-bootstrap intervals, not per-row pseudo-replication.
- Separate real labeled data from synthetic shifts and simulated UX; no clinical guarantees. Check sensor dropout, common context/exertion, drift, subgroup sample sizes and device variation. Record configs, environment, splits, provenance and failed experiments.
- Next: audit panic archive, seek participant-linked PerMed/MAVERICK via supervisor, audit repeated symptom dataset, then commit reproducible experiment code and aggregate plots only.
