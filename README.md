# MindGuard AI

[Project and videos](https://github.com/Galkenan/MindGuard/tree/main#readme) · [Requirements](https://github.com/Galkenan/MindGuard/blob/main/docs/06-requirements.md) · [Demo logic](https://github.com/Galkenan/MindGuard/blob/main/docs/prototype/README.md#what-the-demonstration-computes) · [Tests](tests/)

This is the `development` branch. It contains the offline patient companion and psychiatrist dashboard. The project documents and videos live on [`main`](https://github.com/Galkenan/MindGuard/tree/main). Keep app changes here and update planning documents there.

## Run locally

1. [Download the development branch](https://github.com/Galkenan/MindGuard/archive/refs/heads/development.zip) and extract the archive, or run `git switch development` in an up-to-date clone.
2. Open [demo/index.html](demo/index.html) from your local copy in a browser. Keep the files in [demo/](demo/) together. GitHub displays the source code.
3. Choose **Today** for the patient view or **Psychiatrist** for the review queue.

No build, account or API key is required. To serve the demo locally, run `python3 -m http.server 8000 --directory demo --bind 127.0.0.1` from the repository root and open [localhost](http://127.0.0.1:8000).

This English demo uses two fictional profiles and a fixed day, December 21, 2026. State lives in one tab and resets on reload. Use synthetic inputs only. No network requests to services, background monitoring, real calls, messages, live chat, device permissions or actual medical care.

## Five-minute walkthrough

1. **Today → Get support** works without measurements. Try Grounding and stop at any step. Choose Guided chat and select a feeling. Preview a call or message to a fictional contact, then simulate a failure. No one is contacted.
2. **My plan** chooses the first tool and contact. Optionally enable learning, finish a tool and rate it. Turning learning off clears the ratings. Disable the sensor and check that Get support is still available.
3. **Today → Live signal simulator** with the sensor enabled. Try Exercise and Poor signal, then High pulse at rest. Dismiss the prompt, advance 15 minutes and run again. Confirming distress opens support. Skipping leaves the prompt unconfirmed. A manual report and a request to the simulated review queue are separate actions.
4. **Today → Start check-in** records any subset of symptoms, avoidance, social withdrawal, mood and energy. Open the medication reminder and record or clear a self-report. Change the reminder time in My plan and advance the demo clock. The in-app reminder reflects one daily occurrence. It sends no push notifications.
5. **Trends** displays sample coverage, weekly and prior medians, daily values, reported medication status and event counts. **Psychiatrist** switches between two sample profiles and shows review evidence. Acknowledge and complete a review. Stop sharing in My plan and verify that Noam disappears from this view.
6. **Explore** filters fictional listings by manually chosen region, interest, cost and wheelchair access. Try Central and Art for pottery, or North and Ocean for guided surfing. Favorites are session-only. The catalog has no live providers, verified credentials or referral function.

## Verification and limitations

Run `node --test tests/*.test.js` with Node 22 or later. No packages are required. The model tests use synthetic fixtures. Flow tests execute the real UI handlers against a minimal document adapter. They cannot establish visual quality, keyboard accessibility, browser compatibility or security. Manually check responsive layouts, focus, Escape, offline loading and contrast before a presentation.

The profile selector demonstrates views only. It has no secure login, server authorization, persistence, audit log or staff monitoring. Never use it with real records. Clinical review of all content, a real response protocol and evaluation with linked longitudinal data remain outstanding. See [safety](https://github.com/Galkenan/MindGuard/blob/main/docs/09-privacy-and-clinical-safety.md) and [evaluation](https://github.com/Galkenan/MindGuard/blob/main/docs/08-data-and-evaluation.md).

Content references include [VA PTSD Coach grounding](https://www.ptsd.va.gov/apps/ptsdcoachonline/tools/be-in-the-moment/pages/page-2.html), [VA PTSD Coach](https://www.ptsd.va.gov/appvid/mobile/ptsdcoach_app.asp) and [NHS emergency symptoms](https://www.nhs.uk/conditions/heart-attack/). These sources have not reviewed or endorsed this demo.
