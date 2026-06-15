# Espelho do Louco — Design System
### *"Acima da Bruma Cinzenta" — Above the Gray Fog*

A pixel-art, victorian-gothic **cosmic-horror** design system for **Espelho do Louco**: a small,
always-on-top desktop **music widget** that collapses into a compact scene of *The Fool* and
expands into a full player. Themed on the web novel **Lord of the Mysteries**, centred on
**Klein Moretti as "O Louco" (Mr. Fool / Sequence 0)** — a hooded, tentacled figure in a pale
mask, beneath a silver Seal, above the Gray Fog, under a sky of crimson constellations.

> **Product:** a transparent, always-on-top desktop companion (think Electron) that floats over
> any wallpaper. Placeholder data only — this system is the **visual + interaction language**, not
> a Spotify integration.

---

## Sources & provenance
This system was authored from **8 reference images** supplied by the client (character art of
Klein Moretti / The Fool — hooded & tentacled, the silver Seal-crown emblem, throne in fog,
lantern-bearer, crimson-star scenes). They live in `uploads/` and informed the palette, motifs,
and the pixel-art rendering of the protagonist. There was **no codebase or Figma** — the widget,
tokens, and components are original work built to the written brief.

---

## CONTENT FUNDAMENTALS — voice & copy

The voice is that of **Arrodes / The Fool**: an arcane, reverent, faintly unsettling mirror-spirit
that flatters its "Great Master." Copy is **ornate but terse**, never casual, never corporate.

- **Tone:** occult, ceremonial, a little ominous. Reverent toward the user ("Grande Mestre").
- **Person:** addresses the user formally as *o senhor / Grande Mestre*; the widget speaks of itself
  obliquely (it *shows visions*, it does not "play tracks").
- **Reframe the mundane as the arcane.** Tracks are **"visões"** (visions). The queue is
  **"Próximas visões."** Shuffle is **"embaralhar o destino."** Repeat is **"repetir o ciclo."**
  Favoriting is **"marcar visão."** Now-playing label: **"◈ uma visão de…"**; when paused,
  **"a visão repousa."**
- **Language:** primary copy is **Brazilian Portuguese (pt-BR)**. Keep diacritics.
- **Casing:** UI labels are UPPERCASE with wide tracking (.18–.22em). Titles use display blackletter.
- **Emoji:** none. The only "emoji-like" glyph permitted is the lozenge **◈** as an arcane bullet.
- **Examples:**
  - *"Grande Mestre, o senhor tem medo?"*
  - *"Uma visão de Arrodes."*
  - *"As próximas visões já se alinham na bruma."*

---

## VISUAL FOUNDATIONS

**Mood.** Occult, mysterious, atmospheric, desaturated — *"muted yet dramatic."* A dark base lit by
a single candle. **Never pure black or pure white.**

**Color.** Defined in `tokens/colors.css`.
- **Base:** near-black blue-violet — `--void #08070e`, `--abyss #0b0e14`, raised `--abyss-2/3`.
- **Silver** (cold metal) for every frame, contour, the Seal, and *all* text — `--silver-1 #e8eaee`
  → `--silver-3 #6b7180`, with `--silver-edge` as polished highlight.
- **Crimson** is the single accent and the constellation — `--crimson #c8102e`, glow peak
  `--crimson-bright #e63148`, pressed `--crimson-deep #8a0f1a`. Used for live state, progress, stars.
- **Mist** (the Gray Fog) — `--mist #5e5356` and friends, for drifting atmosphere only.
- **Candle gold** — `--candle #d4af37` — appears **rarely**: a clasp, a lantern flame, one tag.

**Typography.** All **pixel** typefaces, `image-rendering: pixelated` everywhere. See `tokens/typography.css`.
- **Display:** `Jacquard 24` — blackletter pixel for titles, section heads, the lockup. (`--font-display`)
- **Body/UI:** `DotGothic16` — clean pixel for song titles & body. (`--font-body`)
- **Labels/numerals:** `Pixelify Sans` — wide-tracked uppercase tags & timestamps. (`--font-ui`)
- *All three are Google Fonts* loaded in `tokens/fonts.css`. **No local TTFs ship** — if you need the
  widget fully offline, drop the `.ttf`s into `assets/fonts/` and swap `@import` for `@font-face`.

**Backgrounds.** Dark, layered, atmospheric — never flat. A vertical void gradient, a faint candle
**radial halo** behind the figure, drifting **mist** bands, twinkling **crimson stars**, and a soft
**vignette**. The character scene is rendered to a **low-res `<canvas>` and scaled up pixelated**.

