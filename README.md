# GTS Component Playground Template

A React + Vite + Tailwind CSS v4 prototype template for quickly building and testing UI ideas with adidas GTS design tokens.

## Overview

This template uses `gts-central-library` for shared styles and semantic color tokens. Build and test UI component ideas without setup friction—Tailwind v4 and GTS styles are preconfigured.

## Stack

- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4 with PostCSS, plus GTS Central Library tokens
- **Package Manager**: bun

## Quick Start

```bash
bun install
bun run dev
```

Dev server runs on `http://0.0.0.0:5000`. Build with `bun run build`, lint with `bun run lint`.

## Project Structure

| File | Purpose |
|------|---------|
| `src/main.tsx` | App entry; imports CSS and mounts React |
| `src/index.css` | Global styles (`@import "tailwindcss"`) |
| `src/App.tsx` | Main application component |
| `vite.config.ts` | Vite config (dev server port 5000, GTS alias) |

## Cursor + Figma

This template is optimized for Cursor-driven design-to-code workflows:

1. **Enable Figma MCP** – Connect the Figma MCP server for design context and screenshots.
2. **Provide Figma URLs** – Use format `https://figma.com/design/:fileKey/:name?node-id=X-Y`.
3. **AI guidance** – `AGENTS.md` and `.cursor/rules/` define project conventions.

## Example Prompts

- "Implement this Figma design: [URL]"
- "Add a prototype screen for [feature]"
- "Create a component matching this Figma frame: [URL]"

## Design System

Follow GTS rules in `AGENTS.md`:

- Use semantic classes: `bg-background`, `text-foreground`, `border-border`, `ring-ring`
- Implement desktop-first, then complete a responsive/mobile pass
- Do not add external UI kits (shadcn, MUI, Chakra, etc.)
