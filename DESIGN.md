---
name: Sujeet Yadav, security engineer
description: A one-page security portfolio set on a lockpicking-village paper, where breaking in and catching it are shown rather than claimed.
colors:
  paper: "#c6c1be"
  plate: "#d6d2cf"
  plate-hi: "#cfcac7"
  line: "#aca7a3"
  steel: "#66615c"
  ink: "#1f1c17"
  ink-dim: "#3f3a33"
  brass: "#5e420f"
  brass-hover: "#d8b56c"
  teal: "#1b4a3f"
  lanyard: "#f5c518"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.3vw, 3.9rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 3.4vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.3vw, 1.9rem)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
  lede:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  evidence:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  pill: "9999px"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  container: "86rem"
  header: "4.5rem"
  row: "3.5rem"
  section: "clamp(4rem, 8vw, 6rem)"
  finale: "clamp(5rem, 10vw, 8rem)"
components:
  button-brass:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "0 1.35rem"
    height: "3rem"
  button-brass-hover:
    backgroundColor: "{colors.brass-hover}"
    textColor: "{colors.paper}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 1rem"
    height: "2.75rem"
  button-line-hover:
    backgroundColor: "{colors.plate-hi}"
    textColor: "{colors.ink}"
  plate:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dim}"
    rounded: "{rounded.sm}"
    padding: "0 1rem"
    height: "2.75rem"
  nav-link-hover:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
  technique-chip:
    backgroundColor: "{colors.plate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.25rem 0.625rem"
  status-earned:
    backgroundColor: "rgb(111 165 151 / 0.15)"
    textColor: "{colors.teal}"
    rounded: "{rounded.pill}"
    padding: "0.125rem 0.625rem"
  status-progress:
    backgroundColor: "transparent"
    textColor: "{colors.brass}"
    rounded: "{rounded.pill}"
    padding: "0.125rem 0.625rem"
---

# Design System: Sujeet Yadav, security engineer

## Overview

**Creative North Star: "The Lockpicking Paper"**

The page is a workpaper at a lockpicking village: a stone grey ground, machined steel plates with a single hairline bevel catching light, ink type, and two working metals. Brass is the attack side and every primary action; oxidised teal is detection and anything verified. The thesis is pick-and-detect, so the system is built to show both halves at once: a clear practice lock that gets picked in the hero, and a teal log line that fires the moment it opens. The same log grammar returns wherever proof sits, so the hero's gesture becomes the reading pattern for the case files.

