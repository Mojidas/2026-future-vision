# GTS Component Playground Template

## Overview
A React + Vite + Tailwind CSS v4 prototype template for quickly building and testing UI component ideas with GTS design tokens. Uses the `gts-central-library` for shared styles and semantic color tokens.

## Project Architecture
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4 with PostCSS, plus GTS Central Library tokens
- **Entry Point**: `src/main.tsx` → `src/App.tsx`
- **Static Assets**: `public/`

## Key Files
- `vite.config.ts` - Vite configuration (dev server on port 5000, alias for gts styles)
- `src/index.css` - Global styles importing Tailwind and GTS library styles
- `src/App.tsx` - Main application component
- `postcss.config.mjs` - PostCSS config with Tailwind plugin

## Development
- Dev server runs on `0.0.0.0:5000`
- Run with `npm run dev`
- Build with `npm run build` (outputs to `dist/`)

## Recent Changes
- 2026-02-11: Initial Replit setup, configured Vite for port 5000 with allowedHosts
