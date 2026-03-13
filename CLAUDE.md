# GTS Prototype Template

## Adding a New Prototype

1. Create `content/prototypes/<name>.md`:
   ```md
   ---
   name: My Prototype
   description: What this explores.
   status: draft
   order: 2
   ---
   ```

2. Create `src/prototypes/<name>/index.tsx` with a named export:
   ```tsx
   export function PrototypeName() {
     return <div>...</div>
   }
   ```

3. Register in `src/pages/PrototypePage.tsx`:
   ```ts
   const PROTOTYPES = {
     v1: lazy(...),
     myname: lazy(() => import('../prototypes/myname/index').then(m => ({ default: m.PrototypeName }))),
   }
   ```

The hub card at `/` appears automatically. The prototype is accessible at `/prototype/<name>`.

## Conventions

- Use GTS semantic classes: `bg-background`, `bg-muted`, `text-foreground`, `border-border`, `ring-ring/20`
- Use `type-heading-lg` / `type-body-lg` for typography
- Import components from `gts-central-library`
- Status values: `draft` | `ready` | `archived`
