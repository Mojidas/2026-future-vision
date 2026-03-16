---
name: git
description: Git workflow for commits, branching, and GitHub issues. Use when committing, creating branches, or linking work to issues.
---

# Git

## Commits

- Conventional format: `type: description` (e.g. `feat: add Card component`, `fix: correct focus styles`)
- Types: feat, fix, docs, refactor, style, perf, test, chore
- Imperative mood, ~50 chars for subject

## Branching

- Branch from main; use descriptive names: `feat/card-component`, `fix/button-focus`
- Keep branches short-lived; merge when done

## GitHub Issues

- Reference issues in commits: `fix: resolve focus ring (#123)` or `Closes #123` in body
- Create issue before non-trivial work; link branch/PR to issue
