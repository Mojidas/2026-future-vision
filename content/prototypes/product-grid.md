---
name: Product Grid
description: Browsable product listing with filters, sorting, and quick-add to bag.
status: draft
order: 2
---

## Overview

A filterable, sortable product listing page. The focus is on how category navigation and product cards work together at different grid densities.

## What's in it

- **Category filters** — sidebar with All, Running, Training, Lifestyle, Football. Active state uses an inverted fill.
- **Sort toggle** — four options rendered as inline button chips. No dropdown used deliberately — worth discussing whether that scales.
- **Product cards** — name, colour, category label, price, and optional New/Sale badge. No product image placeholder beyond a text mark.
- **Add to Bag** — instant "Added ✓" confirmation that resets after 1.2 seconds.

## Questions to answer

- Does the filter sidebar work better as a horizontal pill row on mobile, or should it collapse into a drawer?
- Are four sort options the right number, or is a `<select>` cleaner?
- How many grid columns is right at each breakpoint — currently 4 → 3 → 2 → 1?
- Is the "Added ✓" confirmation visible enough, or does it need a toast?
