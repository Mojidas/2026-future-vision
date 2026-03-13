---
title: Size Selector
description: PDP size selection flow with availability states and size guide drawer.
order: 3
---

## Overview

Documents the design decisions behind the Size Selector prototype.

## Size grid

Sizes are rendered as a 4-column grid of tiles. The tile states are:

| State | Treatment |
|---|---|
| Available, unselected | White background, `border-border` |
| Available, selected | Inverted fill (`bg-foreground`, `text-background`) |
| Sold out | Muted background, strikethrough text, `cursor-not-allowed` |

The selected state uses the foreground token rather than a brand colour so it works correctly in both light and dark themes without modification.

## Validation

Validation is intentionally minimal — the label text changes to "Please select a size" and the error clears after 1.8 seconds. This is a soft prompt rather than a blocking error. If research shows users frequently miss it, consider adding a red ring to the size grid container.

## Size guide drawer

The drawer slides in from the right and contains a static conversion table (UK / EU / US / CM). It closes on overlay click or the ✕ button. It does not close on selecting a size — the assumption is that users may want to refer back to the table.

The drawer is rendered inline as a fixed overlay, not in a portal. Test whether this causes stacking context issues if a sticky header is added.

## Colour swatches

Swatches are currently numbered tiles rather than colour chips because there is no real product imagery to sample from. In a real PDP these would be circular swatches with the actual colourway or a thumbnail.
