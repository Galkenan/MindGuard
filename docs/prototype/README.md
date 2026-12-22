# Prototype scope and demo logic

[Run the app and follow the walkthrough](https://github.com/Galkenan/MindGuard/tree/development#readme) · [Automated tests](https://github.com/Galkenan/MindGuard/tree/development/tests) · [Demo videos](../../README.md#demo-videos)

The interactive prototype runs offline with fictional profiles. The two videos illustrate the wider product concept. Voice calls, wearable readings and clinician follow-up are simulated. The [development branch](https://github.com/Galkenan/MindGuard/tree/development) contains the code and setup instructions.

## Planned screens

1. Home: PTSD check-in, medication reminders, data freshness, manual support button.
2. Trends: activity/sleep/mood relative to baseline, event history, missing data, explained changes.
3. Acute cue: possible distress, confirm/dismiss/skip and direct access to coping plan.
4. Personal coping: offline curated guidance, scripted supportive exchange, trusted contact chooser and simulated call/message.
5. Local recovery explorer: opt-in area/interests, fictional pottery/art/surf/peer support/clinic entries, activity vs clinical service and source/date.
6. Clinician overview: assigned synthetic patients, trends, confirmed events, medication confirmation status and review items.
7. Review detail: evidence, baseline, uncertainty, timestamps, acknowledge/resolve.
8. Consent and settings: granular collection, trusted contacts, location opt-out, pause, revoke, review of what's shared.

Use accessible layouts and neutral labels. The prototype provides no clinical diagnosis or emergency monitoring. Use fictional records and contact destinations. Usability testing remains open.

## What the demonstration computes

| Component | Input and behavior |
|---|---|
| Personal baseline | For each measure, use the 21 days before the displayed week. Require 14 observed reference days, five observed dates in the week and a current value. Missing days stay empty. |
| Change observation | Compare the latest three consecutive days to the reference median. Require each to cross the larger of twice the median absolute deviation and a fixed minimum in the specified direction. The illustrative minima are a drop of 1.5 hours of sleep, 2,000 steps or two mood/energy points, or a rise of two points in symptoms, avoidance or withdrawal. |
| Acute prompt | Of the five simulated readings, require at least four valid samples and five personal resting references. Suppress prompts when movement is present. Ask only when the last three valid samples are at least 30 bpm above the resting median. Pause prompts for 15 demo minutes. |
| Preference learning | When enabled, rank by posterior mean (helpful + 1) / (ratings + 2) for each tool. The selected preference breaks equal scores when tied for first. Accept at most one rating per support visit. Only presentation order changes. |
| Review workflow | Separate items for daily changes, reported distress and explicit requests. The most recent seven days of reports exclude future and expired entries. Withdrawal closes active items. Re-enabling access restores historical summaries but does not reopen closed items. |

All thresholds are invented for engineering tests. The demo cannot determine whether symptoms worsened clinically, identify a panic attack or establish that a tool works. The short check-in is not a validated PTSD instrument. The main research hypothesis remains open.

## Verification

The [model and interaction tests](https://github.com/Galkenan/MindGuard/tree/development/tests) cover simulated events, consent, review actions and missing measurements. Browser accessibility, clinical safety and live integrations require separate evaluation. See the [safety plan](../09-privacy-and-clinical-safety.md) and [evaluation plan](../08-data-and-evaluation.md).
