# Reuse and Evolution

## When to extract

Extract a piece from a prototype into `src/components/local/` when:
- It appears in 2 or more prototypes
- It is stable enough that copy-pasting would create drift

Keep it inside the prototype folder when:
- It is specific to one question
- It will likely be thrown away

## Where extracted components live

```
src/components/local/
  <ComponentName>/
    index.tsx
```

Use the same GTS token system and Tailwind classes as the prototype. No new styling systems.

## Path to GTS library

Propose a component for the GTS central library when:
- It solves a general problem, not a prototype-specific one
- It is visually polished and follows GTS conventions
- It has been validated in at least one prototype

Do not push prototype-quality work directly into the library. Prototypes are for exploration; the library is for production.
