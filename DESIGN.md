---
name: "Route Finder — Warm Cartographic System"
description: "A crisp, light-first cartographic design system pairing warm terracotta-ochre surfaces with cobalt accents and humanist transit typography."
---

## Overview

Route Finder is a focused, map-first navigation utility designed for commuters, travelers, and urban explorers planning point-to-point journeys. The visual direction pairs a warm editorial paper-white ground with deep ochre-amber primary actions and cobalt secondary accents, replacing heavy dark chrome with calm, high-legibility spatial clarity. The tone is **Modern / Utility-Editorial**: crisp modular geometry, hairline tonal borders, and generous breathing room around search controls so the interactive map remains the undisputed hero.

## Colors

The palette derives from a warm terracotta-ochre primary (`#903F00` / `#B45309`) that nods to the app's original burgundy heritage while elevating it into a bright, daylight-readable cartographic surface (`#FFF8F6`). Cobalt (`#3755C3` / `#1E40AF`) serves as the secondary accent for route lines, active map markers, and informational highlights.

- **Primary:** Warm ochre-amber (`#903F00` in light mode, `#B45309` container) for primary search actions and active tab indicators.
- **Secondary:** Deep cobalt (`#3755C3`) for route paths, origin/destination pins, and interactive map highlights.
- **Surface & Neutrals:** Warm alabaster (`#FFF8F6`) and crisp white (`#FFFFFF`) elevated cards separated by subtle warm-taupe hairline outlines (`#DDC1B3`), ensuring effortless readability over dense map tiles.

```yaml
colors:
  accent: "#1E40AF"
  light:
    primary: "#903F00"
    on-primary: "#FFFFFF"
    primary-container: "#B45309"
    on-primary-container: "#FFF1EB"
    secondary: "#3755C3"
    on-secondary: "#FFFFFF"
    secondary-container: "#708CFD"
    on-secondary-container: "#00217A"
    tertiary: "#005998"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#0072C0"
    on-tertiary-container: "#EEF3FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#231914"
    surface: "#FFF8F6"
    surface-dim: "#EAD6CD"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF1EB"
    surface-container: "#FEEAE1"
    surface-container-high: "#F8E4DB"
    surface-container-highest: "#F2DFD6"
    on-surface: "#231914"
    surface-variant: "#FADDCE"
    on-surface-variant: "#564338"
    outline: "#897267"
    outline-variant: "#DDC1B3"
    inverse-surface: "#3A2E28"
    inverse-on-surface: "#FFEDE5"
    inverse-primary: "#FFB68E"
  dark:
    primary: "#FFB68E"
    on-primary: "#532200"
    primary-container: "#B45309"
    on-primary-container: "#FFF1EB"
    secondary: "#B8C4FF"
    on-secondary: "#002584"
    secondary-container: "#173BAB"
    on-secondary-container: "#A0B1FF"
    tertiary: "#9FCAFF"
    on-tertiary: "#003259"
    tertiary-container: "#0072C0"
    on-tertiary-container: "#EEF3FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1B110C"
    on-background: "#F2DFD6"
    surface: "#1B110C"
    surface-dim: "#1B110C"
    surface-bright: "#433731"
    surface-container-lowest: "#150C08"
    surface-container-low: "#231914"
    surface-container: "#281D18"
    surface-container-high: "#332822"
    surface-container-highest: "#3E322C"
    on-surface: "#F2DFD6"
    surface-variant: "#564338"
    on-surface-variant: "#DDC1B3"
    outline: "#A48C7F"
    outline-variant: "#564338"
    inverse-surface: "#F2DFD6"
    inverse-on-surface: "#3A2E28"
    inverse-primary: "#9B4500"
```

## Typography

A humanist-technical trio designed for rapid scanning of place names, route controls, and map coordinates. **Manrope** brings geometric warmth and authority to app titles and section headers; **Instrument Sans** delivers crisp legibility for input fields, tab labels, and helper copy; **Spline Sans Mono** anchors map scale readouts, coordinates, and distance metrics with `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Top Control Bar + Full-Bleed Map** architecture on desktop (`1280px+`). A clean top bar houses the Route Finder brand mark and the Single Map / Route Finder segmented switcher. Directly beneath, a compact horizontal search bar pairs the Start location and Destination cards side-by-side with generous `20px–24px` breathing room, leaving the full viewport below dedicated to the edge-to-edge interactive map. A strict 4px/8px grid keeps internal component padding distinct from page-level spacing.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering and crisp 1px low-contrast outlines** (`outline-variant`) rather than heavy drop shadows. Floating map controls (zoom buttons, attribution pill, and route summary chips) use `surface-container-lowest` (`#FFFFFF`) with a 1px `outline-variant` border and a subtle, tight ambient shadow (`0 2px 8px rgba(35, 25, 20, 0.08)`) to lift cleanly off map tiles without visual mud.

## Shapes

**Crisp Modular** geometry: structured `8px` (`md`) containers and search cards paired with `6px` (`DEFAULT`) inputs and buttons, and `4px` (`sm`) micro-badges. When an input or button sits inside a padded `8px` card, its corner radius steps down to `6px` so nested radii stay visually concentric.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and immediate. Button hovers, tab switches, and input focus rings respond within `120ms` using `ease-out`. Map overlays and route panels enter smoothly over `220ms` with a decelerating cubic curve. All transitions respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and `color`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, helpful, and calm. Labels say exactly what they do without filler or marketing fluff.
- **Capitalisation:** Sentence case for field labels and placeholders ("Start location", "City, town, or address"); title case for the app title and mode tabs ("Route Finder", "Single Map").
- **Button & action labels:** Clear action verbs ("Search", "Swap locations", "Clear route").
- **Numbers & units:** Distance and duration metrics use `tabular-nums` in `Spline Sans Mono` or `Instrument Sans` (e.g., `4.2 km`, `18 min`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