**Borders & corners.** Pixel discipline: **no soft/rounded corners** — corners are hard, or carry a
baroque **corner sigil** (a silver right-angle with a tiny crimson pixel). Border widths are chunky:
2px pixel stroke, 3px silver frame, 4px for heroes. Radius tokens top out at a single 2px nick.

**Shadows.** Two systems, never mixed loosely:
- **HARD** drop shadows — offset solid blocks of `--void`, no blur (`--shadow-hard`, `--shadow-hard-lg`).
  This is the default depth for panels, covers, buttons.
- **GLOW** — the *only* soft light allowed — crimson and candle bloom (`--shadow-crimson`,
  `--shadow-candle`) for live/active emphasis.

**Motion (the heart of the brand).** The widget is **very animated**.
- A looping **character scene** while playing: tentacles sway, eyes pulse & blink, stars twinkle,
  mist drifts, the Seal pulses & bobs.
- **Click bursts:** pressing play emits a ring of crimson sigil sparks.
- **Hover:** controls reveal a rotated diamond-sigil ring; the primary button gains a crimson glow.
- **Press:** buttons translate *into* their hard shadow (a real pixel "clunk"), or scale to .86.
- **Easing:** `--ease-arcane` (slight overshoot) for playful controls, `--ease-soft` for chrome,
  `steps()` available for hard pixel snaps.
- **`prefers-reduced-motion`:** the scene renders one calm static frame; pins/rings stop animating.

**Layout.** The widget is a fixed-width floating panel (collapsed **144px**, expanded **340px**).
Everything sits on the 4px grid. Transparency/blur is **avoided** (the widget is opaque framed glass
over the desktop) except the scene's own internal atmospheric alpha.

**Imagery vibe.** Cool, desaturated, near-monochrome with crimson as the one warm-cold accent and a
whisper of candle gold. Pixel-art, grainy-dark, dramatic chiaroscuro.

---

## ICONOGRAPHY

Icons are **true pixel bitmaps** — never smooth/stroked vector icon sets, never emoji.

- The transport & sigil glyphs (play, pause, prev, next, shuffle, repeat, volume, mute, queue, cross,
  **seal**, **eye**) are defined as `'#'`-grid bitmaps and rendered as crisp `<rect>` pixels by the
  **`PixelGlyph`** component (`components/core/PixelGlyph.jsx`) — and mirrored for the standalone
  widget in `ui_kits/widget/pixel-icons.js`. `shape-rendering: crispEdges`, `image-rendering: pixelated`.
- **The Seal** (the silver many-pointed crown-star) is the brand emblem / logo / play-button motif /
  favicon. Drawn pixel-by-pixel — see `guidelines/brand-seal.html`.
- **Album art** is procedural: `PixelCover` draws a deterministic symmetric arcane sigil per seed/hue.
- The one permitted typographic glyph is **◈** (lozenge) as an arcane bullet in labels.
- **No external icon font or CDN icon set is used.** If you must extend the glyph set, add bitmaps to
  `PixelGlyph` rather than importing Lucide/Heroicons/etc. — a smooth vector icon would break the language.

---

## INDEX — what's in this folder

**Foundations**
- `styles.css` — the global entry (consumers link this one file; `@import`s only).
- `tokens/colors.css` · `tokens/typography.css` · `tokens/spacing.css` · `tokens/fonts.css`

**Components** (`window.EspelhoDoLoucoDesignSystem_28896b.*`)
- `components/core/` — **PixelGlyph**, **SigilButton**, **IconButton**, **Badge** (+ `core.card.html`)
- `components/surfaces/` — **Panel**, **PixelCover**, **ProgressBar**, **TrackRow** (+ `surfaces.card.html`)

**UI kit**
- `ui_kits/widget/` — the floating music widget: `index.html` (collapsed + expanded, interactive),
  `fool-scene.js` (the pixel-art character engine), `widget-app.jsx`, `pixel-icons.js`.

**Specimen cards** (the Design System tab) — `guidelines/`
- Colors: base · silver · crimson · mist & candle
- Type: display · body · UI labels
- Spacing: 4px grid · borders & shadows
- Brand: **O Louco** (live animated) · **The Seal** emblem · Voice

**Other**
- `uploads/` — the original client reference images.
- `SKILL.md` — makes this folder usable as a downloadable Agent Skill.

---

## Using the system

Link the stylesheet and read components off the namespace:
```html
<link rel="stylesheet" href="styles.css" />
<script src="_ds_bundle.js"></script>
<script>
  const { SigilButton, Panel, ProgressBar, TrackRow, PixelGlyph } =
    window.EspelhoDoLoucoDesignSystem_28896b;
</script>
```
Keep the laws: pixel everything, hard corners, silver type, crimson as the *single* accent, candle
gold scarce, motion alive — and speak as The Fool.
