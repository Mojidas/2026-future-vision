# Building a New Prototype

## Steps

1. **Determine the next version number**
   Check existing folders in `src/prototypes/<username>/` and increment.

2. **Create the component file**
   ```
   src/prototypes/<username>/v<N>/index.tsx
   ```
   Starter:
   ```tsx
   export function PrototypeV<N>() {
     return (
       <div className="min-h-screen bg-muted text-foreground flex items-center justify-center">
         <p className="type-body-md">Prototype v<N></p>
       </div>
     )
   }
   ```

3. **Register in PrototypePage.tsx**
   Open `src/pages/PrototypePage.tsx` and add to the PROTOTYPES map:
   ```tsx
   '<username>/v<N>': lazy(() =>
     import('../prototypes/<username>/v<N>/index').then((m) => ({ default: m.PrototypeV<N> }))
   ),
   ```

4. **Create the Velite doc**
   ```
   content/prototypes/<username>/v<N>.md
   ```
   Required frontmatter:
   ```md
   ---
   name: v<N>
   description: One-line summary of what this prototype explores.
   status: draft
   order: <N>
   ---
   ```

5. **Verify**
   Run `bun run dev`. Navigate to `/prototype/<username>/v<N>/run`. Confirm it loads without errors.

6. **Run checks**
   ```
   bun run lint
   bun run build
   ```
   Fix any errors before finishing.
