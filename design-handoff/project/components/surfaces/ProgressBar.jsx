import React from 'react';

const CSS = `
.elo-prog { display: flex; flex-direction: column; gap: 5px; image-rendering: pixelated; }
.elo-prog-track { position: relative; height: 8px; background: var(--abyss-3); border: 2px solid var(--grave); cursor: pointer; }
.elo-prog-fill { position: absolute; top: 0; left: 0; bottom: 0; background: var(--crimson);
  box-shadow: 0 0 8px var(--crimson-bright); }
.elo-prog-fill::after { content: ""; position: absolute; right: -1px; top: -3px; width: 4px; height: 10px;
  background: var(--crimson-bright); box-shadow: 0 0 8px var(--crimson-bright); }
.elo-prog-times { display: flex; justify-content: space-between;
  font-family: var(--font-ui); font-size: 10px; letter-spacing: .08em; color: var(--silver-3); }
`;

function ensureCss() {
  if (typeof document === 'undefined' || document.getElementById('elo-prog-css')) return;
  const s = document.createElement('style'); s.id = 'elo-prog-css'; s.textContent = CSS; document.head.appendChild(s);
}

function fmt(s) { s = Math.max(0, Math.floor(s)); const m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }

/**
 * ProgressBar — the crimson, glowing seek/progress bar. Click to seek.
 * Pass `duration` to show mm:ss / -mm:ss timestamps beneath.
 */
export function ProgressBar({ value = 0, duration, onSeek, remaining = true }) {
  ensureCss();
  const ratio = Math.min(1, Math.max(0, value));
  const handle = (e) => {
    if (!onSeek) return;
    const r = e.currentTarget.getBoundingClientRect();
    onSeek(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };
  return React.createElement('div', { className: 'elo-prog' },
    React.createElement('div', { className: 'elo-prog-track', onClick: handle },
      React.createElement('div', { className: 'elo-prog-fill', style: { width: ratio * 100 + '%' } })),
    duration != null ? React.createElement('div', { className: 'elo-prog-times' },
      React.createElement('span', null, fmt(ratio * duration)),
      React.createElement('span', null, (remaining ? '-' + fmt(duration - ratio * duration) : fmt(duration)))
    ) : null
  );
}
