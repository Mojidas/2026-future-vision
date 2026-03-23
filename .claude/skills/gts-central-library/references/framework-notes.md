# Framework Notes

## Next.js (App Router or Pages Router)
- Import `gts-central-library/styles.css` once in root global entry:
  - App Router: `app/layout.tsx`
  - Pages Router: `pages/_app.tsx`
- Do not import global css from leaf pages/components

## Lovable
- Follow Vite guidance (see repo-setup.md)
- Verify semantic utilities resolve: `bg-background`, `text-foreground`, `border-border`, `ring-ring`
- Keep single source of truth when migrating from shadcn globals
