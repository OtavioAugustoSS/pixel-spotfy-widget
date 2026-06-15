import React from 'react';
import { PixelGlyph } from './PixelGlyph.jsx';

const CSS = `
.elo-sigilbtn { font-family: var(--font-ui); font-size: 11px; letter-spacing: .16em; text-transform: uppercase;
  display: inline-flex; align-items: center; gap: 8px; cursor: pointer; padding: 9px 16px;
  background: var(--abyss-3); color: var(--silver-1); border: 2px solid var(--silver-2);
  box-shadow: 3px 3px 0 0 var(--void); transition: color .14s, border-color .14s, box-shadow .14s, transform .14s cubic-bezier(.4,0,.2,1);
  image-rendering: pixelated; position: relative; }
.elo-sigilbtn:hover { border-color: var(--crimson); color: var(--crimson-bright);
  box-shadow: 3px 3px 0 0 var(--void), 0 0 14px rgba(200,16,46,.5); }
.elo-sigilbtn:active { transform: translate(2px,2px); box-shadow: 1px 1px 0 0 var(--void); }
.elo-sigilbtn:disabled { opacity: .38; cursor: not-allowed; transform: none; box-shadow: 3px 3px 0 0 var(--void); border-color: var(--silver-3); color: var(--silver-3); }
.elo-sigilbtn--ghost { background: transparent; border-color: var(--silver-3); box-shadow: none; color: var(--silver-2); }
.elo-sigilbtn--ghost:hover { border-color: var(--silver-1); color: var(--silver-1); box-shadow: none; }
.elo-sigilbtn--ghost:active { transform: scale(.95); box-shadow: none; }
.elo-sigilbtn--danger { border-color: var(--crimson-deep); color: var(--crimson-bright); }
.elo-sigilbtn--danger:hover { background: var(--crimson-ash); border-color: var(--crimson); }
`;

function ensureCss() {
  if (typeof document === 'undefined' || document.getElementById('elo-sigilbtn-css')) return;
  const s = document.createElement('style'); s.id = 'elo-sigilbtn-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * SigilButton — the arcane primary action. Chunky silver frame, hard drop
 * shadow, crimson glow on hover, presses INTO the shadow.
 */
export function SigilButton({ children, variant = 'primary', glyph, onClick, disabled, type = 'button', ...rest }) {
  ensureCss();
  const cls = 'elo-sigilbtn' + (variant !== 'primary' ? ' elo-sigilbtn--' + variant : '');
  return React.createElement('button', { className: cls, onClick, disabled, type, ...rest },
    glyph ? React.createElement(PixelGlyph, { name: glyph, size: 14, color: 'currentColor' }) : null,
    children
  );
}
