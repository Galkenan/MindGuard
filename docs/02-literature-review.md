# Literature review — PTSD and digital phenotyping

Draft v0.2, focused narrative evidence map, not a systematic review.

## PTSD-specific longitudinal sensing
- [Yamin et al., PLOS Mental Health (2025)](https://doi.org/10.1371/journal.pmen.0000195): Israeli PerMed prospective study used Garmin wearables and daily self-report, with subsequent PCL-5 survey. Open [analysis archive](https://zenodo.org/records/15298806). Changes in self-reported mood, stress and sleep quality differed between groups; questionnaire outcomes are not clinician-confirmed diagnoses. Our audit found limited participant linkage and before/after aggregates.
- [The relation between passively collected data and PTSD: systematic review and meta-analysis (2025)](https://doi.org/10.1038/s41746-025-01825-6): 17 studies, 1,847 participants; most evaluated sensor associations were not robustly significant. Motivates cautious, externally validated modeling.
- [MAVERICK, recruitment and data availability (2025)](https://doi.org/10.1371/journal.pone.0332239) and [short-term symptom detection (2026)](https://doi.org/10.1192/bjo.2026.12055): wearable and repeated survey study of 74 veterans with elevated PTSD symptoms and problematic cannabis use. Analysis code is public; patient data are available only upon reasonable request. Demonstrates prior work similar to the proposed modeling task; novelty must be measured, not claimed.
- [Reeves & Fisher (2020)](https://doi.org/10.1002/jts.22491): individual symptom networks and repeated self-report; [openESM data](https://openesmdata.org/datasets/0034_reeves/), 20 participants with PTSD, no sensing.
- [Berebbi et al. (2026)](https://doi.org/10.1080/20008066.2026.2694155): 377 Israeli participants, symptom severity and functional/contextual factors; [open data](https://data.mendeley.com/datasets/d2zyvd3yj2/1), cross-sectional rather than continuous sensing.

## Acute event detection
- [Posttraumatic stress disorder hyperarousal event detection using smartwatch physiological and activity data (2022)](https://doi.org/10.1371/journal.pone.0267749): 99 veterans, wearable heart rate and acceleration plus self-reported timed events; restricted data. Relevant comparator for event classification.
- [Digital phenotyping dataset for impending panic symptoms (2024)](https://doi.org/10.1038/s41597-024-04147-6): [open archive](https://zenodo.org/records/14190139) contains wearable lifelogs and reported event start/duration/intensity across psychiatric diagnoses. Audit sampling resolution, participant linkage and diagnosis-specific strata before training; not a PTSD-only validation cohort.
- [Expecting the Unexpected (2024)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10914138/): wearable and mood features considered for next-day panic likelihood; prediction horizon is distinct from real-time detection.

## Companion and safety
- [VA PTSD Coach](https://www.ptsd.va.gov/appvid/mobile/ptsdcoach_app.asp) and [Israeli PTSD guide](https://shikum.mod.gov.il/medical/mental-therapy/ptsd-app) provide self-management resources; useful reference for coping UI, not proof of our system's effects.
- [PCL-5](https://www.ptsd.va.gov/professional/assessment/adult-sr/ptsd-checklist.asp) is a PTSD symptom questionnaire, not a substitute for clinical diagnosis.
- [NICE NG225](https://www.nice.org.uk/guidance/ng225/chapter/recommendations): do not use risk scales to predict suicide/self-harm or allocate care. No suicide prediction or emergency assurance.

## Research gap
Investigate personal baselines, multimodal/event-history ablation, data dropout and interpretable review. An integrated support workflow is a product contribution, not proof of scientific novelty. The added value of acute-event history requires same-person linked data. Next: document search strategy and compare methods, horizons, labels, participants and external validation.