Density is calm and editorial rather than dashboard-dense. Sections are long horizontal rows separated by hairlines, with generous vertical air and evidence placed beside the claim instead of behind a click. The warm stone-grey field is the only mode (hero: #bab9b7 with two large drifting curves, owner reference: Squarespace website-design hero) (`color-scheme: light`, switched from dark at the owner's request on 15 Dec 2026); there is no dark theme.

Motion is mechanical. Lock pins spring with slight overshoot; everything else is still or eases out exponentially. The hero copy has one orchestrated entrance; after that the page holds still until touched. The dot field reads as paper dust, warming to brass only where the pointer passes.

The world explicitly refuses two category defaults: the giant-name-plus-object hero and the hacker-terminal portfolio (green-on-black, scanlines, typing prompts as decoration).

**Key Characteristics:**
- Stone grey paper, steel plates, ink type; brass for attack and action, teal for detection and verified.
- Archivo expanded ("stamped") only for the hero statement and section titles; normal width for everything read.
- JetBrains Mono only for evidence: log lines, IDs, ATT&CK techniques, queries, the email address.
- Hairline rows, not cards, carry the page; plates are reserved for evidence.
- Two 3D objects with jobs: the cutaway lock (hero) and the hanging ID badge (finale).

## Colors

A low-chroma warm-light (stone grey) neutral ramp with two metal accents and one owner-pinned yellow that lives only on the badge.

### Primary
- **Paper Brass** (`colors.brass`): the attack side and the single primary action per view. Primary buttons, the `SY` monogram stroke, the header Email link, offence dots, OWASP category codes, step numbers in attack chains, focus rings, text selection, the lock's plug and key pins, and the dot field near the pointer. 7.65:1 on paper, so it is legible as text.
- **Polished Brass** (`colors.brass-hover`): hover state of the brass button only.

### Secondary
- **Oxidised Teal** (`colors.teal`): detection, verification, and results. The hero's ALERT log line, `detect` events and results in evidence logs, case-file outcome sentences, ATT&CK technique IDs, defence dots, "Earned" status chips, and the Copied check mark. 6.42:1 on paper.

### Tertiary
- **Lanyard Yellow** (`colors.lanyard`): the lanyard strap and the printed badge, nothing else. Owner-pinned brand commitment.

### Neutral
- **Stone grey Paper** (`colors.paper`): page ground, theme colour, text on brass.
- **Machined Plate** (`colors.plate`): evidence panels, chips, nav hover, and (at 60% alpha) the Experience band.
- **Raised Plate** (`colors.plate-hi`): hover fill on line buttons.
- **Hairline** (`colors.line`): every divider, row rule, plate border and bevel. Decorative only (1.56:1); never the sole boundary of a control.
- **Quiet Steel** (`colors.steel`): strokes that must be seen: line-button borders, link underlines at rest, method-list ticks, scrollbar thumb. 3.78:1 on paper, meeting non-text contrast.
- **Ink** (`colors.ink`): primary text, headings, IDs inside logs. 14.43:1 on paper.
- **Dim Ink** (`colors.ink-dim`): secondary text: ledes, metadata, nav at rest, descriptions. 7.24:1 on paper.

### Named Rules
**The Two Metals Rule.** Brass means attack or act; teal means detected or verified. Never swap them, and never use either as decoration. A case file that is both offence and defence shows a split brass/teal dot, not a third colour.

**The Strap-Only Yellow Rule.** Lanyard yellow appears on the strap and badge print and nowhere in the page chrome.

## Typography

**Display Font:** Archivo variable, width axis 62–125% (with ui-sans-serif, system-ui)
**Body Font:** Archivo at normal width
**Label/Mono Font:** JetBrains Mono (with ui-monospace)

Both are self-hosted from `src/fonts` (no third-party font request). The width axis is part of the design: the same family stamps the headlines and reads the paragraphs.

**Character:** a stamped, machined grotesque for statements, a plain humanist-leaning grotesque for reading, and a mono that only ever carries evidence.

### Hierarchy
- **Display** (700, `wdth` 118, clamp 2.1–3.9rem, 1.02): the hero statement only, set as two sentence lines. The largest type on the page; nothing sits above it.
- **Headline** (700, `wdth` 118, clamp 2.1–3.2rem, 1.02): section titles (Case files, Experience, If found, hire me.).
- **Title** (600, clamp 1.4–1.9rem, 1.15, -0.015em): case-file titles.
- **Title small** (600, 1.25rem): role titles, the Credentials subheading.
- **Lede** (400, 1.08–1.12rem, 1.6, dim ink): the paragraph under a headline; 46–48ch.
- **Body** (400, 17px, 1.6): reading text; capped at 62ch in case files and experience.
- **Label** (400, 0.875rem): metadata, `dt` labels, captions, footer, status chips (0.8rem).
- **Evidence** (mono 400, 0.76–0.8rem in logs and queries; up to 1.3rem for the contact email): log lines, IDs, technique codes, query blocks. Always `translate="no"`.

### Named Rules
**The Stamp Rule.** The expanded cut is for the hero statement and section titles only. Never use it for body, buttons, or small labels (the 2-letter monogram is the one exception).

**The Evidence-Only Mono Rule.** If it is not something a tool printed or an analyst would paste (a log line, ID, technique, query, address), it is not set in mono.

Headings use `text-wrap: balance`; paragraphs and list items use `text-wrap: pretty`.

## Layout

A centred shell (max 86rem) with fluid side gutters (clamp 1.25–3.5rem) and an absolute 4.5rem header over the hero. Desktop uses a 12-column grid:

- **Hero:** text in columns 1–6, the lock stage in 7–12 bleeding to the right viewport edge at up to 46rem tall, all within one viewport (`100svh` minus header). Below `lg` the order is h1 and lede, then the lock (40svh, full bleed), then the actions, so the lock shows in the first phone viewport.
- **Case files:** a three-track row (8rem metadata rail, flexible claim column, 25rem evidence column) repeated per file, each row bounded by hairlines with 3–3.5rem vertical padding. Collapses to a single column under `lg`.
- **Experience:** 4/8 split with the headline left; rows are a 10rem date column plus content.
- **Contact finale:** 6/6 split, copy left, the badge stage right at full section height (36rem tall stacked on mobile).

Section rhythm is fluid: clamp 4–6rem for standard sections, 5–8rem for the finale. Anchors get a 5rem scroll margin.

## Elevation & Depth

Mostly flat, depth by tone. Surfaces step from paper to plate to raised plate; hairlines do the separating. The only shadows are physical: a bevel highlight on the top edge of plates and buttons, and a soft cast shadow below them. The real depth on the page comes from the two WebGL objects, lit with a warm key light and a room environment.

### Shadow Vocabulary
- **Plate bevel** (`inset 0 1px 0 rgb(255 255 255 / 0.05), 0 18px 40px -24px rgb(0 0 0 / 0.7)`): evidence panels.
- **Brass button** (`inset 0 1px 0 rgb(255 255 255 / 0.35), 0 10px 24px -14px rgb(201 164 92 / 0.6)`): the primary button's machined edge and warm cast.
- **Line ring** (`inset 0 0 0 1px` steel, ink-dim on hover): outline buttons, drawn as an inset ring rather than a border.

### Named Rules
**The One Bevel Rule.** A raised surface gets exactly one top-edge highlight and one soft drop. No stacked shadows, no glows, no glassmorphism.

## Shapes

Gently machined corners, never sharp and never soft blobs: 6px for chips, nav hover fills and the monogram, 8px for buttons, 10px for plates. Fully rounded pills are reserved for credential status chips and the skip link. Lines are 1px hairlines throughout; the method list uses a short 10px steel tick instead of bullets. Disclosure uses a 12px chevron drawn as an inline stroke that rotates 90° when open. The lock's printed fallback and the badge keep their own object silhouettes.

## Components

### Buttons
Machined and confident; a press moves them down 1px.
- **Shape:** gently curved (8px), minimum height 3rem (2.75rem in the contact row).
- **Brass (primary):** brass fill, paper text, 600 weight, 0 1.35rem padding, bevel shadow. One per view: "Read the case files" in the hero, "Download résumé" in the finale when a résumé exists.
- **Line (secondary):** transparent with a 1px steel inset ring and ink text; hover fills raised plate and lifts the ring to dim ink. Used for LinkedIn, GitHub, Write-ups and Copy address.
- **Hover / Focus:** 160ms colour and shadow transitions on `ease-out-quart`; focus is a 2px brass outline offset 3px.

### Links
Inline links underline at 1px, offset 0.25em, in steel; hover turns the text ink and the underline brass.

### Chips
- **Technique chip:** plate fill, hairline border, 6px radius; teal mono ID followed by the plain-language name.
- **Status chip:** pill. Earned is a teal tint (15%) with teal text; In progress is brass text with a brass 50% inset ring.

### Cards / Containers (Evidence plate)
- **Corner Style:** 10px.
- **Background:** plate, with the plate bevel shadow and a hairline border.
- **Structure:** a dim caption bar on top, then one of four bodies: findings table (OWASP code in brass mono, right-aligned), query block (mono on plate) with a note, numbered attack chain (brass mono numerals), or a plain thread list. Evidence logs sit in a footer strip on paper at 50%.
- **Internal Padding:** 1rem horizontal, 0.75–1rem vertical.

### Navigation
A name mark (brass-outlined 2.25rem monogram plus the name) on the left; Work, Experience, Contact in dim ink and a brass Email link on the right. Items are 44px tall with a plate hover fill. Experience hides under `sm`, Email under `md`.

### Evidence log (signature)
The hero's detection grammar, reused wherever proof sits. A mono list in columns: event (brass for `attack`, teal for `detect`), ID in ink, description in dim ink, result in teal. The hero version is a single centred teal line, `HH:MM:SS  ALERT  T1110  ...`, announced politely to screen readers.

### Cutaway lock (signature)
A three.js pin-tumbler lock: glass-clear housing with ink edge lines, brass plug and key pins, steel driver pins and springs. It sways slowly and picks itself after a pause; on hover the pick follows the pointer and sets pins under it (spring k 160, damping 16); with all five set the plug turns on an ease-out-back curve and the log fires. A text button below ("Hover the pins, or pick it for me" / "Tap to pick the lock") gives a non-gesture path. Without WebGL it falls back to an SVG line drawing; under reduced motion it renders one still frame.

### Hanging badge (signature)
React Bits' Lanyard physics (MIT + Commons Clause, credited in the footer) carrying the owner-pinned yellow strap and a white ID card printed from code-rendered artwork. Drag to swing, click or tap to flip. Mounts only near the viewport, sleeps when settled, and falls back to a tilted still image. Decorative: all of its text is also in the page.

### Dot field
A jittered 26px grid of 1.3px ink dots at 20% opacity behind the hero, masked to a radial pool around the lock. Dots near the pointer are pushed aside, grow to about 2.9px and warm to brass, then spring back; the loop sleeps 3.5s after the last pointer movement and draws one still frame under reduced motion.

## Do's and Don'ts

### Do:
- **Do** use brass for exactly one primary action per view and for attack-side marks; use teal for every detection, outcome and verified state.
- **Do** put evidence beside the claim in a plate, using the evidence-log grammar (event, ID, text, result).
- **Do** set the hero statement and section titles in Archivo at `wdth` 118, weight 700, -0.025em; set everything else at normal width.
- **Do** separate content with 1px hairline rows; reserve plates for evidence.
- **Do** give every 3D or gesture element a text control or text duplicate, a WebGL-off fallback, and a still frame under reduced motion.
- **Do** keep tap targets at 44px minimum (nav items, line buttons, disclosure summaries, the lock control).

### Don't:
- **Don't** put the owner's name in the hero as a giant wordmark.
- **Don't** drift into hacker-terminal styling: no green-on-black, scanlines, blinking cursors, or mono body text.
- **Don't** use lanyard yellow outside the strap and badge.
- **Don't** stack shadows, add glows, or blur surfaces; one bevel and one soft drop is the ceiling.
- **Don't** use hairline (`colors.line`) as the only boundary of an interactive control; controls use steel or stronger.
- **Don't** add a label or eyebrow line above the hero statement or section titles.
