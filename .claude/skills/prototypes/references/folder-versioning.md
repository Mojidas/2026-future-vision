# Folder Versioning

## Layout

```
src/prototypes/
  <username>/
    v1/
      index.tsx     ← exports PrototypeV1
    v2/
      index.tsx     ← exports PrototypeV2

content/prototypes/
  <username>/
    v1.md           ← Velite doc (slug: username/v1)
    v2.md
```

## Naming rules

- Username folder: matches the person's username (e.g. `jonny`)
- Version folder: `v<N>` — always lowercase, always numeric increment
- Export: `export function PrototypeV<N>()` — named export, PascalCase
- Version number tracks **the question being asked**, not time or effort

## Entry points

Each prototype needs **three registrations**:

1. `src/prototypes/<username>/v<N>/index.tsx` — the component file
2. `src/pages/PrototypePage.tsx` PROTOTYPES map — key is `<username>/v<N>`
3. `content/prototypes/<username>/v<N>.md` — the Velite doc (slug auto-generated as `username/vN`)

The route `/prototype/<username>/v<N>/run` works automatically once the PROTOTYPES map is updated.

## Sidebar grouping

The sidebar automatically groups prototypes by username from the slug's first segment. No extra configuration needed.
