---
name: Isaac Sobredilla Portfolio
description: Obsidian & Citron Gallery Monograph design system for a Davao City developer and web builder.
colors:
  obsidian-pine: "#0e1a17"
  obsidian-deep: "#08110e"
  chamber-pine: "#152621"
  secondary-ink: "#384a44"
  gallery-plaster: "#f4f5f0"
  cast-ash: "#e5e8e2"
  specimen-white: "#ffffff"
  electric-citron: "#c9f31d"
  electric-citron-hover: "#d8fb47"
  deep-emerald: "#11573b"
  deep-emerald-hover: "#0c422c"
  error-crimson: "#b42318"
  hairline-rule: "#c3ccc6"
  border-card: "#9aa79f"
  border-input: "#6e7d76"
  dark-muted: "#b8cbc3"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', 'Arial', sans-serif"
    fontSize: "5.625rem"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "'Bricolage Grotesque', 'Arial', sans-serif"
    fontSize: "4rem"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.028em"
  title:
    fontFamily: "'Bricolage Grotesque', 'Arial', sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Golos Text', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.03125rem"
    fontWeight: 400
    lineHeight: 1.56
  label:
    fontFamily: "'Azeret Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.71875rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.08em"
rounded:
  xs: "4px"
  sm: "5px"
  md: "6px"
  lg: "8px"
  sheet: "20px 20px 0 0"
spacing:
  edge: "clamp(20px, 5vw, 84px)"
  header: "78px"
  compact: "clamp(52px, 5.4vw, 92px)"
  block: "clamp(64px, 7vw, 116px)"
components:
  button-citron:
    backgroundColor: "{colors.electric-citron}"
    textColor: "{colors.obsidian-deep}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
    height: "48px"
  button-citron-hover:
    backgroundColor: "{colors.electric-citron-hover}"
  button-obsidian:
    backgroundColor: "{colors.obsidian-pine}"
    textColor: "{colors.gallery-plaster}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "44px"
  button-obsidian-hover:
    backgroundColor: "{colors.deep-emerald}"
  index-rail-active:
    backgroundColor: "{colors.obsidian-pine}"
    textColor: "{colors.gallery-plaster}"
    rounded: "{rounded.xs}"
    padding: "8px 16px"
    height: "44px"
  specimen-card-light:
    backgroundColor: "{colors.specimen-white}"
    textColor: "{colors.obsidian-pine}"
    rounded: "{rounded.lg}"
    padding: "28px"
  specimen-card-dark:
    backgroundColor: "{colors.obsidian-pine}"
    textColor: "{colors.gallery-plaster}"
    rounded: "{rounded.lg}"
    padding: "32px"
---

# Design System: Isaac Sobredilla Portfolio

## Overview

**Creative North Star: "The Obsidian & Citron Exhibition Monograph"**

This portfolio presents web engineering and UI craft as an architectural exhibition catalog rather than a marketing template or generic dark-neon developer showcase. Cool mineral plaster and cast-ash surfaces carry crisp hairline grids, framing live client builds, portrait plates, and verifiable credentials with gallery calm while deep obsidian pine bands anchor the reversible scroll-driven build process, live timeline planner, and inquiry composer.

Every surface rejects both generic AI dark-purple defaults and the discarded RidgeLine reference palette (warm cream, steel slate, safety orange, diagonal hero cuts, circular contractor stamps, and roof-peak dividers). Instead, a single electric citron accent marks primary actions and live scroll telemetry on dark grounds, stepping down to deep forest emerald on light plaster so every state remains AAA-legible in daylight.

**Key Characteristics:**
- Architectural gallery surfaces alternating between Cool Gallery Plaster (`#f4f5f0`), Cast Ash (`#e5e8e2`), and Deep Obsidian Pine (`#0e1a17`).
- Sculptural `Bricolage Grotesque` display type paired with crisp `Golos Text` UI prose and `Azeret Mono` specimen indices and coordinates.
- Precision hairline framing with `+` corner registration ticks, unified segmented indicator rails, and a rising folio sheet over the pinned 4-beat canvas stage.
- Reversible scroll-scrubbed canvas choreography with complete static degradation under `prefers-reduced-motion: reduce`.

## Colors

A disciplined botanical-mineral palette capped at neutral plaster/ash light surfaces, deep obsidian pine dark anchors, and one citron/emerald accent polarity pair tuned for WCAG AAA contrast in both light and dark regions.

### Primary
- **Electric Citron** (`#c9f31d`): Reserved strictly for primary conversion actions (`Start a project`, `Review my inquiry`, `Use this scope`), active dark-surface controls, scroll progress indicators, and live canvas nodes (`14.2:1` contrast with Obsidian Deep ink).
- **Electric Citron Hover** (`#d8fb47`): Lightened hover state for primary Citron buttons.
- **Deep Emerald** (`#11573b`): Daylight counterpart of the accent family used for light-surface headline emphasis, link hovers, active monospace indices, and focus rings (`7.9:1` contrast on Gallery Plaster).
- **Deep Emerald Hover** (`#0c422c`): Pressed and hover state for emerald interactive surfaces.

