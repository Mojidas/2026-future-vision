# Guardrails

- gts-central-library = styling source of truth
- Keep app behavior/routing unchanged; local CSS minimal
- No duplicate semantic variable systems
- Prefer GTS components (`Button`, `TextInput`, `SearchBar`, `Icon`) over one-off styles
- Shadcn compatibility: GTS maps semantic vars (`--background`, `--foreground`, etc.). When migrating, remove duplicate semantic layers and keep single source of truth.

## Token Preference

- **Prefer tokens over hardcoded values** in Tailwind classes (colors, spacing, typography, radius, border). Use semantic tokens (`bg-background`, `text-foreground`, `gap-md`, `type-body-sm`, etc.) from `references/tokens.md`.
- **Exception:** Layout values (max-width, fixed heights, aspect ratios, etc.) when no token exists. Use these only when necessary; **flag to the user** when you introduce a hardcoded layout value so they can add a token or approve the exception.

## Do Not

- Inline CSS vars in `className` or `style`
- Add MUI, Chakra, or external UI kits (shadcn schema compatible)
- Import GTS css from multiple routes or components
- Add external icon packages — use `Icon` from the library
