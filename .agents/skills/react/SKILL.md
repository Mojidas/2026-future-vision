---
name: react
description: React performance patterns for Vite apps. Use when writing or refactoring React components, data fetching, or optimizing bundle size.
---

# React Performance (Vite)

Minimal patterns for this template. For full guide, use a global React performance skill.

## Bundle

- Import directly from source, avoid barrel files (e.g. `lucide-react/dist/esm/icons/check` not `lucide-react`)
- Use `React.lazy` + `Suspense` for heavy components not needed on initial render

## Data Fetching

- `Promise.all()` for independent fetches—never sequential await when parallel possible
- Defer await into branches where actually used

## Composition

- Prefer compound components for flexible, composable UI (e.g. `Card.Header`, `Card.Body`, `Card.Footer`)
- Use context for shared state within compound groups; keep API surface small

## Re-renders

- Derive state during render; avoid effect + setState for prop sync
- Functional setState when new state depends on previous
- Lazy init: `useState(() => expensive())` for costly initial values

## Do Not

- Wrap simple primitive expressions in useMemo
- Subscribe to full objects in effects when only one field needed—use `obj.id` in deps
