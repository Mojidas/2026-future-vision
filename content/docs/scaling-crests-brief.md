---
project: scaling-crests-logos-positioning
title: Project Brief
date: 2026-03-23
description: Scope and goals for logo size and placement.
order: 2
---

## Overview

This project prototypes a better logo sizing and placement flow. Today, users can upload artwork, but they cannot reliably define final printed size and position inside placement zones.

## Problem statement

- **No predictable final output**: Users cannot tell if uploaded artwork will print at the intended size.
- **Placement controls are limited**: Most placements end up auto-scaled to center rather than intentionally positioned.
- **Manual rework is common**: Teams often handle size and position exceptions by email, then redo work for re-orders.
- **Approval is unclear**: We do not give users a trustworthy way to approve print-accurate dimensions before production.

## Why this matters

- **Factory consistency risk**: Execution methods vary by factory, so vague specs can lead to inconsistent results.
- **Repeatability risk**: Re-orders are hard to reproduce when the original placement intent is not explicitly captured.
- **Operational cost**: Manual clarification loops create avoidable work for artwork and production teams.
- **Business impact**: Federations and serious clubs need exact embellishment standards, not best-effort scaling.

## Goals

- Let users define both artwork size and position within placement limits.
- Show a clear visual and numeric preview of what will be produced.
- Capture minimum and maximum size rules per product and placement.
- Reduce manual handoffs by producing clearer execution-ready specs.

## Constraints

- Initial focus is logo workflows, then broader embellishment coverage.
- Primary review context is desktop; mobile behavior is a later phase.
- Output must be clear enough for handoff without extra interpretation.
- Changes should reduce manual clarification between commercial and production teams.

## Notes from discovery

- Maximum dimensions are placement-specific.
- Minimum dimensions are known in parts of the organization, but not consistently represented in the current flow.
- Relative artwork size may look correct in library previews but does not consistently match garment rendering.
- A fast interim improvement is to attach explicit size and placement notes to artwork metadata while full tooling is validated.
