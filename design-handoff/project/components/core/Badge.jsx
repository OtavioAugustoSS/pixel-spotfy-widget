import React from 'react';
import { PixelGlyph } from './PixelGlyph.jsx';

const CSS = `
.elo-badge { font-family: var(--font-ui); font-size: 9px; letter-spacing: .16em; text-transform: uppercase;
  display: inline-flex; align-items: center; gap: 5px; padding: 3px 8px; image-rendering: pixelated;
  border: 2px solid var(--grave); color: var(--silver-2); background: var(--abyss-2); }
.elo-badge--crimson { border-color: var(--crimson-deep); color: var(--crimson-bright); }
.elo-badge--candle { border-color: var(--candle-deep); color: var(--candle); }
.elo-badge--silver { border-color: var(--silver-3); color: var(--silver-1); }
`;

function ensureCss() {
  if (typeof document === 'undefined' || document.getElementById('elo-badge-css')) return;
  const s = document.createElement('style'); s.id = 'elo-badge-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Badge — a small arcane tag (an arcanum, a state, a sequence number).
 * Pair with a `seal`/`eye` glyph for an emblemed tag.
 */
export function Badge({ children, variant = 'default', glyph }) {
  ensureCss();
  const cls = 'elo-badge' + (variant !== 'default' ? ' elo-badge--' + variant : '');
  return React.createElement('span', { className: cls },
    glyph ? React.createElement(PixelGlyph, { name: glyph, size: 10, color: 'currentColor' }) : null,
    children
  );
}
