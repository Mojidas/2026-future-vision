# Prototype Template Rules

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4 via `@tailwindcss/postcss`
- `gts-central-library` npm package
- Package manager: `bun`

## Required Global CSS

- Keep one global CSS file at `src/index.css`
- File content must be:

```css
@import "tailwindcss";
```

## Required Import Order

In `src/main.tsx`, keep these imports in this order:

```ts
import "./index.css";
import "gts-central-library/styles.css";
```

## Design System Rules

1. Build Tailwind-first with GTS tokens/utilities.
2. Prefer semantic classes: `bg-background`, `text-foreground`, `border-border`, `ring-ring`.
3. Do not use inline CSS variable expressions in `className` or `style`.
4. If an exact utility is missing, use the closest existing primitive token/utility.
5. Do not add external UI kits (`shadcn`, `MUI`, `Chakra`, etc.).
6. Implement desktop-first, then complete a responsive/mobile pass.

## Commands

- `bun install`
- `bun run dev`
- `bun run build`
- `bun run lint`

## Skills

Use `gts-library-workflows` only when modifying the gts-central-library repo itself.
