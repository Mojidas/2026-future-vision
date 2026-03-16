---
name: prototypes
description: Use when creating, iterating on, or sharing UI prototypes in this repo, including setting up new prototype versions and evolving shared components.
---

# GTS Prototypes

## Overview

How we use prototypes in this repo: fast visual exploration grounded in GTS, with a clear path from throwaway experiments to reusable components.

## When to Use

- **New prototype work**: Spiking on a flow, layout, or interaction before productionizing.
- **Versioning prototypes**: Creating `v2`, `v3`, etc. to explore variations without trashing `v1`.
- **Evolving components**: Extracting pieces from a prototype into shared components or the GTS central library.
- **Sharing for feedback**: Preparing prototypes for review, handoff, or async discussion.

Avoid this workflow for:

- Backporting changes into the main app shell (use existing page/component skills instead).
- Minor visual tweaks to already-production components.

## References

- `references/ideology.md` — why we prototype, one-question-per-version, and the path to production.
- `references/folder-versioning.md` — folder layout under `src/prototypes`, version naming, and entry-point conventions.
- `references/building.md` — how to set up a new prototype version in practice.
- `references/reuse-and-evolution.md` — when and how to promote prototype pieces into shared components.
- `references/sharing-and-handoff.md` — how to name, document, and share prototypes for review.
- `references/cleanup.md` — how and when to retire, archive, or delete old prototypes.
