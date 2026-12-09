---
name: Restaurante Brasil
description: The waiter's comanda pad, printed in oxblood on stone-grey paper.
colors:
  oxblood-ink: "#7d0c14"
  stone-paper: "#e2e2e2"
  stone-carbon: "#d6d6d6"
  faded-ink: "#7a4a4e"
typography:
  display:
    fontFamily: "EB Garamond, EB Garamond Fallback, Georgia, serif"
    fontSize: "min(24vw, 296px)"
    fontWeight: 400
    lineHeight: 1.22
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "EB Garamond, EB Garamond Fallback, Georgia, serif"
    fontSize: "clamp(34px, 2.095vw + 25.83px, 56px)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.012em"
  statement:
    fontFamily: "EB Garamond, EB Garamond Fallback, Georgia, serif"
    fontSize: "clamp(34px, 3.6vw + 20px, 72px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.012em"
  title:
    fontFamily: "EB Garamond, EB Garamond Fallback, Georgia, serif"
    fontSize: "clamp(24px, 0.762vw + 21px, 32px)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.012em"
  subtitle:
    fontFamily: "EB Garamond, EB Garamond Fallback, Georgia, serif"
    fontSize: "clamp(20px, 0.381vw + 18.51px, 24px)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.012em"
  lead:
    fontFamily: "Jost, Jost Fallback, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Jost, Jost Fallback, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  row-name:
    fontFamily: "Jost, Jost Fallback, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.55
  price:
    fontFamily: "Jost, Jost Fallback, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum, lnum"
  label:
    fontFamily: "Jost, Jost Fallback, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.01em"
  wordmark:
    fontFamily: "EB Garamond, EB Garamond Fallback, Georgia, serif"
    fontSize: "26px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
rounded:
  btn: "2px"
  sm: "2px"
  md: "0px"
  lg: "0px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.oxblood-ink}"
    textColor: "{colors.stone-paper}"
    typography: "{typography.row-name}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "48px"
  button-primary-on-band:
    backgroundColor: "{colors.stone-paper}"
    textColor: "{colors.oxblood-ink}"
    typography: "{typography.row-name}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "48px"
  button-secondary:
    textColor: "{colors.oxblood-ink}"
    typography: "{typography.row-name}"
    padding: "0 8px"
    height: "48px"
  hero-band:
    backgroundColor: "{colors.oxblood-ink}"
    textColor: "{colors.stone-paper}"
  order-row:
    textColor: "{colors.oxblood-ink}"
    typography: "{typography.body}"
    padding: "16px 0"
  pad-field:
    textColor: "{colors.faded-ink}"
    typography: "{typography.label}"
  nav:
    backgroundColor: "{colors.stone-paper}"
    textColor: "{colors.oxblood-ink}"
    height: "72px"
  toast:
    backgroundColor: "{colors.oxblood-ink}"
    textColor: "{colors.stone-paper}"
    rounded: "{rounded.btn}"
    padding: "14px 16px"
    width: "min(100% - 32px, 380px)"
---

# Design System: Restaurante Brasil

## Overview

**Creative North Star: "The Comanda Pad"**

The site is the waiter's order pad: stone-grey paper with every word, rule and heading printed in one oxblood ink. One solid oxblood band at the top is the pad's printed header. Below it the content is written on lines: ruled order rows close with a 1px ink rule, prices are right-aligned in tabular figures like a till, and the closing section prints the pad's own blank fields (Día, Hora, Comensales) for the reservation the visitor makes by phone.

It is a one-ink system. There is no second hue, no photograph, no card and no gradient; hierarchy comes from the two faces (printed EB Garamond headings, written Jost lines), from size, and from the single inversion of the band. The page is short and dense: a band, one display statement, one visit section, and a closing slip. The restaurant's name set huge at the foot of the band is the one type moment.

Corners are square or nearly so (2px buttons, 0 on everything else). Depth is flat; the only lifted object is the transient toast. Motion is quiet: the statement inks itself word by word on scroll, links draw their rule on hover, buttons press.

