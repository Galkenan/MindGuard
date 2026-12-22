# Working on MindGuard

| Branch | What belongs here |
| --- | --- |
| [`main`](https://github.com/Galkenan/MindGuard/tree/main) | Project definition, research, requirements, design, roadmap, meeting notes and demo videos |
| [`development`](https://github.com/Galkenan/MindGuard/tree/development) | Application source, local setup, walkthrough and automated tests |

For routine solo work, commit directly to the branch that owns the change. If a feature changes the design, update its document on `main` and link to the implementation on `development`. Keep the two branches separate. A full branch merge would mix their files and could remove documentation.

## Research and testing

- Link a requirement, issue, or experiment to each change. Record tests and known limitations.
- Never commit credentials, real or restricted patient data, location traces, raw sensor recordings, or identifiable notes.
- Keep data access and licenses in a manifest. Mark synthetic fixtures clearly.
- Document reproducibility (config, random seed, software versions, split and metrics).
- Do not claim a clinical benefit or passed test before evidence exists.
- For changes to alerts or data access, include privacy/safety considerations and negative tests.
- Supervisor/teammate approval process to be confirmed.
