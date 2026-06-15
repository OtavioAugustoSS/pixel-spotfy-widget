---
name: espelho-do-louco-design
description: Use this skill to generate well-branded interfaces and assets for Espelho do Louco — a pixel-art, victorian-gothic cosmic-horror desktop music widget themed on "O Louco" (Mr. Fool / Klein Moretti) from Lord of the Mysteries. Dark, muted-yet-dramatic, silver + crimson, very animated. Contains design guidelines, color & type tokens, fonts, the pixel-art character engine, and reusable UI components.
user-invocable: true
---

# Espelho do Louco — design skill

Read **`readme.md`** in this skill first — it is the full design guide (voice, color, type,
iconography, motion, and the file index). Then explore the other files.

## What's here
- **`styles.css`** + **`tokens/`** — link `styles.css` to get every color/type/spacing token and the
  three pixel fonts (Jacquard 24, DotGothic16, Pixelify Sans, via Google Fonts).
- **`components/`** — React primitives, bundled to `window.EspelhoDoLoucoDesignSystem_28896b`
  (PixelGlyph, SigilButton, IconButton, Badge, Panel, PixelCover, ProgressBar, TrackRow).
- **`ui_kits/widget/`** — the floating music widget (collapsed + expanded) and `fool-scene.js`,
  the canvas pixel-art engine that draws & animates The Fool. Reuse it for any hero/brand moment.
- **`guidelines/`** — specimen cards (colors, type, spacing, brand) you can open as references.
- **`uploads/`** — original character reference images.

## How to work
- **Throwaway visuals (slides, mocks, prototypes):** copy the assets you need (`fool-scene.js`,
  `pixel-icons.js`, token CSS) into your output folder and build self-contained static HTML so the
  user can view it. Do not hotlink across folders you don't control.
- **Production code:** read the rules here and reference the tokens + components directly.

## Non-negotiable brand laws
1. **Pixel everything** — `image-rendering: pixelated`; pixel fonts; bitmap icons (extend `PixelGlyph`,
   never import a smooth vector icon set or emoji).
2. **Hard corners** — no soft rounding; use chunky 2–3px borders and baroque corner sigils.
3. **Silver type, crimson accent** — all text is cold silver; crimson is the *single* dramatic accent
   and the stars; candle gold is rare; never pure black/white.
4. **Two shadow systems** — HARD offset blocks for depth, soft GLOW only for live/active crimson & candle.
5. **Alive** — loop the character when "playing," burst sparks on click, sway/twinkle/drift ambiently,
   and collapse it all gracefully under `prefers-reduced-motion`.
6. **Speak as The Fool** — arcane, reverent pt-BR. Tracks are "visões"; the queue is "Próximas visões."

If invoked with no brief, ask what the user wants to build, ask a few sharp questions, then act as an
expert designer and deliver either HTML artifacts or production code.
