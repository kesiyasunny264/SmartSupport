---
name: "SmartSupport Design System"
description: "A crisp blue, white, and light-grey SaaS design system built for high-clarity e-commerce customer support, AI chat resolution, and operational analytics."
---

## Overview

SmartSupport embodies a calm, trustworthy, and efficient **Corporate / Modern** SaaS aesthetic tailored for e-commerce customer support teams and shoppers. The interface pairs pristine white workspaces and soft light-grey structural surfaces with confident cobalt-blue primary actions. Every view prioritizes scannability, instant task completion, and low cognitive load—ensuring live AI conversations, order assistance, and resolution metrics remain effortless to read across desktop, tablet, and mobile.

## Colors

The palette anchors on a deep, accessible cobalt blue primary (`#0037B0`) paired with a vibrant royal blue container (`#1D4ED8`) for active states, user chat bubbles, and primary CTAs. Pure white (`#FFFFFF`) elevates primary content surfaces—such as the active chat canvas, FAQ cards, and metric tiles—above cool, light-grey-tinted app backgrounds (`#FAF8FF`, `#F3F2FE`, `#EDEDF9`).

- **Primary:** Cobalt and royal blue for brand identity, active navigation states, send actions, and user message bubbles.
- **Surfaces:** Pure white (`surface-container-lowest`) for elevated cards and chat containers, layered over soft cool-grey surfaces (`surface`, `surface-container-low`).
- **Semantic Status:** Emerald green (`success`) indicates live AI online status and resolved queries; amber (`warning`) marks pending or in-review orders; crimson (`error`) highlights cancellations or destructive actions.

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#FFFFFF"
    secondary: "#4D5B94"
    on-secondary: "#FFFFFF"
    secondary-container: "#DCE1FF"
    on-secondary-container: "#1D2C63"
    tertiary: "#7F2500"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#A73400"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#1A1B23"
    surface: "#FAF8FF"
    surface-dim: "#D9D9E5"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FE"
    surface-container: "#EDEDF9"
    surface-container-high: "#E8E7F3"
    surface-container-highest: "#E2E1ED"
    on-surface: "#1A1B23"
    surface-variant: "#E0E1F4"
    on-surface-variant: "#434655"
    outline: "#747686"
    outline-variant: "#C4C5D7"
    inverse-surface: "#2E3039"
    inverse-on-surface: "#F0F0FB"
    inverse-primary: "#B7C4FF"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#B7C4FF"
    on-primary: "#002682"
    primary-container: "#1D4ED8"
    on-primary-container: "#FFFFFF"
    secondary: "#B7C4FF"
    on-secondary: "#1D2C63"
    secondary-container: "#35437B"
    on-secondary-container: "#DCE1FF"
    tertiary: "#FFB59C"
    on-tertiary: "#5C1900"
    tertiary-container: "#A73400"
    on-tertiary-container: "#FFFFFF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#11131B"
    on-background: "#E2E1ED"
    surface: "#11131B"
    surface-dim: "#11131B"
    surface-bright: "#373942"
    surface-container-lowest: "#0C0E16"
    surface-container-low: "#1A1B23"
    surface-container: "#1E1F27"
    surface-container-high: "#282932"
    surface-container-highest: "#33343D"
    on-surface: "#E2E1ED"
    surface-variant: "#434655"
    on-surface-variant: "#C4C5D7"
    outline: "#8E90A0"
    outline-variant: "#434655"
    inverse-surface: "#E2E1ED"
    inverse-on-surface: "#2E3039"
    inverse-primary: "#2151DA"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

SmartSupport uses **Wix Madefor Display** for crisp geometric headings and metric figures, paired with **Instrument Sans** for ultra-legible chat messages, navigation, and form controls, and **Spline Sans Mono** for order IDs, tracking numbers, and timestamps.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a **three-zone responsive SaaS shell** on desktop (`1280px+`): a fixed `240px` left navigation sidebar, a fluid central workspace prioritizing the AI Chat Support thread, and a `320px` right contextual panel for Popular FAQs and Support Information. On tablet (`768px–1023px`), the right panel collapses into a toggleable drawer or stacks cleanly below, while on mobile (`<768px`), the sidebar moves behind a top-bar menu button and quick-question chips scroll or wrap cleanly above the composer. All spacing follows a strict `4px` / `8px` grid.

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

SmartSupport relies on **Tonal Layering paired with Subtle Ambient Shadows** and crisp `1px` `outline-variant` hairlines. Elevated white cards (`surface-container-lowest`) sit on soft cool-grey surfaces (`surface-container-low`) with soft, diffused shadows (`0 1px 3px rgba(15, 23, 42, 0.05), 0 4px 12px rgba(15, 23, 42, 0.03)`) rather than heavy drop shadows or dark borders.

## Shapes

Cards, chat containers, and panels use generous rounded corners (`12px`–`16px`) for an approachable, modern SaaS feel. Chat bubbles use asymmetric or softly rounded corners (`16px`), while quick-question chips and status pills use full pill rounding (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, responsive, and understated. Hover and active transitions on sidebar items, quick-question chips, and send buttons complete in `120ms`. Message bubbles and drawer panels enter smoothly with a `200ms` decelerating curve. Nothing loops or animates purely for decoration.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Helpful, concise, and reassuring—clear e-commerce support language without robotic jargon or fluff.
- **Capitalisation:** Sentence case for chat messages, quick questions, and FAQ items; Title Case for primary sidebar navigation (`Dashboard`, `Chat Support`, `FAQs`, `Order Assistance`, `Help Center`, `Settings`).
- **Action labels:** Clear verb-first labels (`Send message`, `Clear conversation`, `Track order`, `Request refund`).
- **Numbers & identifiers:** Order numbers (`#ORD-84920`), tracking codes, and timestamps use `tabular-nums` or monospace styling for instant scanning.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
