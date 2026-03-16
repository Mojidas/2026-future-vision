# Velite — How to Figure It Out

## Where to look

- **Schema** — `velite.config.ts` defines all collections, patterns, and field types. Read it for the source of truth.
- **Generated output** — `.velite/*.json` holds the built content. Inspect to see the shape of each collection.
- **Imports** — Grep for `@content` or `from '@content'` to see how collections are consumed in the app.

## Velite docs

For schema types (`s.string()`, `s.number()`, `s.raw()`, `s.enum()`, `s.path().transform()`), check the [Velite documentation](https://velite.dev) or the package source.
