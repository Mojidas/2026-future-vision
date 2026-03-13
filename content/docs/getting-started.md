---
title: Getting Started
description: How to add and manage prototypes in this template.
order: 1
---

# Getting Started

This template supports multiple independent prototypes, a hub page to launch them, and documentation pages driven by Markdown files.

## Adding a New Prototype

1. **Create the content file** — add `content/prototypes/<name>.md` with frontmatter:

   ```md
   ---
   name: My Prototype
   description: What this prototype explores.
   status: draft
   order: 2
   ---
   ```

2. **Create the component** — add `src/prototypes/<name>/index.tsx` with a named export:

   ```tsx
   export function PrototypeName() {
     return <div>Your prototype here</div>
   }
   ```

3. **Register it** — add the entry to `PROTOTYPES` in `src/pages/PrototypePage.tsx`:

   ```ts
   const PROTOTYPES = {
     v1: lazy(() => import('../prototypes/v1/index').then(m => ({ default: m.PrototypeV1 }))),
     myname: lazy(() => import('../prototypes/myname/index').then(m => ({ default: m.PrototypeName }))),
   }
   ```

The hub card appears automatically once the content file exists.

## Status Values

- `draft` — work in progress, shown with a Draft badge
- `ready` — complete and reviewable
- `archived` — hidden from active work but preserved

## Adding Documentation

Add `.md` files to `content/docs/` with frontmatter (`title`, `order`) and a markdown body. They appear automatically in the hub's Docs section.
