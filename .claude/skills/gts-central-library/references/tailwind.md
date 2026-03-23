# Tailwind

- Use Tailwind v4: `tailwindcss` + `@tailwindcss/postcss`
- One global stylesheet with `@import "tailwindcss";`
- Do not use `@tailwind base; @tailwind components; @tailwind utilities;` (v4 uses `@import "tailwindcss"`)
- Keep Tailwind app css import before GTS css
- Avoid alternate Tailwind processing paths that reprocess library CSS

## Token preference

- Prefer tokens over hardcoded values in all Tailwind classes. See `references/tokens.md` — use semantic tokens for colors, typography, spacing, radius, border.
- Exception: layout values (max-width, fixed heights, aspect ratios, etc.) when no token exists. When introducing such a hardcoded value, **flag it to the user**.
