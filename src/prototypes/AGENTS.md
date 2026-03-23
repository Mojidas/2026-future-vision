---
description: Rules for prototype components in src/prototypes/. Use when creating or editing prototype files.
alwaysApply: true
---

# Prototypes

- Each team member has their own folder: `src/prototypes/<username>/`
- Each version lives in `<username>/v<N>/index.tsx` and exports `PrototypeV<N>`.
- Each version answers **one question** — see `.claude/skills/prototypes/references/ideology.md`.
- After creating a new version, register it in `src/pages/PrototypePage.tsx` PROTOTYPES map with key `<username>/v<N>`.
- Add a matching Velite doc at `content/prototypes/<username>/v<N>.md`.
- Use GTS central library components and tokens. No one-off styles.
- Full workflow: `.claude/skills/prototypes/references/building.md`.
- Use `/new-prototype` command to scaffold the next version.
