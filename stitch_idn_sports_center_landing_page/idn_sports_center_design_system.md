---
name: "IDN Sports Center — Vibrant Geometric"
description: "Expressive, high-energy light-mode design system for IDN Sports Center featuring Court Violet, Electric Lime, and Pop Magenta paired with crisp geometric shapes."
---

## Overview

IDN Sports Center embodies athletic energy, youthfulness, and modern boarding-school excellence. The visual direction is **Expressive Geometric Pop**: a bright, breathable light canvas (`#FEF7FF` and `#FFFFFF`) punctuated by saturated Court Violet, Electric Lime, and Pop Magenta accents. Basic geometric shapes—circles, quarter-circles, pills, diamonds, and tilted capsules—act as playful structural framing and decorative rhythm without cluttering the content.

## Colors

The palette pairs a commanding Court Violet primary (`#5300B7` / `#6D28D9`) with an energetic Electric Lime secondary (`#3F6A00` / `#AEF35E`) and a vibrant Pop Magenta tertiary (`#81004C` / `#AB0467`). Surfaces stay crisp and airy so colorful photography, geometric accents, and interactive cards pop off the page with high contrast.

- **Primary (Court Violet):** Main CTAs, active navigation states, and brand anchors.
- **Secondary (Electric Lime):** High-energy badges, sport category highlights, and playful geometric accents.
- **Tertiary (Pop Magenta):** Expressive callouts, news tags, and contrasting geometric shapes.
- **Surfaces:** Tonal layers from `#FFFFFF` (`surface-container-lowest`) to `#E8E0EE` (`surface-container-highest`) separate sections cleanly without heavy borders.

```yaml
colors:
  brand-violet: "#6D28D9"
  brand-lime: "#84CC16"
  brand-magenta: "#EC4899"
  brand-amber: "#F59E0B"
  light:
    primary: "#5300B7"
    on-primary: "#FFFFFF"
    primary-container: "#6D28D9"
    on-primary-container: "#FFFFFF"
    secondary: "#3F6A00"
    on-secondary: "#FFFFFF"
    secondary-container: "#AEF35E"
    on-secondary-container: "#1E3700"
    tertiary: "#81004C"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#AB0467"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FEF7FF"
    on-background: "#1D1A24"
    surface: "#FEF7FF"
    surface-dim: "#DFD7E5"
    surface-bright: "#FEF7FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F9F1FF"
    surface-container: "#F3EBF9"
    surface-container-high: "#EDE5F3"
    surface-container-highest: "#E8E0EE"
    on-surface: "#1D1A24"
    surface-variant: "#E9DFF4"
    on-surface-variant: "#4A4455"
    outline: "#7B7486"
    outline-variant: "#CCC3D7"
    inverse-surface: "#332F39"
    inverse-on-surface: "#F6EEFC"
    inverse-primary: "#D3BBFF"
  dark:
    primary: "#D3BBFF"
    on-primary: "#3F008D"
    primary-container: "#6D28D9"
    on-primary-container: "#DAC5FF"
    secondary: "#96D947"
    on-secondary: "#1E3700"
    secondary-container: "#63A109"
    on-secondary-container: "#162A00"
    tertiary: "#FFB0CD"
    on-tertiary: "#640039"
    tertiary-container: "#AB0467"
    on-tertiary-container: "#FFBCD4"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#15121B"
    on-background: "#E8E0EE"
    surface: "#15121B"
    surface-dim: "#15121B"
    surface-bright: "#3C3742"
    surface-container-lowest: "#100D16"
    surface-container-low: "#1D1A24"
    surface-container: "#221E28"
    surface-container-high: "#2C2833"
    surface-container-highest: "#37333E"
    on-surface: "#E8E0EE"
    surface-variant: "#4A4455"
    on-surface-variant: "#CCC3D7"
    outline: "#958DA1"
    outline-variant: "#4A4455"
    inverse-surface: "#E8E0EE"
    inverse-on-surface: "#332F39"
    inverse-primary: "#7331DF"
```

## Typography

**Poppins** drives all display and section headings with bold geometric confidence (`700`–`800` weight, tight tracking). **Commissioner** handles body copy, descriptions, and form controls for exceptional legibility across Indonesian copy. **Spline Sans Mono** is reserved for schedules, dates, and numeric stats.

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 56px
    fontWeight: 800
    lineHeight: 62px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 38px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Poppins"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

Desktop uses a centered max-width container (`1200px`) on a 12-column CSS Grid with `24px` gutters and generous `80px` vertical section breathing room. Mobile (`390px`) collapses multi-column grids into single-column stacks with `20px` horizontal page margins and `48px` section spacing. All spacing follows an `8px` base rhythm (`4px` half-step for micro-alignments).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-lg: 80px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` → `surface-container-low` → `surface-container-lowest` cards) paired with crisp `1px` `outline-variant` borders and playful **offset geometric shapes** (circles, quarter-circles, and rotated squares behind media and cards) rather than heavy drop shadows. Interactive cards lift subtly on hover with a soft tinted shadow.

## Shapes

Crisp Modern Bento geometry: cards use `16px` (`rounded-lg`) or `24px` (`rounded-xl`) corners, buttons use `12px` (`rounded-md`) or full pills (`rounded-full`) for primary CTAs and category chips, and decorative background accents use pure circles (`rounded-full`), quarter-circles, and rotated diamonds.

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is snappy and athletic. Button and card hover states respond within `150ms` using `transform` and `opacity` only (`translateY(-2px)` lift on cards, subtle scale on icon badges). Decorative geometric shapes remain static or gently respond on hover—no distracting continuous loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Energetic, welcoming, and credible—speaking to students, parents, and local sports communities in natural, modern Indonesian (e.g., *"Wujudkan Potensi Juara di Lapangan Terbaik"* rather than stiff corporate phrasing).
- **Capitalisation:** Title Case for section headings, service titles, and primary CTA buttons; sentence case for body copy and excerpts.
- **Button and action labels:** Action-oriented Indonesian verbs (*"Booking Lapangan"*, *"Lihat Fasilitas"*, *"Baca Selengkapnya"*, *"Kirim Pesan"*).
- **Numbers, dates, and units:** Indonesian date format (`12 Nov 2026`), 24-hour time (`06.00 – 22.00 WIB`), and tabular numerals for phone numbers and hours.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
