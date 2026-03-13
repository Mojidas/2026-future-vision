---
name: Size Selector
description: PDP size selection flow with availability states and size guide drawer.
status: draft
order: 3
---

## Overview

A product detail page focused entirely on the size selection step — the most critical interaction before add-to-bag. Everything else (images, description, reviews) is stripped back so the size UX can be evaluated in isolation.

## What's in it

- **Colour swatches** — three options as numbered tiles. Active state uses a 2px border on the foreground token.
- **Size grid** — full UK 6–12 run. Sold-out sizes are strikethrough, disabled, and use a muted background to distinguish them from available sizes.
- **Inline validation** — "Please select a size" error replaces the label text on attempted add without selection, then clears after 1.8 seconds.
- **Size guide drawer** — slides in from the right. Contains a UK / EU / US / CM conversion table. Closes on overlay click or ✕.
- **Add to Bag + Wishlist** — stacked CTAs. Add to Bag shows "Added to Bag ✓" for 2 seconds on success.

## Questions to answer

- Is the sold-out treatment (strikethrough + muted tile) immediately understood, or does it need an explicit label?
- Drawer vs modal vs inline accordion for the size guide — which fits the overall page flow?
- Should the error state ("Please select a size") be more prominent — e.g. a red border on the size grid, not just the label?
- On mobile, should size tiles be larger for easier tap targets?