### Neutral
- **Obsidian Pine** (`#0e1a17`): Primary dark ground for the fact ledger, pinned 4-beat build process stage, live scope planner, contact band, and primary typography (`16.0:1` on Gallery Plaster).
- **Obsidian Deep** (`#08110e`): Deepest surface for the sticky process dock, modal backdrop scrim, footer colophon, and text on Citron buttons.
- **Chamber Pine** (`#152621`): Elevated dark panel surface for the scope readout, telemetry card, and reduced-motion stage cards.
- **Gallery Plaster** (`#f4f5f0`): Primary daylight canvas for the header, hero split, rising work sheet, FAQ, and inquiry composer card.
- **Cast Ash** (`#e5e8e2`): Secondary tonal surface for the portrait mat, capabilities dossier, credentials ledger, and availability plate.
- **Specimen White** (`#ffffff`): Crisp interior plate fill for triage cards, project cards, certification cards, and text inputs.
- **Secondary Ink** (`#384a44`): Supporting body copy ink on light surfaces (`8.3:1` on Plaster, `7.2:1` on Ash).
- **Dark Muted** (`#b8cbc3`): Supporting body copy ink on Obsidian Pine (`10.5:1` contrast).
- **Hairline Rule** (`#c3ccc6`) / **Border Card** (`#9aa79f`) / **Border Input** (`#6e7d76`): Structural gridlines and accessible control outlines.
- **Error Crimson** (`#b42318`): Inline validation messages and invalid field borders on light forms (`5.9:1` contrast).

**The Polarity Split Rule.** Electric Citron belongs only on Obsidian grounds or dark-ink bordered buttons; on light Plaster or Ash surfaces, text accents always switch to Deep Emerald so no yellow-on-light contrast failure ever appears.

**The Single Focal Accent Rule.** Header navigation buttons stay solid Obsidian (`btn-obsidian`) so Electric Citron remains unmistakable on the Hero, Process Dock, Scope Planner, and Inquiry actions.

## Typography

**Display Font:** `Bricolage Grotesque` (weights 600, 700, 800) gives headlines sculptural ink-trap character without feeling ornamental. **Body Font:** `Golos Text` (weights 400, 500, 600, 700) keeps UI controls, descriptions, and forms crisp at every viewport width. **Monospace Font:** `Azeret Mono` (weights 400, 500, 600) is reserved strictly for factual coordinates, tabular counters, project numbers, and Certiport IDs.

### Hierarchy
- **Display** (`Bricolage Grotesque`, 800, `clamp(46px, 5.8vw, 90px)`, line-height `0.94`, tracking `-0.032em`): Full-width hero statement and cinematic scroll stage titles (capped below `6rem` with balanced wrapping).
- **Headline** (`Bricolage Grotesque`, 800, `clamp(36px, 4.1vw, 64px)`, line-height `0.98`, tracking `-0.028em`): Section headings across all bands, always free of eyebrow labels above them.
- **Title** (`Bricolage Grotesque`, 700, `clamp(24px, 2.2vw, 34px)`, line-height `1.06`, tracking `-0.02em`): Project titles, capability headings, client names, and certificate headers.
- **Body** (`Golos Text`, 400/500, `16.5px` base, line-height `1.56`, max measure `44ch` to `60ch`): Explanations, FAQs, and form guidance.
- **Label** (`Azeret Mono`, 500/600, `11px` to `12px`, uppercase, tracking `0.08em` to `0.1em`, `tabular-nums`): Index markers, Davao coordinates, and credential IDs (`>= 11px` floor enforced everywhere).

## Layout

Content sits inside a fluid container (`width: min(100% - 2 * var(--edge), 1400px)`) with responsive horizontal edge margins (`clamp(20px, 5vw, 84px)`) and a `78px` sticky header paired with `scroll-padding-top: 92px` on `html` so anchor navigation never clips section headings.

Vertical pacing alternates generous section blocks (`clamp(64px, 7vw, 116px)`) with distinct structural compositions: a full-width top headline split over an asymmetric `430px / 1fr` portrait-and-triage frame, a 4-column dark fact ledger, a reversed `1.12fr / 0.88fr` capabilities dossier, a `560vh` pinned desktop scroll stage (`top: 78px`, height `calc(100svh - 78px)`), a rising folio work showcase, full-width horizontal client rows, an open split timeline planner, a 2-column availability and FAQ grid, and a Citron-ruled contact composer. Breakpoints adapt cleanly at `480px`, `640px`, `768px`, `960px`, and `1024px`.

## Elevation & Depth

Hierarchy relies on flat surface shifts (Plaster, Ash, White, Obsidian) and crisp `1px` to `1.5px` borders rather than pervasive drop shadows. Only three intentional elevation layers carry shadows or backdrop blur:

