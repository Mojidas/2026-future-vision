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

## Composition & Hooks

- Prefer compound components for flexible, composable UI (e.g. `Card.Header`, `Card.Body`, `Card.Footer`)
- Use context for shared state within compound groups; keep API surface small
- When extracting reusable behavior, create shared hooks in `src/hooks` (e.g. `useIsMobile`) instead of defining ad‑hoc hooks inline in components
- Prefer using an existing shared hook over adding new inline `useState` / `useEffect` logic when the behavior already exists

## State Management

- For simple, isolated bits of state, `useState` is fine
- When state grows complex (multiple related values, branching transitions, or action types), prefer `useReducer` over many `useState` calls
- Model reducer state around a single cohesive domain object instead of scattered primitives
- Keep reducer logic pure and colocate it with the component or hook that owns the behavior (e.g. `useXyz` with an internal reducer)

## Re-renders

- Derive state during render; avoid effect + setState for prop sync
- Functional setState when new state depends on previous
- Lazy init: `useState(() => expensive())` for costly initial values

## Do Not

- Wrap simple primitive expressions in useMemo
- Subscribe to full objects in effects when only one field needed—use `obj.id` in deps
