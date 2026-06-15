/* @ds-bundle: {"format":3,"namespace":"EspelhoDoLoucoDesignSystem_28896b","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"PixelGlyph","sourcePath":"components/core/PixelGlyph.jsx"},{"name":"GLYPH_NAMES","sourcePath":"components/core/PixelGlyph.jsx"},{"name":"SigilButton","sourcePath":"components/core/SigilButton.jsx"},{"name":"Panel","sourcePath":"components/surfaces/Panel.jsx"},{"name":"PixelCover","sourcePath":"components/surfaces/PixelCover.jsx"},{"name":"ProgressBar","sourcePath":"components/surfaces/ProgressBar.jsx"},{"name":"TrackRow","sourcePath":"components/surfaces/TrackRow.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"d31003034a7d","components/core/IconButton.jsx":"871b535828ae","components/core/PixelGlyph.jsx":"d65f7c8db167","components/core/SigilButton.jsx":"f7f7db1146f7","components/surfaces/Panel.jsx":"c33b360129ec","components/surfaces/PixelCover.jsx":"df8105c2e3f4","components/surfaces/ProgressBar.jsx":"f9c428a7625f","components/surfaces/TrackRow.jsx":"54b0b891d3b1","ui_kits/widget/fool-scene.js":"a669d7ba8b33","ui_kits/widget/pixel-icons.js":"110952b94cba","ui_kits/widget/widget-app.jsx":"cd54d1181853"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.EspelhoDoLoucoDesignSystem_28896b = window.EspelhoDoLoucoDesignSystem_28896b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/PixelGlyph.jsx
try { (() => {
/* Pixel bitmaps — '#' = a lit pixel. Shared transport & sigil glyphs. */
const GLYPHS = {
  play: ['.#.......', '.##......', '.###.....', '.####....', '.#####...', '.####....', '.###.....', '.##......', '.#.......'],
  pause: ['.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..'],
  prev: ['#.....#..', '#....##..', '#...###..', '#..####..', '#.#####..', '#..####..', '#...###..', '#....##..', '#.....#..'],
  next: ['..#.....#', '..##....#', '..###...#', '..####..#', '..#####.#', '..####..#', '..###...#', '..##....#', '..#.....#'],
  shuffle: ['###....#.', '...#..###', '....##...', '.....#...', '....##...', '...#..###', '###....#.', '.........', '.........'],
  repeat: ['.........', '.######..', '.#....###', '.#.....#.', '.#.....#.', '.#.....#.', '###....#.', '..######.', '.........'],
  repeat1: ['.........', '.######..', '.#..#.###', '.#.##..#.', '.#..#..#.', '.#..#..#.', '###....#.', '..######.', '.........'],
  volume: ['....#....', '...##..#.', '..###.#.#', '#####.#.#', '#####.#.#', '#####.#.#', '..###.#.#', '...##..#.', '....#....'],
  mute: ['....#....', '...##....', '..###.#.#', '#####..#.', '#####.#.#', '#####.#.#', '..###.#.#', '...##....', '....#....'],
  queue: ['.#######.', '.........', '.#######.', '.........', '.#######.', '.........', '.###.....', '.........', '.###.....'],
  cross: ['#.......#', '.#.....#.', '..#...#..', '...#.#...', '....#....', '...#.#...', '..#...#..', '.#.....#.', '#.......#'],
  seal: ['....#....', '....#....', '..#.#.#..', '...###...', '####.####', '...###...', '..#.#.#..', '....#....', '....#....'],
  eye: ['.........', '..#####..', '.#.....#.', '#..###..#', '#.#####.#', '#..###..#', '.#.....#.', '..#####..', '.........']
};

/**
 * PixelGlyph — a crisp pixel-art icon drawn as <rect> bitmap.
 * Used by IconButton, SigilButton and anywhere a transport/sigil mark is needed.
 */
function PixelGlyph({
  name = 'play',
  size = 18,
  color = 'currentColor',
  style
}) {
  const grid = GLYPHS[name] || GLYPHS.play;
  const rows = grid.length,
    cols = grid[0].length,
    unit = size / cols;
  const rects = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (grid[y][x] === '#') {
        rects.push(React.createElement('rect', {
          key: y + '-' + x,
          x: x * unit,
          y: y * unit,
          width: unit + 0.4,
          height: unit + 0.4,
          fill: color
        }));
      }
    }
  }
  return React.createElement('svg', {
    width: size,
    height: rows / cols * size,
    viewBox: `0 0 ${size} ${rows / cols * size}`,
    shapeRendering: 'crispEdges',
    'aria-hidden': 'true',
    style: {
      display: 'block',
      imageRendering: 'pixelated',
      ...style
    }
  }, rects);
}
const GLYPH_NAMES = Object.keys(GLYPHS);
Object.assign(__ds_scope, { PixelGlyph, GLYPH_NAMES });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PixelGlyph.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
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
  const s = document.createElement('style');
  s.id = 'elo-badge-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Badge — a small arcane tag (an arcanum, a state, a sequence number).
 * Pair with a `seal`/`eye` glyph for an emblemed tag.
 */
