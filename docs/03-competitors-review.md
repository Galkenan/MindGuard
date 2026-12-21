# Platforms and alternatives

Draft v0.1. Comparison based on published documentation, not hands-on testing or exhaustive market research. "Not established" means the reviewed source did not establish the capability, not that it is absent.

| Approach | Primary purpose | Relevant strengths | Implication for MindGuard |
|---|---|---|---|
| [mindLAMP](https://docs.lamp.digital/docs/) | Digital phenotyping, research and monitoring | App, coordinator dashboard, sensors, analytics | Strong existing platform; consider reusing rather than rebuilding collection; distinguish evaluation from functionality |
| [Beiwe](https://hsph.harvard.edu/research-resource/beiwe/technology/) | Configurable smartphone-based research | Android/iOS and research back end; active/passive measurements | Useful comparator for data collection; assess setup effort, permissions and data minimization |
| [Apple HealthKit](https://developer.apple.com/documentation/healthkit/data-types) | Health data access | Typed health data and permission requests | Possible adapter, not itself psychiatric decision support |
| [StudentLife](https://pbh.tech.cornell.edu/data.html) | Research on student behavior | Longitudinal smartphone data | Engineering feasibility, not a clinical product or representative clinical cohort |
| Current outpatient workflow (hypothesis) | Appointments, diaries and patient recall | Clinician relationship and contextual assessment | Preserve clinical authority; validate actual workflow through clinician interviews |
| MindGuard (proposed) | Personalized behavioral change research and review workflow | Explicit baseline, missingness, explanations, medication confirmation and alert-budget experiments | Must demonstrate value empirically; no claim of unique features or clinical superiority |

## Design choice
Do not compete on number of integrations. Focus on reproducible comparisons, transparent observations, suppression when data are inadequate, and a concise clinician workflow.

## Open questions
- Could mindLAMP or Beiwe support the experiment with less engineering effort?
- Which existing algorithms and datasets support the same evaluation task?
- What is an acceptable review burden for a clinician? Ask in interviews; do not assume.
- Can the patient understand, correct and pause collection?
- What permissions and data types are feasible on the selected mobile OS?

## Validation
Interview a clinician and potential adult users with appropriate permissions, using hypothetical workflows rather than collecting medical histories. Test the two role journeys on synthetic data. No claims about competitors' absent functionality without checking their documentation or a demonstration.
