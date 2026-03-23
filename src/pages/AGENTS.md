---
description: Rules for page components in src/pages/. Use when creating or editing page-level files.
alwaysApply: true
---

# Pages

- Page-level layout and routing only — no business logic.
- Desktop-first, then responsive pass.
- Pages are thin wrappers: they load data and pass it to components.
- Do not put reusable UI in pages — extract to `src/components/local/`.
