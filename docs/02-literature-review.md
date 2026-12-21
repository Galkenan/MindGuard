# Literature review — initial evidence map

Draft v0.1, 21 December 2026. This is a focused narrative review, not a systematic review. References below are traceable to source pages; full-text extraction and a documented search log are next steps.

## 1. Digital phenotyping
Onnela and Rauch (2016) describe the research opportunity to characterize daily behavior using smartphones [1]. The key design insight is longitudinal observation in the person's own environment. Passive measurements are behavioral proxies; they do not uniquely identify a psychiatric state.

StudentLife [2] monitored 48 college students across a ten-week academic period. It illustrates practical measurement of mobility, activity and self-report, but the student population does not establish performance among psychiatric patients.

## 2. Clinical longitudinal monitoring
CrossCheck [3] combines smartphone measurements and self-reports in a schizophrenia-spectrum cohort. The authors demonstrate a monitoring approach; this is not proof that a generic alarm or a suicide predictor works. Different diagnoses and trajectories mean its results cannot be directly generalized to depression.

RADAR-MDD [4] enrolled 623 participants with a history of major depression, using remote assessments and devices during longitudinal follow-up. Data availability and retention varied. This demonstrates why completeness and participant burden matter. Access to the underlying research data has not been established for MindGuard.

## 3. Evidence quality and modeling
Leaning et al. (2024) reviewed 24 studies involving 9,801 participants [5]. Their synthesis describes moderate performance, missing-data challenges and limited external validation. The proposed project therefore compares simple temporal baselines before attempting complex models, uses held-out participants, and reports abstention and coverage rather than only accuracy.

The Depresjon dataset [6] offers activity recordings from 23 depressed participants and 32 controls, with depression ratings around the recording period. It can help evaluate activity feature extraction and group/score analysis. It does not automatically provide dated clinical deterioration events. Treat classification and longitudinal change detection as different tasks.

## 4. Decision support and clinical safety
NICE NG225 [7] advises against using risk scales for predicting future self-harm or suicide and against using broad risk categories to allocate care. MindGuard is therefore framed as a review aid for observable changes, never a suicide classifier or a substitute for individual clinical assessment. Anomaly scores are not medical risk probabilities.

## 5. Research gap and contribution
Existing systems already collect sensor and survey data. The contribution proposed here is a controlled comparison of personal baselines, population rules and multivariate change detection at a matched alert budget, including missingness and explanations. We have not established that this combination is unique across the literature. A larger search should challenge that claim.

## Reference list
1. Onnela JP, Rauch SL. Harnessing Smartphone-Based Digital Phenotyping to Enhance Behavioral and Mental Health. Neuropsychopharmacology. 2016;41:1691–1696. DOI: 10.1038/npp.2016.7. https://pubmed.ncbi.nlm.nih.gov/26818126/
2. Wang R et al. StudentLife: Assessing Mental Health, Academic Performance and Behavioral Trends of College Students Using Smartphones. UbiComp 2014. https://cs.dartmouth.edu/~xia/publication/ubicomp14-studentlife/ubicomp14-studentlife.pdf
3. Ben-Zeev D et al. CrossCheck: Integrating self-report, behavioral sensing, and smartphone use to identify digital indicators of psychotic relapse. 2017. https://pubmed.ncbi.nlm.nih.gov/28368138/
4. RADAR-MDD: recruitment, retention, and data availability in a longitudinal remote measurement study. BMC Psychiatry, 2022. https://pmc.ncbi.nlm.nih.gov/articles/PMC8860359/
5. Leaning IE et al. From smartphone data to clinically relevant predictions: A systematic review of digital phenotyping methods in depression. Neuroscience & Biobehavioral Reviews. 2024;158:105541. DOI: 10.1016/j.neubiorev.2024.105541. https://doi.org/10.1016/j.neubiorev.2024.105541
6. Garcia-Ceja E et al. Depresjon: A Motor Activity Database of Depression Episodes in Unipolar and Bipolar Patients. 2018. Dataset: https://doi.org/10.5281/zenodo.1219550
7. NICE. Self-harm: assessment, management and preventing recurrence (NG225), recommendation section 1.6. https://www.nice.org.uk/guidance/ng225/chapter/recommendations

## Next review work
Search PubMed and IEEE/ACM for within-person digital phenotyping, change-point detection, missing-not-at-random sensing, clinician alert burden and prospective validation. Record queries, dates, exclusions, cohort, modality, labels, validation split and limitations. Locate a published comparable personalized baseline before declaring novelty.