**Key Characteristics:**
- One ink (oxblood #7d0c14) on one paper (stone #e2e2e2); the band is the only inversion.
- Printed serif headings at weight 400, written sans lines.
- Ruled order rows with right-aligned tabular prices, never cards.
- Square geometry: 2px buttons, 0 radius elsewhere, 1px ink rules.
- Every price and hour is assumed (`data-assumed`) until the restaurant confirms it.

## Colors

A single printer's ink on grey pad paper; every color on the page is that ink, the paper, or a mix of the two.

### Primary
- **Oxblood Ink** (#7d0c14): every word, heading, rule and filled button on the paper; the full ground of the hero band; the toast's ground; selection, caret, accent-color and focus ring.

### Neutral
- **Stone Paper** (#e2e2e2): the page ground, the nav ground, the theme-color, and the ink of everything printed on the oxblood band (including the inverted button).
- **Stone Carbon** (#d6d6d6): the kit's surface step; present as a token, reserved for a secondary paper plane. Not visible on the current page.
- **Faded Ink** (#7a4a4e): secondary text only: the pad's field labels, the "assumed" note. On the band, the muted ink is derived (82% stone into oxblood), not a separate token.

Hairlines that are not order rules (the nav's bottom edge, the band's internal lines) are the ink mixed into transparency (11% on paper, 16% on the band) by the kit, not their own colors.

### Named Rules
**The One Ink Rule.** Nothing on the page is a hue other than oxblood. A new surface adds no accent, no status color, no tinted card; emphasis comes from size, face, weight or the band's inversion.

**The Ink-Ruled Line Rule.** Order rows and pad fields close with a rule in the full ink (1px #7d0c14), not the kit's grey hairline. A pad line is printed, not faint.

## Typography

**Display Font:** EB Garamond (with a metric-matched Times New Roman / Liberation Serif fallback, then Georgia)
**Body Font:** Jost (with a metric-matched Arial / Liberation Sans fallback, then system-ui)

**Character:** EB Garamond is the pad's printed letterpress (headings, the statement, the shop sign) and always runs at 400; Jost is the waiter's written line (rows, prices, hours, labels, buttons). Garamond's default old-style figures are switched to lining wherever a number is read (phone, prices, hours, address).

### Hierarchy
- **Display** (400, min(24vw, 296px), 44vw on a phone, line-height 1.22, -0.04em): the name "Brasil" as the shop sign at the band's foot. Used once per page, decorative (aria-hidden).
- **Headline** (400, 56px at 1440 down to 34px, line-height 1.1, max 21ch): the hero h1 on the band.
- **Statement** (400, 72px at 1440 down to 34px, line-height 1.12, max 20ch): the one display paragraph that inks itself on scroll; its strong word is italic, not bold.
- **Title** (400, 32px to 24px, line-height 1.25): section h2s.
- **Subtitle** (400, 24px to 20px): h3s such as the footer's "Horario".
- **Lead** (Jost 400, 20px desktop / 18px below 1024, line-height 1.5): the line under a heading; the hero phone link.
- **Body** (Jost 400, 16px, line-height 1.55): running text; row names at 500.
- **Label** (Jost 500, 13px, 0.01em, sentence case): group labels above rows and columns (Lo que más se pide, Dirección, Horario, Reservas) and the pad's field names.

### Named Rules
**The Printed Heading Rule.** Every heading and the statement are EB Garamond at weight 400 with -0.012em tracking. No bold serif; emphasis inside a heading is italic.

**The Till Figures Rule.** Prices, hours, the phone number and the address set `tabular-nums lining-nums`. A figure never shifts width and never drops below the baseline.

## Layout

A short page of four blocks: the hero band, the statement, one visit section ("Carta, horario y dirección"), and the closing footer. Each section holds to one screen at 1440.

- **Column:** at 1024 and up, a 1200px column at x 120-1320 (gutter 120px). Tablet gutter 48px, phone 24px.
- **Header:** fixed, 72px (56px on a phone), opaque paper with one hairline under it. Split layout from tablet up: links left, wordmark centre, the "Reservar mesa" button right.
- **Hero band:** full oxblood under the fixed nav; h1 starts on the left line near y 120; lead, then one inverted button, then the phone number as a tap link under it; the shop sign docked at the band's foot.
- **Visit section:** the order-row group ("Lo que más se pide", max 588px on desktop, full width below 1024) above three columns: address, hours, reservations. The three columns stay across from 640px up; on a phone the reservations column hides (the number is already in the hero and the action bar).
- **Closing slip:** a split head row (h2 and lead left, the button at the right line) and the pad's three fields in a three-column grid, stacked on a phone.
- **Phone action bar:** a fixed bottom bar with "Cómo llegar" (text link) and "Reservar mesa" (filled).
- **Rhythm:** the kit's 4/8 scale (`s-1` to `s-10`). Heading-to-content gap 48px (32px on a phone); the order group sits 48px above the visit columns; pad fields sit 64px under the head row with 32px from label to rule.
- **Breakpoints:** 480 (narrow phone), 640 (tablet), 1024 (desktop).

### Named Rules
**The Phone Within Reach Rule.** The tel: link is never more than one tap away: in the nav, under the hero h1, in the reservations column, in the closing slip, and in the phone action bar. On a desktop pointer the click copies the number and confirms with a toast.

## Elevation & Depth

Flat. Paper and ink are one plane; the band is a change of ground, not a raised layer. No card, panel, nav or button carries a shadow. The single exception is the toast, which floats transiently over the page and therefore needs a soft ink-tinted shadow.

### Shadow Vocabulary
- **Toast lift** (`box-shadow: 0 8px 24px -8px rgb(40 0 4 / .35), 0 2px 6px rgb(40 0 4 / .12)`): the transient desktop confirmation only.

### Named Rules
**The Flat Pad Rule.** Nothing that stays on the page casts a shadow. Separation is a rule, a gap, or the band's inversion.

## Shapes

Square paper geometry. Buttons and the toast have a barely softened 2px corner; every other surface is 0. The place page type forces this scale (2 / 0 / 0, buttons 2px) over the `data-radius` attribute on `<html>`, so that attribute is inert here. Lines are 1px. The only curves are the ring mark beside the wordmark and the drawn arrow in buttons and links.

## Components

### Buttons
Block buttons: firm, square, stamped.
- **Shape:** near-square (2px), 48px tall (44px in the collapsed phone nav).
- **Primary:** oxblood ground, stone label, Jost 500 16px, 24px side padding. On the band it inverts: stone ground, oxblood label.
- **Hover / Focus:** on the band the inverted fill steps 12% toward the band ground, 180ms ease-out (on paper the oxblood fill steps 18% toward black, since the kit's ink-mix would be invisible here); focus is a 2px ink outline at 2px offset. A drawn 12px arrow follows the label in the hero and closing buttons.
- **Press:** a stamp press, translateY(1px) scale(.985), 90ms.
- **Secondary:** a text link at button height, underlined at 4px offset; used only in the phone action bar ("Cómo llegar").

### Order rows (signature)
The comanda's lines: the menu as a ruled list, never cards.
- **Structure:** dish name left (Jost 500), price right (tabular, right-aligned), 16px vertical padding, each line closed by a 1px oxblood rule; no rule above the first line.
- **Label:** a 13px group label above the list.
- **Overflow:** the name wraps anywhere it must; the price never wraps and never shrinks.

### Hours list
A two-column definition list (day, range) in tabular figures, 8px by 24px gaps, used in the visit column and the footer. Ranges are written with non-breaking spaces so a range never splits.

### Pad fields (signature)
The closing slip's printed fields Día · Hora · Comensales: a 13px faded-ink label over an empty 1px oxblood rule, three across, stacked on a phone. They are filled on the phone call, never by a form.

### Navigation
Fixed split header on paper: three plain 15px links (Carta, Horario, Dirección) left, the EB Garamond 500 wordmark with the ring mark centred, the filled "Reservar mesa" right. Below 1024 the links fold into a two-line toggle; the filled button stays visible.

### Toast
Desktop-only confirmation after a tel: click copies the number: oxblood ground, stone text, 2px corner, bottom centre, enters from below over 400ms (cubic-bezier(.23, 1, .32, 1)), stays 4s (paused on hover), dismissed by dragging it down. Reduced motion fades it instead.

### Links
Underlined at 0.18em offset, 1px thick. The address link draws its underline from the left on hover (a scaled 1px rule, 250ms). "Cómo llegar" carries the drawn arrow, which nudges 3px on hover; never a text-glyph arrow.

## Content Limits

Learned from a break-ui stress test of the build; they keep the one-screen sections intact.

**The Four Dishes Rule.** "Lo que más se pide" holds at most 4 dishes. Eight rows overflow the one-screen visit section at 1440; a longer carta belongs on its own surface.

**The Unbroken Range Rule.** Every hour range is written with non-breaking spaces ("7:30&nbsp;a&nbsp;16:30"), so it never splits across lines; only a long day name may wrap.

**The Till Column Rule.** Prices are right-aligned, tabular, and never wrap, at every width (the build overrides the kit's narrow-phone wrap for this).

**The Empty Carta Rule.** A carta with no rows hides entirely, label included; a lone label is never left on the page.

**The Assumed Data Rule.** Every price and hour carries `data-assumed` until the restaurant confirms it, and the visit block says once, in plain words, that they are approximate.

## Learned Taste (corrections from this build)

These rules come from the corrections made during the build (learn-taste). Apply them to the next page in this world.

- **Ink, not grey.** Every rule on the page (order lines, pad fields) is drawn in Oxblood Ink. A grey hairline reads as a template.
- **Drawn arrows only.** The arrow is always the authored 12px SVG chevron. Never use a "→" text glyph.
- **Bind short words.** In display text, put a non-breaking space after "y", "o", "a", "de", "en" and "se" so no line ends on them. Hour ranges are written `7:30&nbsp;a&nbsp;16:30`.
- **Pad fields are printed lines.** Each field is the label and its rule on one baseline, with the label in body-size ink. An empty underline under a small grey label looks like a text input that cannot be typed in.
- **Reading order follows the colon.** "dinos:" is followed by the fields, then by the button that calls.
- **One-screen sections stay short.** At most 4 dishes in a group, and a carta of 6 rows or fewer inside a 100svh section.
- **Capture with motion off.** Review screenshots are taken from a `data-motion="off"` copy, because the entrance animation hides the hero at t=0.
- **Metric-matched font fallbacks.** Pair every webfont with a size-adjusted local fallback, so the swap causes no layout shift.
- **Mark the assumed.** Every price and hour that has not been confirmed carries `data-assumed`, plus one visible line saying so.

## Do's and Don'ts

### Do:
- **Do** print every word and rule in Oxblood Ink (#7d0c14) on Stone Paper (#e2e2e2); invert only on the hero band.
- **Do** set headings and the statement in EB Garamond 400; set rows, prices, hours, labels and buttons in Jost.
- **Do** list dishes, prices and hours as ruled rows closed by a 1px oxblood rule, prices right-aligned in tabular figures.
- **Do** keep corners at 2px on buttons and the toast, 0 everywhere else.
- **Do** keep the tel: link one tap away on every surface.
- **Do** cap "Lo que más se pide" at 4 dishes and write hour ranges with non-breaking spaces.
- **Do** mark every unconfirmed price and hour `data-assumed`.

### Don't:
- **Don't** add a second hue, a tinted surface or a status color; the system is one ink.
- **Don't** put dishes in cards or a card grid; the menu is ruled lines.
- **Don't** add a dark hero photograph or a stock dish photograph; there are no photographs of the restaurant yet.
- **Don't** bold a serif heading; emphasis inside display text is italic.
- **Don't** cast shadows on anything that stays on the page.
- **Don't** let a price wrap or a range break inside itself.
- **Don't** use a text-glyph arrow; use the drawn arrow.
