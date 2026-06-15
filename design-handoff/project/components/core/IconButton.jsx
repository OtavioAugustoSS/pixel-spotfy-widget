import React from 'react';
import { PixelGlyph } from './PixelGlyph.jsx';

const CSS = `
.elo-iconbtn { background: none; border: 2px solid transparent; color: var(--silver-2); cursor: pointer;
  width: 34px; height: 34px; display: grid; place-items: center; position: relative;
  transition: color .14s, transform .14s cubic-bezier(.34,1.2,.64,1); image-rendering: pixelated; }
.elo-iconbtn::before { content: ""; position: absolute; inset: 4px; border: 1px solid var(--silver-3);
  opacity: 0; transform: rotate(45deg); transition: opacity .14s; }
.elo-iconbtn:hover { color: var(--silver-1); }
.elo-iconbtn:hover::before { opacity: .5; }
.elo-iconbtn:active { transform: scale(.86); }
.elo-iconbtn--active { color: var(--crimson-bright); filter: drop-shadow(0 0 4px var(--crimson)); }
.elo-iconbtn--active::before { opacity: .7; border-color: var(--crimson-deep); }
.elo-iconbtn--lg { width: 48px; height: 48px; border: 2px solid var(--silver-2); background: var(--abyss-3);
  color: var(--silver-1); box-shadow: 3px 3px 0 0 var(--void); }
.elo-iconbtn--lg::before { inset: 6px; }
.elo-iconbtn--lg:hover { border-color: var(--crimson); color: var(--crimson-bright);
  box-shadow: 3px 3px 0 0 var(--void), 0 0 14px rgba(200,16,46,.5); }
.elo-iconbtn--lg:active { transform: translate(2px,2px); box-shadow: 1px 1px 0 0 var(--void); }
.elo-iconbtn:disabled { opacity: .35; cursor: not-allowed; }
`;

function ensureCss() {
  if (typeof document === 'undefined' || document.getElementById('elo-iconbtn-css')) return;
  const s = document.createElement('style'); s.id = 'elo-iconbtn-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * IconButton — square pixel-glyph control with the diamond-sigil hover ring.
 * Use `size="lg"` for the framed primary (play/pause); `active` lights it crimson.
 */
export function IconButton({ glyph = 'play', size = 'md', active = false, onClick, disabled, title, ...rest }) {
  ensureCss();
  const cls = 'elo-iconbtn' + (size === 'lg' ? ' elo-iconbtn--lg' : '') + (active ? ' elo-iconbtn--active' : '');
  return React.createElement('button', { className: cls, onClick, disabled, title, 'aria-label': title || glyph, ...rest },
    React.createElement(PixelGlyph, { name: glyph, size: size === 'lg' ? 20 : 18, color: 'currentColor' })
  );
}
