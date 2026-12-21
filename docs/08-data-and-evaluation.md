# Dataset selection and evaluation protocol

Draft v0.1. No dataset files have been acquired or verified for use in MindGuard.

## Candidate inventory
| Dataset / study | Documented information | Suitable task | Key limitation / access check |
|---|---|---|---|
| [Depresjon](https://doi.org/10.5281/zenodo.1219550) | Actigraphy, 23 depressed participants + 32 controls; activity series and depression scores | Daily feature extraction, exploratory group/score analyses | Limited longitudinal outcome timing; verify license (catalog lists CC BY-NC 4.0) |
| [StudentLife](https://pbh.tech.cornell.edu/data.html) | 48 students, ten weeks, smartphone sensing | Time-series engineering and self-report association | Non-clinical cohort; inspect labels and terms |
| [CrossCheck](https://pbh.tech.cornell.edu/data.html) | De-identified smartphone arm of schizophrenia-spectrum longitudinal study | Candidate within-person change analysis | Different clinical population; confirm event labels and exact access terms |
| [RADAR-MDD](https://pmc.ncbi.nlm.nih.gov/articles/PMC8860359/) | 623 people with history of depression, remote measurements | Potential clinical longitudinal evaluation | Publication does not establish dataset access; application/permissions need verification |

## FE1 dataset audit checklist
- Record source URL, license/approval, version, checksum, access restrictions and processing location.
- Record subjects, per-subject observation days, timezone, measurement frequency, units, coverage and missing intervals.
- Record outcome definitions, assessment cadence and linkage to timestamps; independent labels preferred.
- Count eligible subjects and dated events; document exclusion and selection bias.
- Decide task before fitting models. Do not transform cross-sectional labels into daily deterioration labels.
- Keep raw records outside Git; share only code, permitted aggregates and synthetic fixtures.

## Experimental design
Primary task (conditional): detect sustained changes linked to independently measured functioning or symptom change. Clinician-confirmed events are preferred where available, otherwise define an exploratory outcome using dated validated self-reports with a documented decision rule. If no adequate longitudinal labels are available, restrict the study to descriptive associations and engineering detection of simulated perturbations; do not report clinical predictive validity.

Split by participant into training/development/test where possible; report counts. Within each participant use chronological calibration and evaluation windows, never future data for preprocessing. Fit thresholds, scales, imputers and hyperparameters on training/development only; freeze the test protocol. For a new held-out person, allow only their pre-evaluation baseline. Bootstrap CIs by participant, not day. If event counts are too small, report uncertainty and avoid generalization.

Compare M0 fixed rules, M1 robust personal baseline, M2 multivariate detector, M3 optional multimodal. Compare at a matched alert rate or matched sensitivity; report actual operating points.

## Metrics
| Metric | Definition |
|---|---|
| Event sensitivity | proportion of independently defined events with a matching first alert in prespecified evaluation window |
| Alert precision | fraction of alerts matched to a documented event; unmatched not automatically clinically wrong |
| Alert burden | unmatched alerts per observed participant-week, plus total alerts per week |
| Detection delay | first matched alert time minus event reference time; report median/IQR and censored misses separately |
| Coverage | fraction of requested subject-days eligible for scoring; separate missing/insufficient baseline |
| AUPRC | when daily or window labels and scores genuinely support it; report class prevalence |
| Statistical uncertainty | participant-bootstrap confidence intervals and paired comparisons |

Define one-to-one event matching and window width before test. Report missing-label periods separately, not as negative labels. If using self-report in M3, avoid using the same score at the same time as both predictor and target. Prefer forecasting or independent outcomes, with explicit horizon.

## Robustness and reproducibility
Ablate modalities; test simulated dropouts, changing device sampling, weekday/weekend differences and baseline drift. Inject synthetic shifts only into permitted or generated sequences, with reproducible seeds. Save config, environment lock, feature manifest, split manifest (pseudonyms permitted only if authorized), model version, aggregate metrics and plots. Report confidence intervals and failed experiments.

## Feasibility decision record
Status: pending. Dataset selection, label definition, baseline duration, sample size, evaluation window, split and operating point must be confirmed following audit. No experiment result exists yet.
