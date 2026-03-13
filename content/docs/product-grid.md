---
title: Product Grid
description: Browsable product listing with filters, sorting, and quick-add to bag.
order: 2
---

## Overview

Documents the design decisions behind the Product Grid prototype.

## Filter pattern

The category filter uses a sidebar on desktop. Each filter is a full-width button with an inverted fill on the active state. On mobile the sidebar disappears and filters become a scrollable horizontal pill row.

The current implementation has the filter as **client-side only** — all products are loaded upfront and filtered in React state. A real implementation would drive this from query params so filtered URLs are shareable.

## Sort options

Sort is rendered as inline button chips rather than a `<select>`. This keeps the interaction visible and scannable but may not scale beyond four or five options. Consider a `<select>` or a dropdown if more sort dimensions are added (e.g. Rating, Most Popular).

## Product card anatomy

Each card contains: category label, product name, colour description, price, optional badge (New / Sale), and an Add to Bag action. There is intentionally no product image — the placeholder text mark (`ULTRA`, `SAMBA` etc.) stands in for the image region to evaluate layout proportions without photography.

## Add to Bag confirmation

The current confirmation is an in-button state change ("Added ✓") that resets after 1.2 seconds. No toast or cart flyout is triggered. Decide whether this is sufficient feedback or whether a persistent cart indicator is needed.
