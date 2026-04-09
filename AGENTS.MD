---
description: Project-wide rules, stack, and conventions for the GTS prototype playground.
alwaysApply: true
---

# GTS Prototype Playground

Shared prototyping workspace for exploring GTS design system patterns, layouts, and interactions.

Package manager: `bun`.

## Stack

- Vite + React 19
- React Router v7
- Velite (content collections from Markdown)
- Tailwind CSS v4
- GTS central library (design system — components, tokens, icons)

## Structure

```
src/
  prototypes/
    <username>/
      v1/index.tsx      ← prototype component
      v2/index.tsx
      ...
  pages/
    PrototypePage.tsx   ← PROTOTYPES registry (add new versions here)
  components/local/     ← shared local components (used in 2+ places)
content/
  prototypes/
    <username>/
      v1.md             ← Velite doc for each prototype
  docs/                 ← general project docs
.claude/
  commands/             ← slash commands (/new-prototype, /new-doc)
  skills/               ← skill knowledge files (documentation, gts-central-library, prototypes, react, git)
```

## Conventions

- New prototypes go in `src/prototypes/<username>/v<N>/index.tsx`
- Export a named function: `export function PrototypeV<N>() { ... }`
- Register in `src/pages/PrototypePage.tsx` PROTOTYPES map with key `<username>/v<N>`
- Add a corresponding Velite doc at `content/prototypes/<username>/v<N>.md`
- Use GTS central library components and tokens — no external UI kits, no inline CSS vars
- Do not edit other prototypes or unrelated files unless explicitly asked

## Skills

Skills live in `.claude/skills/<name>/SKILL.md` with detailed content in `references/` subdirectories. Keep SKILL.md as a ToC; put detailed content in `references/`. When user corrects agent behavior, update the relevant skill file.

## Before Finishing

Always run these checks before reporting done:

1. `bun run lint` — fix any lint errors
2. `bun run build` — confirms TypeScript + build pass
3. Confirm prototype files are in the correct version folder
4. Summarize what changed and why

## Cursor Cloud specific instructions

- **Dev server**: `bun run dev` starts Vite on port 5000 (`0.0.0.0`). Velite content build runs automatically as a Vite plugin on startup and on markdown file changes.
- **No external services needed** — pure frontend SPA with no databases, Docker, or backend APIs.
- **bun** must be on `$PATH`; the update script ensures it is installed and sets `$BUN_INSTALL`/`$PATH`. If `bun` is missing at runtime, run `curl -fsSL https://bun.sh/install | bash` and re-source.
- See `package.json` scripts for standard `dev`, `build`, `lint`, and `preview` commands.
