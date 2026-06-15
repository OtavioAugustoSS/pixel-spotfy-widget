import React from 'react';

const CSS = `
.elo-panel { position: relative; background: var(--abyss); border: 3px solid var(--silver-2);
  box-shadow: 5px 5px 0 0 var(--void), 0 0 22px rgba(8,7,14,.8); image-rendering: pixelated; }
.elo-panel-corner { position: absolute; width: 8px; height: 8px; z-index: 4; pointer-events: none; }
.elo-panel-corner::before, .elo-panel-corner::after { content: ""; position: absolute; background: var(--silver-edge); }
.elo-panel-corner::before { width: 8px; height: 2px; top: 0; left: 0; }
.elo-panel-corner::after { width: 2px; height: 8px; top: 0; left: 0; }
.elo-panel-corner i { position: absolute; width: 2px; height: 2px; background: var(--crimson); top: 3px; left: 3px; }
.elo-panel-corner.tl { top: -1px; left: -1px; }
.elo-panel-corner.tr { top: -1px; right: -1px; transform: scaleX(-1); }
.elo-panel-corner.bl { bottom: -1px; left: -1px; transform: scaleY(-1); }
.elo-panel-corner.br { bottom: -1px; right: -1px; transform: scale(-1,-1); }
.elo-panel-head { display: flex; align-items: center; gap: 8px; padding: 10px 12px;
  border-bottom: 2px solid var(--grave); }
.elo-panel-title { font-family: var(--font-ui); font-size: 10px; letter-spacing: .22em; text-transform: uppercase;
  color: var(--silver-2); }
.elo-panel-rule { flex: 1; height: 1px; background: linear-gradient(90deg, var(--grave), transparent); }
.elo-panel-body { padding: 12px 14px; }
`;

function ensureCss() {
  if (typeof document === 'undefined' || document.getElementById('elo-panel-css')) return;
  const s = document.createElement('style'); s.id = 'elo-panel-css'; s.textContent = CSS; document.head.appendChild(s);
}

/**
 * Panel — the baroque silver-framed container with corner sigils and a hard
 * drop shadow. The base surface every widget chrome is built on.
 */
export function Panel({ children, title, corners = true, padded = true, style, ...rest }) {
  ensureCss();
  return React.createElement('div', { className: 'elo-panel', style, ...rest },
    corners ? ['tl', 'tr', 'bl', 'br'].map((p) =>
      React.createElement('span', { key: p, className: 'elo-panel-corner ' + p }, React.createElement('i'))) : null,
    title ? React.createElement('div', { className: 'elo-panel-head' },
      React.createElement('span', { className: 'elo-panel-title' }, title),
      React.createElement('span', { className: 'elo-panel-rule' })) : null,
    React.createElement('div', { className: padded ? 'elo-panel-body' : '' }, children)
  );
}