function Badge({
  children,
  variant = 'default',
  glyph
}) {
  ensureCss();
  const cls = 'elo-badge' + (variant !== 'default' ? ' elo-badge--' + variant : '');
  return React.createElement('span', {
    className: cls
  }, glyph ? React.createElement(__ds_scope.PixelGlyph, {
    name: glyph,
    size: 10,
    color: 'currentColor'
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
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
  const s = document.createElement('style');
  s.id = 'elo-iconbtn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * IconButton — square pixel-glyph control with the diamond-sigil hover ring.
 * Use `size="lg"` for the framed primary (play/pause); `active` lights it crimson.
 */
function IconButton({
  glyph = 'play',
  size = 'md',
  active = false,
  onClick,
  disabled,
  title,
  ...rest
}) {
  ensureCss();
  const cls = 'elo-iconbtn' + (size === 'lg' ? ' elo-iconbtn--lg' : '') + (active ? ' elo-iconbtn--active' : '');
  return React.createElement('button', {
    className: cls,
    onClick,
    disabled,
    title,
    'aria-label': title || glyph,
    ...rest
  }, React.createElement(__ds_scope.PixelGlyph, {
    name: glyph,
    size: size === 'lg' ? 20 : 18,
    color: 'currentColor'
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/SigilButton.jsx
try { (() => {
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
  const s = document.createElement('style');
  s.id = 'elo-sigilbtn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * SigilButton — the arcane primary action. Chunky silver frame, hard drop
 * shadow, crimson glow on hover, presses INTO the shadow.
 */
function SigilButton({
  children,
  variant = 'primary',
  glyph,
  onClick,
  disabled,
  type = 'button',
  ...rest
}) {
  ensureCss();
  const cls = 'elo-sigilbtn' + (variant !== 'primary' ? ' elo-sigilbtn--' + variant : '');
  return React.createElement('button', {
    className: cls,
    onClick,
    disabled,
    type,
    ...rest
  }, glyph ? React.createElement(__ds_scope.PixelGlyph, {
    name: glyph,
    size: 14,
    color: 'currentColor'
  }) : null, children);
}
Object.assign(__ds_scope, { SigilButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SigilButton.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/Panel.jsx
try { (() => {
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
  const s = document.createElement('style');
  s.id = 'elo-panel-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

/**
 * Panel — the baroque silver-framed container with corner sigils and a hard
 * drop shadow. The base surface every widget chrome is built on.
 */
function Panel({
  children,
  title,
  corners = true,
  padded = true,
  style,
  ...rest
}) {
  ensureCss();
  return React.createElement('div', {
    className: 'elo-panel',
    style,
    ...rest
  }, corners ? ['tl', 'tr', 'bl', 'br'].map(p => React.createElement('span', {
    key: p,
    className: 'elo-panel-corner ' + p
  }, React.createElement('i'))) : null, title ? React.createElement('div', {
    className: 'elo-panel-head'
  }, React.createElement('span', {
    className: 'elo-panel-title'
  }, title), React.createElement('span', {
    className: 'elo-panel-rule'
  })) : null, React.createElement('div', {
    className: padded ? 'elo-panel-body' : ''
  }, children));
}
Object.assign(__ds_scope, { Panel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/Panel.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/PixelCover.jsx
try { (() => {
const HUES = {
  crimson: ['#c8102e', '#e63148', '#8a0f1a'],
  silver: ['#9da3b4', '#e8eaee', '#5a6072'],
  candle: ['#d4af37', '#f0d574', '#9c7d22']
};
function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = s * 16807 % 2147483647;
    return (s - 1) / 2147483646;
  };
}
function draw(canvas, seed, hue) {
  const N = 16;
  canvas.width = N;
  canvas.height = N;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const cols = HUES[hue] || HUES.crimson;
  const g = ctx.createLinearGradient(0, 0, N, N);
  g.addColorStop(0, '#0c0e16');
  g.addColorStop(1, '#08070e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, N, N);
  const R = seeded(seed);
  for (let y = 1; y < N - 1; y++) {
    for (let x = 0; x < N / 2; x++) {
      if (R() > 0.62) {
        ctx.fillStyle = R() > 0.8 ? cols[1] : R() > 0.5 ? cols[0] : cols[2];
        ctx.fillRect(x, y, 1, 1);
        ctx.fillRect(N - 1 - x, y, 1, 1);
      }
    }
  }
  ctx.fillStyle = cols[1];
  ctx.fillRect(N / 2 - 1, 2, 2, N - 4);
  ctx.fillRect(2, N / 2 - 1, N - 4, 2);
  ctx.fillStyle = cols[0];
  ctx.fillRect(N / 2 - 1, N / 2 - 1, 2, 2);
  ctx.fillStyle = '#1f2433';
  ctx.fillRect(0, 0, N, 1);
  ctx.fillRect(0, N - 1, N, 1);
  ctx.fillRect(0, 0, 1, N);
  ctx.fillRect(N - 1, 0, 1, N);
}

/**
 * PixelCover — procedural pixel-art album cover: a symmetric arcane sigil
 * tinted crimson / silver / candle. Deterministic per `seed`.
 */
function PixelCover({
  seed = 7,
  hue = 'crimson',
  size = 56,
  framed = true
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current) draw(ref.current, seed, hue);
  }, [seed, hue]);
  return React.createElement('canvas', {
    ref,
    style: {
      width: size,
      height: size,
      display: 'block',
      imageRendering: 'pixelated',
      border: framed ? '2px solid var(--silver-2)' : 'none',
      boxShadow: framed ? '3px 3px 0 0 var(--void)' : 'none'
    }
  });
}
Object.assign(__ds_scope, { PixelCover });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/PixelCover.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/ProgressBar.jsx
try { (() => {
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
  const s = document.createElement('style');
  s.id = 'elo-prog-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function fmt(s) {
  s = Math.max(0, Math.floor(s));
  const m = Math.floor(s / 60),
    r = s % 60;
  return m + ':' + (r < 10 ? '0' : '') + r;
}

/**
 * ProgressBar — the crimson, glowing seek/progress bar. Click to seek.
 * Pass `duration` to show mm:ss / -mm:ss timestamps beneath.
 */
function ProgressBar({
  value = 0,
  duration,
  onSeek,
  remaining = true
}) {
  ensureCss();
  const ratio = Math.min(1, Math.max(0, value));
  const handle = e => {
    if (!onSeek) return;
    const r = e.currentTarget.getBoundingClientRect();
    onSeek(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  };
  return React.createElement('div', {
    className: 'elo-prog'
  }, React.createElement('div', {
    className: 'elo-prog-track',
    onClick: handle
  }, React.createElement('div', {
    className: 'elo-prog-fill',
    style: {
      width: ratio * 100 + '%'
    }
  })), duration != null ? React.createElement('div', {
    className: 'elo-prog-times'
  }, React.createElement('span', null, fmt(ratio * duration)), React.createElement('span', null, remaining ? '-' + fmt(duration - ratio * duration) : fmt(duration))) : null);
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/surfaces/TrackRow.jsx
try { (() => {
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
  const s = document.createElement('style');
  s.id = 'elo-trackrow-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
function fmt(s) {
  if (typeof s !== 'number') return s;
  s = Math.max(0, Math.floor(s));
  const m = Math.floor(s / 60),
    r = s % 60;
  return m + ':' + (r < 10 ? '0' : '') + r;
}

/**
 * TrackRow — one entry in the "Próximas visões" queue: index, pixel cover,
 * title + artist, duration. Highlights crimson when `active`.
 */
function TrackRow({
  index,
  title,
  artist,
  duration,
  seed = 7,
  hue = 'crimson',
  active = false,
  onClick
}) {
  ensureCss();
  return React.createElement('div', {
    className: 'elo-trackrow' + (active ? ' elo-trackrow--active' : ''),
    onClick
  }, index != null ? React.createElement('span', {
    className: 'elo-trackrow-num'
  }, index) : null, React.createElement(__ds_scope.PixelCover, {
    seed,
    hue,
    size: 28,
    framed: false
  }), React.createElement('div', {
    className: 'elo-trackrow-meta'
  }, React.createElement('div', {
    className: 'elo-trackrow-t'
  }, title), React.createElement('div', {
    className: 'elo-trackrow-a'
  }, artist)), duration != null ? React.createElement('span', {
    className: 'elo-trackrow-d'
  }, fmt(duration)) : null);
}
Object.assign(__ds_scope, { TrackRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/surfaces/TrackRow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/widget/fool-scene.js
try { (() => {
/* ══════════════════════════════════════════════════════════════════════
   FOOL SCENE — hand-pixeled sprite of "O Louco" (Mr. Fool / Klein Moretti)
   A hand-authored pixel-art bust: hooded head bowed, face in shadow,
   holding the silver tarot relic to his chest — with voluminous animated
   tentacles billowing from beneath the cloak, the silver Seal floating
   above, crimson constellations, drifting Gray Fog.

   Low-res backing store scaled up with image-rendering:pixelated.
   window.FoolScene.mount(canvas, { logicalW, logicalH, playing }) -> ctrl
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  // ── sprite palette (letters → colors) ──
  var COLORS = {
    '.': null,
    a: '#05060b',
    // hood interior / deepest void
    b: '#0b0e16',
    // cloak dark
    c: '#141826',
    // cloak mid
    d: '#232a3b',
    // cloak fold (lit)
    e: '#343b4d',
    // rim dim
    f: '#5a6072',
    // rim silver
    g: '#9aa0b1',
    // silver light
    h: '#c8ccd6',
    // silver bright
    i: '#5b4f54',
    // face shadow
    i: '#a8794f',
    // skin shadow (warm)
    j: '#dcb78e',
    // skin
    k: '#f0d6ad',
    // skin highlight
    l: '#3a2230',
    // features (eyes/mouth)
    m: '#3a2c22',
    // hair
    M: '#54402e',
    // hair highlight
    n: '#c8102e',
    // crimson
    o: '#e63148',
    // crimson bright
    p: '#d4af37',
    // gold
    P: '#f4d98a',
    // gold bright
    q: '#cf8f86' // blush
  };

  // ── hand-authored chibi hooded Klein bust (left half, 26 cols, mirrored) ──
  // gold-trimmed black hood, brown bangs, serene closed eyes, gold earrings.
  var HEAD = ['..........................', '.....................bbPpp', '..................fbbbbpPp', '...............fbbbbbbbbbb', '.............fbbbbbbbbbbbb', '...........fbbbbbbbbbbbbbb', '..........fbbbbbbpmmmmmmmm', '.........fbbbbbbpmmmmmmmmm', '........fbbbbbbpmmmMmmmmmM', '........fbbbbbpmmjjjjjjjmm', '........fbbbbbpmjjlljjjjjj', '........fbbbbbpmjqjjjjjjjj', '........fbbbbbpmjjjjjjjjll', '.........fbbbPmjjjjjjjjjjj', '..........fbbpmijjjjjjjjjj', '...........fbpbmijjjjjjjjj', '............fbbbiijjjjjjjj', '............fbbbbbijjjjjjj'];

  // ── lower-body half-widths (rows 18..54) → procedural cloak drape ──
  var HW = [15, 17, 19, 20, 21, 22, 23, 24, 25, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 25, 25, 24, 23, 22, 20, 18, 15, 12, 9];
  function cloakRow(hw) {
    var L = 26 - hw,
      s = '';
    for (var c = 0; c < 26; c++) {
      if (c < L) s += '.';else if (c === L) s += 'f';else if (c === L + 1) s += 'e';else if (c === 21) s += 'c';else s += 'b';
    }
    return s;
  }
  var SPRITE = HEAD.slice();
  for (var hi = 0; hi < HW.length; hi++) SPRITE.push(cloakRow(HW[hi]));
  var SPR_H = SPRITE.length; // 55 rows
  var HALF = 26,
    FULLW = 52;
  function rnd(seed) {
    var s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = s * 16807 % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  // crimson/silver constants reused by fx
  var FX = {
    star: '#c8102e',
    starHi: '#e63148',
    eye: '#e63148',
    eyeHot: '#ffd9dc',
    seal: '#c4c8d2',
    sealHi: '#e8eaee',
    sealSh: '#5a6072',
    cloakSh: '#070811',
    cloak: '#0b0e16',
    rim: '#5a6072',
    rimLit: '#9aa0b1',
    mistPale: '#8b8389',
    mist: '94,83,86',
    mistHi: '139,131,137',
    candle: '#d4af37'
  };
  function mount(canvas, opts) {
    opts = opts || {};
    var LW = opts.logicalW || 120,
      LH = opts.logicalH || 150;
    canvas.width = LW;
    canvas.height = LH;
    canvas.style.imageRendering = 'pixelated';
    var ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    var playing = !!opts.playing;
    var showFigure = opts.figure !== false; // set figure:false to leave an empty atmospheric stage
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cx = Math.round(LW / 2);
    var SC = Math.max(1, Math.round(LH / 76)); // sprite cell size in px (height-driven)
    var f = SC / 2; // fx scale factor
    function S(v) {
      return Math.round(v * (LH / 150));
    }
    var originX = Math.round(cx - HALF * SC);
    var baseOriginY = Math.round(S(12));

    // star field
    var R = rnd(909 + LW * 7);
    var stars = [];
    for (var i = 0; i < 28; i++) stars.push({
      x: Math.floor(R() * LW),
      y: Math.floor(R() * (LH * 0.5)),
      ph: R() * Math.PI * 2,
      sp: 0.6 + R() * 1.5,
      big: R() > 0.82
    });
    var cS = LH / 150;
    var constellation = [{
      x: cx - 30 * cS,
      y: 14 * cS
    }, {
      x: cx - 12 * cS,
      y: 8 * cS
    }, {
      x: cx + 8 * cS,
      y: 12 * cS
    }, {
      x: cx + 28 * cS,
      y: 7 * cS
    }, {
      x: cx + 14 * cS,
      y: 24 * cS
    }, {
      x: cx - 8 * cS,
      y: 26 * cS
    }];
    var sparks = [];
    function burst(bx, by) {
      if (reduced) return;
      bx = bx == null ? cx : bx;
      by = by == null ? LH * 0.45 : by;
      for (var k = 0; k < 16; k++) {
        var a = k / 16 * Math.PI * 2 + Math.random() * 0.4,
          v = 0.5 + Math.random() * 1.5;
        sparks.push({
          x: bx,
          y: by,
          vx: Math.cos(a) * v,
          vy: Math.sin(a) * v - 0.3,
          life: 1
        });
      }
    }
    function px(x, y, w, h, c) {
      ctx.fillStyle = c;
      ctx.fillRect(x | 0, y | 0, Math.max(1, w | 0), Math.max(1, h | 0));
    }

    // ── the floating Seal — the Path of the Fool emblem ──
    function drawSeal(t) {
      var sx = cx,
        sy = S(13);
      var pulse = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t / 700);
      sy += reduced ? 0 : Math.round(Math.sin(t / 900) * (LH / 150));
      var u = Math.max(1, S(1));
      // glow
      ctx.save();
      ctx.globalAlpha = 0.08 + pulse * 0.16;
      ctx.fillStyle = FX.sealHi;
      ctx.beginPath();
      ctx.arc(sx, sy, S(11), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // faint hexagram outline behind the emblem
      ctx.save();
      ctx.globalAlpha = 0.20 + pulse * 0.12;
      ctx.strokeStyle = FX.sealSh;
      ctx.lineWidth = 1;
      var rr = S(10);
      for (var fl = 0; fl < 2; fl++) {
        ctx.beginPath();
        for (var a = 0; a < 3; a++) {
          var ang = -Math.PI / 2 + (fl ? Math.PI / 3 : 0) + a * 2 * Math.PI / 3;
          var X = sx + Math.cos(ang) * rr,
            Y = sy + Math.sin(ang) * rr;
          if (a === 0) ctx.moveTo(X, Y);else ctx.lineTo(X, Y);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();
      // crown: central spike + two horns
      px(sx - u, sy - S(9), u * 2, S(5), FX.seal);
      px(sx - u, sy - S(10), u * 2, u, FX.sealHi);
      px(sx - S(5), sy - S(6), u * 2, u * 2, FX.seal);
      px(sx - S(6), sy - S(4), u, u * 2, FX.seal);
      px(sx + S(3), sy - S(6), u * 2, u * 2, FX.seal);
      px(sx + S(5), sy - S(4), u, u * 2, FX.seal);
      // knot body (diamond) with gold core
      px(sx - S(4), sy - S(1), S(8), u * 2, FX.seal);
      px(sx - S(2), sy + S(1), S(4), u * 2, FX.sealSh);
      px(sx - u, sy - u, u * 2, u * 2, FX.candle);
      // downward tail
      px(sx - u, sy + S(3), u * 2, S(5), FX.seal);
      px(sx - u, sy + S(7), u * 2, u * 2, FX.sealHi);
    }

    // ── voluminous tentacle ──
    function drawTentacle(bx, by, dir, len, t, phase, reach, amp) {
      var x = bx,
        y = by,
        w = SC,
        drop = SC * len * 0.82,
        curl = SC * len * 0.55;
      for (var s = 1; s <= len; s++) {
        var p = s / len;
        var sway = reduced ? 0 : Math.sin(t / 640 + phase + p * 3.6) * amp * p;
        var out = Math.sin(p * Math.PI * 0.82);
        x = bx + dir * (SC * 2 + out * reach) + sway;
        y = by + p * drop - (p > 0.72 ? (p - 0.72) * curl : 0);
        w = Math.max(SC, Math.round(SC * 3 * (1 - p * 0.45)));
        px(x - SC, y + SC, w + SC * 2, SC * 2, FX.cloakSh); // underside shadow
        px(x, y, w + SC, SC * 2, p < 0.4 ? FX.cloak : p < 0.75 ? FX.rim : FX.mistPale); // body
        px(x, y - 1, Math.max(SC, w - SC), SC, FX.rimLit); // top highlight
        if (s % 2 === 0 && p > 0.12) px(x + (dir > 0 ? w - SC : 0), y + SC, SC, SC, FX.sealHi); // sucker
      }
      px(x, y, SC * 2, SC * 2, FX.rimLit);
    }
    function drawTentacles(t, hb) {
      drawTentacle(cx - 44 * f, hb - 6 * f, -1, 16, t, 0.0, 34 * f, S(5));
      drawTentacle(cx - 40 * f, hb + 2 * f, -1, 18, t, 0.8, 40 * f, S(6));
      drawTentacle(cx - 29 * f, hb + 8 * f, -1, 17, t, 1.5, 30 * f, S(5));
      drawTentacle(cx - 17 * f, hb + 14 * f, -1, 15, t, 2.2, 22 * f, S(4));
      drawTentacle(cx - 6 * f, hb + 18 * f, -1, 13, t, 2.9, 15 * f, S(3));
      drawTentacle(cx + 6 * f, hb + 18 * f, 1, 13, t, 3.5, 15 * f, S(3));
      drawTentacle(cx + 17 * f, hb + 14 * f, 1, 15, t, 1.1, 22 * f, S(4));
      drawTentacle(cx + 29 * f, hb + 8 * f, 1, 17, t, 4.2, 30 * f, S(5));
      drawTentacle(cx + 40 * f, hb + 2 * f, 1, 18, t, 2.6, 40 * f, S(6));
      drawTentacle(cx + 44 * f, hb - 6 * f, 1, 16, t, 5.0, 34 * f, S(5));
    }

    // ── the hand-pixeled sprite ──
    function drawSprite(oy) {
      for (var y = 0; y < SPR_H; y++) {
        var row = SPRITE[y];
        for (var c = 0; c < HALF; c++) {
          var col = COLORS[row[c]];
          if (!col) continue;
          var X = originX + c * SC,
            Y = oy + y * SC;
          ctx.fillStyle = col;
          ctx.fillRect(X, Y, SC, SC);
          ctx.fillRect(originX + (FULLW - 1 - c) * SC, Y, SC, SC); // mirror
        }
      }
    }
    function drawRelic(oy) {
      // small silver tarot relic cupped at the chest
      var cw = 9 * SC,
        ch = 10 * SC;
      var rx = cx - cw / 2,
        ry = oy + 27 * SC;
      px(rx - SC, ry - SC, cw + SC * 2, ch + SC * 2, '#070811'); // shadow backing
      px(rx, ry, cw, ch, '#8a909e'); // frame
      px(rx + SC, ry + SC, cw - SC * 2, ch - SC * 2, '#c0c4ce'); // silver face
      px(rx + SC, ry + SC, SC, SC, FX.candle);
      px(rx + cw - SC * 2, ry + SC, SC, SC, FX.candle);
      px(rx + SC, ry + ch - SC * 2, SC, SC, FX.candle);
      px(rx + cw - SC * 2, ry + ch - SC * 2, SC, SC, FX.candle);
      px(cx - SC, ry + 3 * SC, SC * 2, 3 * SC, '#8a0f1a'); // crimson sigil
      px(cx - SC, ry + 4 * SC, SC * 2, SC, FX.starHi);
      px(rx, ry, cw, SC, '#e8eaee'); // top glint
      // pale hands cupping the lower corners
      px(rx - SC, ry + ch - 3 * SC, 3 * SC, 3 * SC, '#dcb78e');
      px(rx + cw - SC * 2, ry + ch - 3 * SC, 3 * SC, 3 * SC, '#dcb78e');
      px(rx - SC, ry + ch - 3 * SC, 3 * SC, SC, '#f0d6ad');
      px(rx + cw - SC * 2, ry + ch - 3 * SC, 3 * SC, SC, '#f0d6ad');
    }
    function drawEyes(t, oy) {
      var blink = !reduced && Math.sin(t / 1700) > 0.985;
      if (blink) return;
      var glow = reduced ? 0.6 : 0.5 + 0.5 * Math.abs(Math.sin(t / 430));
      var ey = oy + 15 * SC;
      var lx = originX + 21 * SC,
        rx = originX + (FULLW - 1 - 21) * SC;
      ctx.save();
      ctx.globalAlpha = 0.22 + glow * 0.35;
      px(lx - SC, ey - SC, SC * 3, SC * 3, FX.eye);
      px(rx - SC, ey - SC, SC * 3, SC * 3, FX.eye);
      ctx.globalAlpha = 0.7 + glow * 0.3;
      px(lx, ey, SC, SC, glow > 0.7 ? FX.eyeHot : FX.eye);
      px(rx, ey, SC, SC, glow > 0.7 ? FX.eyeHot : FX.eye);
      ctx.restore();
    }
    function drawStars(t) {
      ctx.save();
      ctx.strokeStyle = 'rgba(200,16,46,0.24)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (var c = 0; c < constellation.length; c++) {
        var pt = constellation[c];
        if (c === 0) ctx.moveTo(pt.x + 0.5, pt.y + 0.5);else ctx.lineTo(pt.x + 0.5, pt.y + 0.5);
      }
      ctx.stroke();
      ctx.restore();
      for (var c2 = 0; c2 < constellation.length; c2++) {
        var p2 = constellation[c2],
          tw = reduced ? 0.7 : 0.4 + 0.6 * Math.abs(Math.sin(t / 360 + c2));
        ctx.save();
        ctx.globalAlpha = tw;
        px(p2.x, p2.y, Math.max(1, S(2)), Math.max(1, S(2)), FX.starHi);
        ctx.restore();
      }
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i],
          tw2 = reduced ? 0.6 : 0.25 + 0.75 * Math.abs(Math.sin(t / 300 * st.sp + st.ph));
        ctx.save();
        ctx.globalAlpha = tw2;
        var col = st.big ? FX.starHi : FX.star,
          sz = st.big ? Math.max(2, S(2)) : 1;
        px(st.x, st.y, sz, sz, col);
        ctx.restore();
      }
    }
    function drawMist(t) {
      var layers = [{
        y: LH - S(20),
        a: 0.20,
        sp: 0.012,
        col: FX.mist
      }, {
        y: LH - S(11),
        a: 0.26,
        sp: 0.020,
        col: FX.mistHi
      }, {
        y: LH - S(4),
        a: 0.30,
        sp: 0.028,
        col: FX.mist
      }];
      for (var l = 0; l < layers.length; l++) {
        var Lr = layers[l],
          off = reduced ? 0 : t * Lr.sp % (LW + 40);
        for (var b = -1; b < 5; b++) {
          var bx = b * (LW * 0.5) - off + 20;
          ctx.save();
          ctx.globalAlpha = Lr.a;
          ctx.fillStyle = 'rgba(' + Lr.col + ',1)';
          var bw = S(26) + b % 2 * S(14);
          ctx.fillRect(Math.round(bx), Lr.y, bw, Math.max(2, S(5)));
          ctx.restore();
        }
      }
    }
    function drawSparks() {
      for (var i = sparks.length - 1; i >= 0; i--) {
        var sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.06;
        sp.life -= 0.04;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, sp.life);
        px(sp.x, sp.y, Math.max(1, S(1.4)), Math.max(1, S(1.4)), sp.life > 0.5 ? FX.eyeHot : FX.star);
        ctx.restore();
      }
    }
    function background() {
      var g = ctx.createLinearGradient(0, 0, 0, LH);
      g.addColorStop(0, '#08070e');
      g.addColorStop(0.55, '#0b0e14');
      g.addColorStop(1, '#10131f');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, LW, LH);
      var halo = ctx.createRadialGradient(cx, LH * 0.42, 2, cx, LH * 0.42, LW * 0.6);
      halo.addColorStop(0, 'rgba(150,160,180,0.10)');
      halo.addColorStop(1, 'rgba(150,160,180,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, LW, LH);
    }
    var timer = null,
      start = performance.now();
    function frame() {
      var t = performance.now() - start;
      var oy = baseOriginY + (reduced ? 0 : Math.round(Math.sin(t / 1500) * (LH / 150)));
      var hb = oy + 44 * SC;
      ctx.clearRect(0, 0, LW, LH);
      background();
      drawStars(t);
      drawSeal(t);
      if (showFigure) {
        drawTentacles(t, hb); // billow from behind / beneath
        drawSprite(oy); // the cloaked figure over the tentacle roots
        drawRelic(oy);
      }
      drawMist(t);
      drawSparks();
      var vg = ctx.createRadialGradient(cx, LH * 0.5, LW * 0.34, cx, LH * 0.5, LW * 0.8);
      vg.addColorStop(0, 'rgba(8,7,14,0)');
      vg.addColorStop(1, 'rgba(8,7,14,0.5)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, LW, LH);
    }
    frame();
    if (!reduced) timer = setInterval(frame, 1000 / 30);
    return {
      setPlaying: function (b) {
        playing = !!b;
      },
      burst: burst,
      redraw: function () {
        frame();
      },
      destroy: function () {
        if (timer) clearInterval(timer);
        timer = null;
      }
    };
  }
  window.FoolScene = {
    mount: mount
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/widget/fool-scene.js", error: String((e && e.message) || e) }); }

// ui_kits/widget/pixel-icons.js
try { (() => {
/* ══════════════════════════════════════════════════════════════════════
   PIXEL ICONS — transport glyphs as true pixel bitmaps.
   window.PixelIcon({ name, size, color }) — React component (plain JS).
   Each glyph is a char grid ('#' = on). Rendered as crisp <rect> pixels.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var G = {
    play: ['.#.......', '.##......', '.###.....', '.####....', '.#####...', '.####....', '.###.....', '.##......', '.#.......'],
    pause: ['.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..', '.##..##..'],
    prev: ['#.....#..', '#....##..', '#...###..', '#..####..', '#.#####..', '#..####..', '#...###..', '#....##..', '#.....#..'],
    next: ['..#.....#', '..##....#', '..###...#', '..####..#', '..#####.#', '..####..#', '..###...#', '..##....#', '..#.....#'],
    shuffle: ['###....#.', '...#..###', '....##...', '.....#...', '....##...', '...#..###', '###....#.', '.........', '.........'],
    repeat: ['.........', '.######..', '.#....###', '.#.....#.', '.#.....#.', '.#.....#.', '###....#.', '..######.', '.........'],
    repeat1: ['.........', '.######..', '.#..#.###', '.#.##..#.', '.#..#..#.', '.#..#..#.', '###....#.', '..######.', '.........'],
    volume: ['....#....', '...##..#.', '..###.#.#', '#####.#.#', '#####.#.#', '#####.#.#', '..###.#.#', '...##..#.', '....#....'],
    mute: ['....#....', '...##....', '..###.#.#', '#####..#.', '#####.#.#', '#####.#.#', '..###.#.#', '...##....', '....#....'],
    queue: ['.#######.', '.........', '.#######.', '.........', '.#######.', '.........', '.###.....', '.........', '.###.....'],
    cross: ['#.......#', '.#.....#.', '..#...#..', '...#.#...', '....#....', '...#.#...', '..#...#..', '.#.....#.', '#.......#'],
    // a small many-pointed Seal star
    seal: ['....#....', '....#....', '..#.#.#..', '...###...', '####.####'.slice(0, 9), '...###...', '..#.#.#..', '....#....', '....#....']
  };
  function PixelIcon(props) {
    var name = props.name;
    var size = props.size || 18;
    var color = props.color || 'currentColor';
    var grid = G[name] || G.play;
    var rows = grid.length,
      cols = grid[0].length;
    var unit = size / cols;
    var rects = [];
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        if (grid[y][x] === '#') {
          rects.push(React.createElement('rect', {
            key: y + '-' + x,
            x: x * unit,
            y: y * unit,
            width: unit + 0.4,
            height: unit + 0.4,
            fill: color
          }));
        }
      }
    }
    return React.createElement('svg', {
      width: size,
      height: rows / cols * size,
      viewBox: '0 0 ' + size + ' ' + rows / cols * size,
      shapeRendering: 'crispEdges',
      style: {
        display: 'block',
        imageRendering: 'pixelated'
      },
      'aria-hidden': 'true'
    }, rects);
  }
  window.PixelIcon = PixelIcon;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/widget/pixel-icons.js", error: String((e && e.message) || e) }); }

// ui_kits/widget/widget-app.jsx
try { (() => {
/* ══════════════════════════════════════════════════════════════════════
   ESPELHO DO LOUCO — widget app (placeholder data only; no Spotify)
   ══════════════════════════════════════════════════════════════════════ */
const {
  useState,
  useEffect,
  useRef,
  useCallback
} = React;
const PixelIcon = window.PixelIcon;

/* ── injected component CSS (chunky pixel chrome) ────────────────────── */
const WIDGET_CSS = `
.elo-collapsed, .elo-expanded {
  position: relative; background: var(--abyss);
  border: 3px solid var(--silver-2);
  box-shadow: 5px 5px 0 0 var(--void), 0 0 0 1px var(--void) inset, 0 0 22px rgba(8,7,14,0.8);
  image-rendering: pixelated;
  font-family: var(--font-body);
}
/* baroque corner sigils */
.elo-corner { position: absolute; width: 8px; height: 8px; z-index: 6; pointer-events: none; }
.elo-corner::before, .elo-corner::after { content: ""; position: absolute; background: var(--silver-edge); }
.elo-corner::before { width: 8px; height: 2px; top: 0; left: 0; }
.elo-corner::after  { width: 2px; height: 8px; top: 0; left: 0; }
.elo-corner.tr { top: -1px; right: -1px; transform: scaleX(-1); }
.elo-corner.tl { top: -1px; left: -1px; }
.elo-corner.br { bottom: -1px; right: -1px; transform: scale(-1,-1); }
.elo-corner.bl { bottom: -1px; left: -1px; transform: scaleY(-1); }
.elo-corner i { position: absolute; width: 2px; height: 2px; background: var(--crimson); top: 3px; left: 3px; }

/* ── collapsed ── */
.elo-collapsed { width: 144px; cursor: pointer; overflow: hidden; transition: transform var(--dur-fast) var(--ease-arcane); }
.elo-collapsed:hover { transform: translateY(-2px); }
.elo-collapsed:hover .elo-c-hint { opacity: 1; transform: translateY(0); }
.elo-collapsed:active { transform: translateY(0); }
.elo-c-canvas { width: 100%; height: auto; display: block; }
.elo-c-hint {
  position: absolute; left: 0; right: 0; bottom: 5px; text-align: center;
  font-family: var(--font-ui); font-size: 9px; letter-spacing: 0.14em; text-transform: uppercase;
  color: var(--silver-1); text-shadow: 0 1px 0 var(--void), 0 0 6px var(--void);
  opacity: 0; transform: translateY(4px); transition: all var(--dur-base) var(--ease-soft);
  z-index: 5; pointer-events: none;
}
.elo-c-prog { position: absolute; left: 3px; right: 3px; bottom: 3px; height: 3px; background: rgba(20,24,36,0.7); z-index: 5; }
.elo-c-prog > i { display: block; height: 100%; background: var(--crimson); box-shadow: 0 0 6px var(--crimson-bright); transition: width 0.25s linear; }
.elo-c-pin { position: absolute; top: 4px; right: 5px; width: 3px; height: 3px; background: var(--crimson-bright); box-shadow: 0 0 5px var(--crimson-bright); z-index: 6; animation: eloBlink 2.4s steps(1) infinite; }
@keyframes eloBlink { 0%,80%{opacity:1} 90%{opacity:0.2} 100%{opacity:1} }

/* ── expanded ── */
.elo-expanded { width: 340px; }
.elo-header { position: relative; border-bottom: 2px solid var(--grave); overflow: hidden; }
.elo-h-canvas { width: 100%; height: auto; display: block; }
.elo-h-grad { position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, rgba(8,7,14,0.5) 0%, transparent 28%, transparent 62%, rgba(8,7,14,0.9) 100%); }
.elo-h-label { position: absolute; top: 8px; left: 10px; font-family: var(--font-ui);
  font-size: 9px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--silver-2);
  text-shadow: 0 1px 2px var(--void); z-index: 3; }
.elo-collapse { position: absolute; top: 6px; right: 6px; z-index: 4; width: 22px; height: 22px;
  display: grid; place-items: center; background: rgba(11,14,20,0.7); border: 2px solid var(--silver-3);
  color: var(--silver-2); cursor: pointer; transition: all var(--dur-fast) var(--ease-soft); }
.elo-collapse:hover { color: var(--silver-1); border-color: var(--silver-1); box-shadow: 0 0 8px rgba(232,234,238,0.25); }
.elo-collapse:active { transform: scale(0.9); }

.elo-body { padding: 12px 14px 14px; }

/* now playing */
.elo-now { display: flex; gap: 12px; align-items: center; }
.elo-cover { position: relative; width: 56px; height: 56px; flex: none; border: 2px solid var(--silver-2);
  box-shadow: 3px 3px 0 0 var(--void); }
.elo-cover canvas { width: 100%; height: 100%; display: block; image-rendering: pixelated; }
.elo-cover.spin { animation: eloScry 3.6s ease-in-out infinite; }
@keyframes eloScry {
  0%, 100% { box-shadow: 3px 3px 0 0 var(--void), 0 0 0 0 rgba(200,16,46,0); }
  50%      { box-shadow: 3px 3px 0 0 var(--void), 0 0 13px 0 rgba(200,16,46,.45); }
}
.elo-meta { min-width: 0; flex: 1; }
.elo-title { font-family: var(--font-body); font-size: 16px; line-height: 1.2; color: var(--silver-1);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: 0.01em; }
.elo-artist { font-family: var(--font-ui); font-size: 11px; letter-spacing: 0.06em; color: var(--silver-3);
  margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.elo-fav { flex: none; width: 24px; height: 24px; display: grid; place-items: center; cursor: pointer;
  color: var(--silver-3); transition: all var(--dur-fast) var(--ease-soft); background: none; border: none; }
.elo-fav.on { color: var(--crimson-bright); filter: drop-shadow(0 0 4px var(--crimson)); }
.elo-fav:hover { color: var(--silver-1); }

/* progress */
.elo-seek { margin: 14px 0 10px; }
.elo-track { position: relative; height: 8px; background: var(--abyss-3); border: 2px solid var(--grave);
  cursor: pointer; image-rendering: pixelated; }
.elo-fill { position: absolute; top: 0; left: 0; bottom: 0; background: var(--crimson);
  box-shadow: 0 0 8px var(--crimson-bright); }
.elo-fill::after { content: ""; position: absolute; right: -1px; top: -3px; width: 4px; height: 10px;
  background: var(--crimson-bright); box-shadow: 0 0 8px var(--crimson-bright); }
.elo-times { display: flex; justify-content: space-between; margin-top: 5px;
  font-family: var(--font-ui); font-size: 10px; letter-spacing: 0.08em; color: var(--silver-3); }

/* transport */
.elo-controls { display: flex; align-items: center; justify-content: center; gap: 6px; margin: 6px 0 2px; }
.elo-btn { background: none; border: 2px solid transparent; color: var(--silver-2); cursor: pointer;
  width: 34px; height: 34px; display: grid; place-items: center; position: relative;
  transition: color var(--dur-fast) var(--ease-soft), transform var(--dur-fast) var(--ease-arcane); }
.elo-btn:hover { color: var(--silver-1); }
.elo-btn:hover::before { opacity: 0.5; }
.elo-btn::before { content: ""; position: absolute; inset: 4px; border: 1px solid var(--silver-3); opacity: 0;
  transition: opacity var(--dur-fast); transform: rotate(45deg); }
.elo-btn:active { transform: scale(0.86); }
.elo-btn.active { color: var(--crimson-bright); filter: drop-shadow(0 0 4px var(--crimson)); }
.elo-btn.active::before { opacity: 0.7; border-color: var(--crimson-deep); }

.elo-play { width: 48px; height: 48px; border: 2px solid var(--silver-2); background: var(--abyss-3);
  color: var(--silver-1); position: relative; box-shadow: 3px 3px 0 0 var(--void); overflow: visible; }
.elo-play:hover { border-color: var(--crimson); color: var(--crimson-bright);
  box-shadow: 3px 3px 0 0 var(--void), 0 0 14px rgba(200,16,46,0.5); }
.elo-play:active { transform: translate(2px,2px); box-shadow: 1px 1px 0 0 var(--void), 0 0 18px rgba(200,16,46,0.6); }
.elo-play .seal-bg { position: absolute; inset: 0; display: grid; place-items: center; opacity: 0.12;
  color: var(--silver-1); pointer-events: none; }

/* volume */
.elo-vol { display: flex; align-items: center; gap: 8px; margin-top: 12px; padding-top: 12px;
  border-top: 2px solid var(--grave); color: var(--silver-3); }
.elo-vol button { background: none; border: none; color: var(--silver-3); cursor: pointer; display: grid; place-items: center;
  transition: color var(--dur-fast); }
.elo-vol button:hover { color: var(--silver-1); }
.elo-vol-track { position: relative; flex: 1; height: 6px; background: var(--abyss-3); border: 2px solid var(--grave); cursor: pointer; }
.elo-vol-fill { position: absolute; top: 0; left: 0; bottom: 0; background: var(--silver-2); }
.elo-vol-fill::after { content: ""; position: absolute; right: -1px; top: -2px; width: 3px; height: 8px; background: var(--silver-1); }

/* queue */
.elo-queue { margin-top: 14px; }
.elo-q-head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.elo-q-title { font-family: var(--font-ui); font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--silver-2); }
.elo-q-rule { flex: 1; height: 1px; background: linear-gradient(90deg, var(--grave), transparent); }
.elo-q-list { display: flex; flex-direction: column; gap: 2px; max-height: 100px; overflow-y: auto; padding-right: 2px; }
.elo-q-item { display: flex; align-items: center; gap: 10px; padding: 5px 6px; cursor: pointer; border: 1px solid transparent;
  transition: background var(--dur-fast), border-color var(--dur-fast); }
.elo-q-item:hover { background: var(--abyss-3); border-color: var(--grave); }
.elo-q-num { width: 14px; text-align: center; font-family: var(--font-ui); font-size: 10px; color: var(--silver-3); flex: none; }
.elo-q-cover { width: 28px; height: 28px; flex: none; border: 1px solid var(--silver-3); }
.elo-q-cover canvas { width: 100%; height: 100%; display: block; image-rendering: pixelated; }
.elo-q-meta { min-width: 0; flex: 1; }
.elo-q-t { font-size: 12px; color: var(--silver-1); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.elo-q-a { font-family: var(--font-ui); font-size: 9px; letter-spacing: 0.05em; color: var(--silver-3); margin-top: 2px;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.elo-q-d { font-family: var(--font-ui); font-size: 10px; color: var(--silver-3); flex: none; }

.elo-q-list::-webkit-scrollbar { width: 5px; }
.elo-q-list::-webkit-scrollbar-thumb { background: var(--grave); }
.elo-q-list::-webkit-scrollbar-track { background: transparent; }

@media (prefers-reduced-motion: reduce) {
  .elo-c-pin, .elo-cover.spin { animation: none !important; }
}
`;

/* ── placeholder catalogue (no real service) ─────────────────────────── */
const TRACKS = [{
  t: 'Acima da Bruma Cinzenta',
  a: 'Arrodes',
  d: 248,
  seed: 7,
  hue: 'crimson'
}, {
  t: 'O Sermão do Louco',
  a: 'Coral dos Anjos Caídos',
  d: 213,
  seed: 19,
  hue: 'silver'
}, {
  t: 'Pêndulo de Prata',
  a: 'A. Z.',
  d: 187,
  seed: 31,
  hue: 'candle'
}, {
  t: 'Constelação Carmesim',
  a: 'Roselle Gustav',
  d: 274,
  seed: 5,
  hue: 'crimson'
}, {
  t: 'Lampião Vitoriano',
  a: 'O Cocheiro',
  d: 201,
  seed: 23,
  hue: 'candle'
}, {
  t: 'Cartas do Tarô',
  a: 'A Sacerdotisa',
  d: 229,
  seed: 11,
  hue: 'silver'
}, {
  t: 'Olhos na Névoa',
  a: 'Sequência 0',
  d: 256,
  seed: 41,
  hue: 'crimson'
}];
const HUE = {
  crimson: ['#c8102e', '#e63148', '#8a0f1a'],
  silver: ['#9da3b4', '#e8eaee', '#5a6072'],
  candle: ['#d4af37', '#f0d574', '#9c7d22']
};
function fmt(s) {
  s = Math.max(0, Math.floor(s));
  const m = Math.floor(s / 60),
    r = s % 60;
  return m + ':' + (r < 10 ? '0' : '') + r;
}
function seededRand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = s * 16807 % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* procedural pixel album cover — symmetric arcane sigil */
function drawCover(canvas, seed, hue) {
  const N = 16;
  canvas.width = N;
  canvas.height = N;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const cols = HUE[hue] || HUE.crimson;
  // dark ground
  const g = ctx.createLinearGradient(0, 0, N, N);
  g.addColorStop(0, '#0c0e16');
  g.addColorStop(1, '#08070e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, N, N);
  const R = seededRand(seed);
  // symmetric sigil
  for (let y = 1; y < N - 1; y++) {
    for (let x = 0; x < N / 2; x++) {
      const on = R() > 0.62;
      if (on) {
        const c = R() > 0.8 ? cols[1] : R() > 0.5 ? cols[0] : cols[2];
        ctx.fillStyle = c;
        ctx.fillRect(x, y, 1, 1);
        ctx.fillRect(N - 1 - x, y, 1, 1);
      }
    }
  }
  // central vertical star spine
  ctx.fillStyle = cols[1];
  ctx.fillRect(N / 2 - 1, 2, 2, N - 4);
  ctx.fillRect(2, N / 2 - 1, N - 4, 2);
  ctx.fillStyle = cols[0];
  ctx.fillRect(N / 2 - 1, N / 2 - 1, 2, 2);
  // frame
  ctx.fillStyle = '#1f2433';
  ctx.fillRect(0, 0, N, 1);
  ctx.fillRect(0, N - 1, N, 1);
  ctx.fillRect(0, 0, 1, N);
  ctx.fillRect(N - 1, 0, 1, N);
}
function Cover({
  seed,
  hue,
  className
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) drawCover(ref.current, seed, hue);
  }, [seed, hue]);
  return React.createElement('canvas', {
    ref,
    className
  });
}

/* ── the Fool scene (collapsed crop / expanded banner) ───────────────── */
function FoolCanvas({
  playing,
  logicalW,
  logicalH,
  className,
  sceneRef,
  figure
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.FoolScene) return;
    const ctrl = window.FoolScene.mount(ref.current, {
      logicalW,
      logicalH,
      playing,
      figure
    });
    if (sceneRef) sceneRef.current = ctrl;
    return () => ctrl.destroy();
  }, []);
  useEffect(() => {
    if (sceneRef && sceneRef.current) sceneRef.current.setPlaying(playing);
  }, [playing]);
  return React.createElement('canvas', {
    ref,
    className
  });
}
function Corners() {
  return ['tl', 'tr', 'bl', 'br'].map(p => React.createElement('span', {
    key: p,
    className: 'elo-corner ' + p
  }, React.createElement('i')));
}

/* ── main app ────────────────────────────────────────────────────────── */
function App({
  startExpanded
}) {
  const [expanded, setExpanded] = useState(startExpanded !== false);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState(38);
  const [vol, setVol] = useState(72);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(0); // 0 off, 1 all, 2 one
  const [fav, setFav] = useState(true);
  const sceneRef = useRef(null);
  const track = TRACKS[idx];

  // inject css once
  useEffect(() => {
    const el = document.createElement('style');
    el.textContent = WIDGET_CSS;
    document.head.appendChild(el);
    return () => el.remove();
  }, []);

  // playback tick
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setPos(p => {
        if (p + 1 >= track.d) {
          advance(1, true);
          return 0;
        }
        return p + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing, idx]);
  const advance = useCallback((dir, auto) => {
    if (auto && repeat === 2) {
      setPos(0);
      return;
    }
    setIdx(i => {
      let n;
      if (shuffle) {
        do {
          n = Math.floor(Math.random() * TRACKS.length);
        } while (n === i && TRACKS.length > 1);
      } else {
        n = (i + dir + TRACKS.length) % TRACKS.length;
      }
      return n;
    });
    setPos(0);
  }, [shuffle, repeat]);
  const togglePlay = () => {
    setPlaying(p => {
      const np = !p;
      if (np && sceneRef.current) sceneRef.current.burst();
      return np;
    });
  };
  const seek = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setPos(ratio * track.d);
  };
  const setVolume = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setVol(Math.round(ratio * 100));
  };
  const queue = [];
  for (let k = 1; k <= TRACKS.length - 1; k++) queue.push(TRACKS[(idx + k) % TRACKS.length]);
  if (!expanded) {
    return React.createElement('div', {
      className: 'elo-collapsed',
      onClick: () => setExpanded(true),
      title: 'O Louco aguarda…'
    }, React.createElement(Corners), React.createElement('span', {
      className: 'elo-c-pin'
    }), React.createElement(FoolCanvas, {
      playing,
      logicalW: 120,
      logicalH: 150,
      className: 'elo-c-canvas',
      sceneRef,
      figure: false
    }), React.createElement('div', {
      className: 'elo-c-hint'
    }, expanded ? '' : track.t), React.createElement('div', {
      className: 'elo-c-prog'
    }, React.createElement('i', {
      style: {
        width: pos / track.d * 100 + '%'
      }
    })));
  }
  return React.createElement('div', {
    className: 'elo-expanded'
  }, React.createElement(Corners),
  // header scene
  React.createElement('div', {
    className: 'elo-header'
  }, React.createElement(FoolCanvas, {
    playing,
    logicalW: 172,
    logicalH: 74,
    className: 'elo-h-canvas',
    sceneRef,
    figure: false
  }), React.createElement('div', {
    className: 'elo-h-grad'
  }), React.createElement('div', {
    className: 'elo-h-label'
  }, playing ? '◈ uma visão de…' : '◈ a visão repousa'), React.createElement('button', {
    className: 'elo-collapse',
    onClick: () => setExpanded(false),
    title: 'Recolher'
  }, React.createElement(PixelIcon, {
    name: 'cross',
    size: 12,
    color: 'currentColor'
  }))), React.createElement('div', {
    className: 'elo-body'
  },
  // now playing
  React.createElement('div', {
    className: 'elo-now'
  }, React.createElement('div', {
    className: 'elo-cover' + (playing ? ' spin' : '')
  }, React.createElement(Cover, {
    seed: track.seed,
    hue: track.hue
  })), React.createElement('div', {
    className: 'elo-meta'
  }, React.createElement('div', {
    className: 'elo-title'
  }, track.t), React.createElement('div', {
    className: 'elo-artist'
  }, track.a)), React.createElement('button', {
    className: 'elo-fav' + (fav ? ' on' : ''),
    onClick: () => setFav(f => !f),
    title: 'Marcar visão'
  }, React.createElement(PixelIcon, {
    name: 'seal',
    size: 16,
    color: 'currentColor'
  }))),
  // seek
  React.createElement('div', {
    className: 'elo-seek'
  }, React.createElement('div', {
    className: 'elo-track',
    onClick: seek
  }, React.createElement('div', {
    className: 'elo-fill',
    style: {
      width: pos / track.d * 100 + '%'
    }
  })), React.createElement('div', {
    className: 'elo-times'
  }, React.createElement('span', null, fmt(pos)), React.createElement('span', null, '-' + fmt(track.d - pos)))),
  // transport
  React.createElement('div', {
    className: 'elo-controls'
  }, React.createElement('button', {
    className: 'elo-btn' + (shuffle ? ' active' : ''),
    onClick: () => setShuffle(s => !s),
    title: 'Embaralhar o destino'
  }, React.createElement(PixelIcon, {
    name: 'shuffle',
    size: 18,
    color: 'currentColor'
  })), React.createElement('button', {
    className: 'elo-btn',
    onClick: () => advance(-1),
    title: 'Visão anterior'
  }, React.createElement(PixelIcon, {
    name: 'prev',
    size: 18,
    color: 'currentColor'
  })), React.createElement('button', {
    className: 'elo-btn elo-play',
    onClick: togglePlay,
    title: playing ? 'Pausar' : 'Tocar'
  }, React.createElement('span', {
    className: 'seal-bg'
  }, React.createElement(PixelIcon, {
    name: 'seal',
    size: 40,
    color: 'currentColor'
  })), React.createElement(PixelIcon, {
    name: playing ? 'pause' : 'play',
    size: 18,
    color: 'currentColor'
  })), React.createElement('button', {
    className: 'elo-btn',
    onClick: () => advance(1),
    title: 'Próxima visão'
  }, React.createElement(PixelIcon, {
    name: 'next',
    size: 18,
    color: 'currentColor'
  })), React.createElement('button', {
    className: 'elo-btn' + (repeat ? ' active' : ''),
    onClick: () => setRepeat(r => (r + 1) % 3),
    title: repeat === 2 ? 'Repetir uma visão' : 'Repetir o ciclo'
  }, React.createElement(PixelIcon, {
    name: repeat === 2 ? 'repeat1' : 'repeat',
    size: 18,
    color: 'currentColor'
  }))),
  // volume
  React.createElement('div', {
    className: 'elo-vol'
  }, React.createElement('button', {
    onClick: () => setVol(v => v > 0 ? 0 : 60),
    title: 'Silenciar'
  }, React.createElement(PixelIcon, {
    name: vol === 0 ? 'mute' : 'volume',
    size: 16,
    color: 'currentColor'
  })), React.createElement('div', {
    className: 'elo-vol-track',
    onClick: setVolume
  }, React.createElement('div', {
    className: 'elo-vol-fill',
    style: {
      width: vol + '%'
    }
  })), React.createElement('span', {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: 10,
      color: 'var(--silver-3)',
      width: 22,
      textAlign: 'right'
    }
  }, vol)),
  // queue
  React.createElement('div', {
    className: 'elo-queue'
  }, React.createElement('div', {
    className: 'elo-q-head'
  }, React.createElement(PixelIcon, {
    name: 'queue',
    size: 13,
    color: 'var(--silver-2)'
  }), React.createElement('span', {
    className: 'elo-q-title'
  }, 'Próximas visões'), React.createElement('span', {
    className: 'elo-q-rule'
  })), React.createElement('div', {
    className: 'elo-q-list'
  }, queue.map((q, i) => React.createElement('div', {
    key: q.t,
    className: 'elo-q-item',
    onClick: () => {
      setIdx(TRACKS.indexOf(q));
      setPos(0);
      setPlaying(true);
    }
  }, React.createElement('span', {
    className: 'elo-q-num'
  }, i + 1), React.createElement('div', {
    className: 'elo-q-cover'
  }, React.createElement(Cover, {
    seed: q.seed,
    hue: q.hue
  })), React.createElement('div', {
    className: 'elo-q-meta'
  }, React.createElement('div', {
    className: 'elo-q-t'
  }, q.t), React.createElement('div', {
    className: 'elo-q-a'
  }, q.a)), React.createElement('span', {
    className: 'elo-q-d'
  }, fmt(q.d))))))));
}
function Stage() {
  return React.createElement('div', {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '44px'
    }
  }, React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '14px'
    }
  }, React.createElement(App, {
    startExpanded: false
  }), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: '9px',
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      color: 'var(--silver-3)'
    }
  }, 'colapsado')), React.createElement('div', {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '14px'
    }
  }, React.createElement(App, {
    startExpanded: true
  }), React.createElement('div', {
    style: {
      fontFamily: 'var(--font-ui)',
      fontSize: '9px',
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      color: 'var(--silver-3)'
    }
  }, 'expandido')));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Stage));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/widget/widget-app.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.PixelGlyph = __ds_scope.PixelGlyph;

__ds_ns.GLYPH_NAMES = __ds_scope.GLYPH_NAMES;

__ds_ns.SigilButton = __ds_scope.SigilButton;

__ds_ns.Panel = __ds_scope.Panel;

__ds_ns.PixelCover = __ds_scope.PixelCover;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.TrackRow = __ds_scope.TrackRow;

})();
