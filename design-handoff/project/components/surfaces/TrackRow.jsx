import React from 'react';
import { PixelCover } from './PixelCover.jsx';

const CSS = `
.elo-trackrow { display: flex; align-items: center; gap: 10px; padding: 6px 7px; cursor: pointer;
  border: 1px solid transparent; image-rendering: pixelated;
  transition: background .14s, border-color .14s; }
.elo-trackrow:hover { background: var(--abyss-3); border-color: var(--grave); }
.elo-trackrow--active { background: var(--abyss-3); border-color: var(--crimson-deep); }
.elo-trackrow-num { width: 16px; text-align: center; font-family: var(--font-ui); font-size: 10px;
  color: var(--silver-3); flex: none; }
.elo-trackrow--active .elo-trackrow-num { color: var(--crimson-bright); }
.elo-trackrow-meta { min-width: 0; flex: 1; }
.elo-trackrow-t { font-family: var(--font-body); font-size: 13px; color: var(--silver-1);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.elo-trackrow-a { font-family: var(--font-ui); font-size: 9px; letter-spacing: .05em; color: var(--silver-3);
  margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.elo-trackrow-d { font-family: var(--font-ui); font-size: 10px; color: var(--silver-3); flex: none; }
`;

function ensureCss() {
  if (typeof document === 'undefined' || document.getElementById('elo-trackrow-css')) return;
  const s = document.createElement('style'); s.id = 'elo-trackrow-css'; s.textContent = CSS; document.head.appendChild(s);
}

function fmt(s) { if (typeof s !== 'number') return s; s = Math.max(0, Math.floor(s)); const m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }

/**
 * TrackRow — one entry in the "Próximas visões" queue: index, pixel cover,
 * title + artist, duration. Highlights crimson when `active`.
 */
export function TrackRow({ index, title, artist, duration, seed = 7, hue = 'crimson', active = false, onClick }) {
  ensureCss();
  return React.createElement('div', {
    className: 'elo-trackrow' + (active ? ' elo-trackrow--active' : ''), onClick
  },
    index != null ? React.createElement('span', { className: 'elo-trackrow-num' }, index) : null,
    React.createElement(PixelCover, { seed, hue, size: 28, framed: false }),
    React.createElement('div', { className: 'elo-trackrow-meta' },
      React.createElement('div', { className: 'elo-trackrow-t' }, title),
      React.createElement('div', { className: 'elo-trackrow-a' }, artist)),
    duration != null ? React.createElement('span', { className: 'elo-trackrow-d' }, fmt(duration)) : null
  );
}
