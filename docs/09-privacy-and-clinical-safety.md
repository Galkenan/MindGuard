# Privacy, safety and governance

Draft v0.1. Applies to the academic demo; future clinical operation needs independent ethics, clinical, legal and security assessment. This is not a regulatory compliance certification.

## Data minimization and autonomy
Collect only needed daily aggregates and voluntary responses; no continuous raw GPS, contact lists, texts, microphone or identifiable patient record in MVP. Make sensor consent granular, revocable and understandable. Display what is collected, last sync and who can review it. A missing sensor reading is not evidence of isolation or distress.

## Threats and controls
| Threat | Planned control |
|---|---|
| Cross-patient access | Server-side object authorization on all endpoints; clinician assignment plus consent; deny by default |
| Leakage through logs/errors | Structured audit metadata, no health text, tokens or raw values in errors |
| Dataset re-identification | Use authorized pseudonymous data; no linkage or attempts to identify subjects; store outside Git |
| Device permission changed | Stop collection; mark gap and prompt for optional reconnection |
| Reminder misleading | Explicit self-report statuses; no dose modification instructions |
| Over-alerting or false reassurance | Reviewable change observations; coverage visible; no clinical probability or "safe" label |
| Unstaffed response | Demo only; no actual emergency notifications; show unmonitored status |
| Prompt injection / hallucinations | Deterministic summaries initially; no sensitive data sent to external AI service |

## Explicit distress / help pathway
Provide an obvious help option that does not depend on sensors or algorithm scores. In the demo, display an example clinician-approved support plan and an explicitly simulated review request. Never promise that a clinician is watching, that an alert was received without acknowledgment, or that absence of an alert means safety. Real clinical use would require a staffed escalation protocol, agreed hours, backup response, local emergency options, a clinical supervisor and evaluation. The system must not assign suicide risk levels or decide treatment based on a score; see [NICE NG225 section 1.6](https://www.nice.org.uk/guidance/ng225/chapter/recommendations).

## Data lifecycle
Use synthetic fixtures for all UI tests. For permitted research data document storage and access requirements before retrieval. Plan encryption, secure authentication, revocation, retention and deletion tests; specific retention periods are not yet agreed. Store secrets outside repository; review diffs for identifiers. On suspected exposure, stop sharing, preserve appropriate audit metadata and follow institution-approved incident process.

## Pre-pilot gates
Approved study protocol, consent and withdrawal process, institution review, dataset agreement, clinician response and staffing workflow, security testing, accessibility and model validation. No real clinical pilot or treatment decisions without these gates.
