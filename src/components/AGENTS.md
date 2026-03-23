---
description: Rules for shared components in src/components/. Use when creating or editing component files.
alwaysApply: true
---

# Components

- **local/** — Shell and chrome: AppLayout, Sidebar, MarkdownBody. New site-wide UI goes here.
- Use `gts-central-library` first (`Button`, `TextInput`, `SearchBar`, `Icon`). See `.claude/skills/gts-central-library/SKILL.md`.
- Map Figma tokens to GTS semantic classes. No inline CSS vars. No external UI kits.
- Extract from prototypes into `local/` only when used in 2+ places — see `.claude/skills/prototypes/references/reuse-and-evolution.md`.