**Shadow Vocabulary:**
- **Rising Folio Sheet** (`0 -24px 56px rgba(8, 17, 14, 0.32)`): Anchors the Work Showcase as it slides up over the pinned Obsidian process canvas.
- **Certificate Lightbox** (`0 24px 64px rgba(0, 0, 0, 0.5)`): Separates the modal inspection window above the `#08110e` backdrop scrim.
- **Mobile Navigation Drawer** (`0 18px 40px rgba(14, 26, 23, 0.16)`): Grounds the expanded phone navigation panel over page content.

**The Single Frosted Surface Rule.** Only the Beat 04 Build Telemetry Card uses `backdrop-filter: blur(12px)` over the live architectural canvas; headers, modals, and all other cards stay opaque and crisp.

## Shapes

Sharp architectural radii signal deliberate precision rather than soft pill defaults: `4px` on inner media frames, stack tags, and monogram markers; `5px` on inputs and portrait frames; `6px` on primary buttons and triage controls; `8px` on specimen cards, scope readout panels, and modals; and `20px 20px 0 0` exclusively on the desktop rising folio sheet. All legacy RidgeLine diagonal hero crops, chamfered corners, and roof-peak cutouts are eliminated.

## Components

### Primary Button (`btn-citron`)
High-contrast conversion trigger reserved for focal actions. Rounded `6px` with `1.5px` Obsidian border, `#c9f31d` fill, `#08110e` bold text, `48px` min-height (`56px` large), `12px 24px` padding; lightens to `#d8fb47` on hover, presses down `1px` on active, and carries a `3px` high-contrast `:focus-visible` ring.

### Secondary Action Button (`btn-obsidian`)
Solid dark action used in the header and light-ground sections. Rounded `6px`, `#0e1a17` fill, `#f4f5f0` text, `44px` min-height, `10px 20px` padding; transitions to Deep Emerald (`#11573b`) on hover.

### Unified Segmented Indicator Rail (`index-rail`)
Shared segmented control for Capabilities, Wireframe Comparison, Project Filters, and Scope Planner options. Light variant uses `1.5px` Obsidian shell (`7px` radius) with `4px` inner active Obsidian pill; dark variant uses subtle translucent border with Electric Citron active pill and `#08110e` text. All options enforce `>= 44px` tap height and `aria-pressed` state.

### Specimen Portrait & Project Plates
Framed gallery plates pairing `#0e1a17` obsidian borders with `+` Electric Citron crosshair corner marks on the hero portrait, a dark featured lead frame for project `01`, and crisp white `1.5px` hairline cards with subtle `<= 4deg` mouse tilt (disabled under reduced motion) for secondary projects.

### Exhibition Client Ledger Rows
Full-width horizontal rows bounded by `1px` Obsidian top/bottom rules (`CredentialsSection`) listing client index, `Bricolage Grotesque` client name, project type, description, and an outlined `Visit site` button that inverts to Obsidian + Citron on hover.

### Interactive Wireframe Inspector & Live Scope Planner
The Wireframe Inspector pairs a native `input[type="range"]` overlay with WCAG 2.2 AA single-pointer preset buttons (`Wireframe`, `50 / 50 Split`, `Live Build`) and plain-English architectural callout chips. The Scope Planner renders interactive segmented rails beside a live-updating `#152621` readout plate displaying realistic working-day planning ranges and verified deliverables.

### Accessible Form Inputs & Modal Lightbox
Inputs carry `48px` minimum height, `5px` radius, `#6e7d76` default borders, visible `<label>` bindings, `#b42318` `2px` error borders with `role="alert"` recovery messages, and a two-step preview flow (`mailto:` + clipboard copy). The Certiport lightbox supports Escape closing, backdrop click closing, and automatic focus restoration to the triggering zoom button.

## Do's and Don'ts

### Do:
- **Do** keep Electric Citron (`#c9f31d`) strictly on Obsidian dark grounds or bordered Citron primary CTAs, switching light-ground text accents to Deep Emerald (`#11573b`).
- **Do** keep all section headings clean of eyebrow or kicker badges above `<h1>` and `<h2>`.
- **Do** preserve `scroll-padding-top: 92px` and sticky process stage top offset (`78px`) so fixed chrome never obscures headings or `Skip process`.
- **Do** keep every interactive control at `>= 44px` tap height with native semantics, `cursor: pointer`, visible `:focus-visible` rings, and full `prefers-reduced-motion: reduce` fallbacks.
- **Do** use `<wbr />` before `@` on long email links so narrow `390px` viewports never split top-level domains.

### Don't:
- **Don't** reintroduce RidgeLine's discarded palette (`#172e3d`, `#ff792f`, `#faf9f4`), fonts (`Barlow Condensed`, `DM Sans`), diagonal `clip-path` cuts, or circular stamp seals into the portfolio shell.
- **Don't** use em dashes (`—`), decorative emojis, fabricated stats, fake client testimonials, or invented fixed pricing tables anywhere in UI copy.
- **Don't** spread backdrop blur across multiple panels or add drop shadows to flat bordered cards.
- **Don't** use font sizes below `11px` or display tracking tighter than `-0.04em`.
