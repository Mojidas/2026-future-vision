---
project: mens-running
title: Brief
description: Project brief and scope.
order: 0
---

## Overview

The Men's Running Collection microsite exists to validate new PLP and PDP patterns before they ship to adidas.com. Analytics show that the current product listing has a 12% higher bounce rate than lifestyle categories, and the PDP size selection step accounts for ~18% of abandoned carts. We need to test alternatives without affecting production traffic.

## Problem statement

- **PLP**: Category filters and sort controls feel disconnected; users report difficulty narrowing to "just running shoes"
- **PDP**: Size selection is unclear — sold-out states and size guide access are frequent support topics
- **Conversion**: Add-to-bag feedback is minimal; users aren't sure if the action succeeded

## Goals

- Reduce PLP bounce by testing filter layout (sidebar vs. horizontal pills) and sort visibility
- Improve PDP size selection clarity — clearer sold-out treatment, easier size guide access
- Validate add-to-bag feedback patterns (in-button vs. toast vs. cart flyout)

## Constraints

- Must use GTS design tokens and gts-central-library components — no custom design system
- Desktop-first; mobile refinements in a follow-up phase
- No backend integration — prototypes use static mock data only
- Timeline: 2 sprints for v1–v3, then review and decide on production rollout
