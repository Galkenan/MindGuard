# Patient companion, acute support and local recovery explorer

The [English demo](prototype/README.md) implements a synthetic subset. The design below also describes future clinical review, device integration and verified resources.

## Patient journey
1. An acute cue (possible distress, no diagnosis) or self-initiated help opens the support screen. Detecting distress is not a prerequisite for help.
2. Ask optionally how the person feels. Allow confirm, dismiss, silence cues or indicate uncertainty. Avoid repetitive prompts; never assume non-response means safety or distress.
3. Offer a personalized, clinician-reviewed coping plan: grounding or calming exercises selected in advance, orientation prompts, a quiet space option if appropriate, and an accessible stop/skip control. Do not perform trauma exposure, give medical advice or insist on a specific technique.
4. Provide supportive conversation (scripted/curated in MVP; bounded AI in later phase) and show human support choices. The assistant is not a therapist, emergency responder or substitute for a real person.
5. Patient may choose a trusted friend/family member and preview a message or initiate a call. MVP actions simulated with fictional contacts. Future real use requires explicit contact selection, consent and user initiation; do not silently send sensitive data. A plan can include a clinician review request; no promise of immediate response. An emergency pathway must not depend on the detector or a clinician acknowledgment.
6. Record only minimum consented event/context and chosen action; clinician sees reviewable summary, not an automatic diagnosis. No transcript storage by default.

## Local recovery explorer
Provide optional discoverable resources: peer support groups, trauma-informed services, community rehabilitation, pottery/art workshops, surf or other supervised activity, nature walks and social activity. Examples are categories, not verified providers or evidence that any one activity treats PTSD. Clearly label qualified clinical services separately from general wellbeing activities; patient and clinician decide suitability.

Input: manually entered city/region, preferences, accessibility, schedule, cost and language. Device location optional, coarse and consented, never required. Output: filtered, sourced listings with last-verified date and public provider contact; no automatic enrollment, payment, treatment selection or sharing of health data. Prototype uses fictional entries clearly labeled; live sources are later. Rank by user preferences, not inferred clinical severity; never invent availability or credentials.

## Research and usability evaluation
Test one-tap access, false prompt dismissal, offline availability, contact preview and failure, stale listing and location opt-out. Measure task completion, comprehension, accessibility and alert burden in a synthetic usability exercise; clinical efficacy and therapeutic outcomes require a separate approved study.

See [requirements](06-requirements.md), [detailed design](07-detailed-design.md), [privacy/safety](09-privacy-and-clinical-safety.md).
