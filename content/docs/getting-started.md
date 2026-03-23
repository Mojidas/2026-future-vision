---
project: mens-running
title: Getting Started
description: How to add and manage prototypes in this template.
order: 1
---

# Getting Started

This microsite uses versioned prototypes (v1, v2, v3…). The Documentation section includes the project Brief, User journeys, and design notes for each version.

## Adding a New Prototype

1. **Create the content file** — add `content/prototypes/v<n>.md` with frontmatter:

   ```md
   ---
   name: v4
   description: What this prototype explores.
   status: draft
   order: 4
   ---
   ```

2. **Create the component** — add `src/prototypes/v<n>/index.tsx` with a named export:

   ```tsx
   export function PrototypeV4() {
     return <div>Your prototype here</div>
   }
   ```

3. **Register it** — add the entry to `PROTOTYPES` in `src/pages/PrototypePage.tsx`:

   ```ts
   const PROTOTYPES = {
     v1: lazy(() => import('../prototypes/v1/index').then(m => ({ default: m.PrototypeV1 }))),
     v4: lazy(() => import('../prototypes/v4/index').then(m => ({ default: m.PrototypeV4 }))),
   }
   ```

The sidebar entry appears automatically once the content file exists.

## Status Values

- `draft` — work in progress, shown with a Draft badge
- `ready` — complete and reviewable
- `archived` — hidden from active work but preserved

## Adding Documentation

Add `.md` files to `content/docs/` with frontmatter (`title`, `order`) and a markdown body. They appear automatically in the Documentation section.
