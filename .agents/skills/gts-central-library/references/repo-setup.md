# Repo Setup (Vite)

**index.css:**
```css
@import "tailwindcss";
```

**main.tsx** (strict order):
```ts
import "./index.css";
import "gts-central-library/styles.css";
```
Import GTS css exactly once at app root.

**vite.config.ts** — If duplicate React/runtime issues:
```ts
resolve: { dedupe: ["react", "react-dom"] }
```

Do not import GTS css from multiple routes or components.
