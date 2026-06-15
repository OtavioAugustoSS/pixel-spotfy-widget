/* ══════════════════════════════════════════════════════════════════════
   ESPELHO DO LOUCO — widget app (placeholder data only; no Spotify)
   ══════════════════════════════════════════════════════════════════════ */
const { useState, useEffect, useRef, useCallback } = React;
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
const TRACKS = [
  { t: 'Acima da Bruma Cinzenta', a: 'Arrodes',                  d: 248, seed: 7,  hue: 'crimson' },
  { t: 'O Sermão do Louco',        a: 'Coral dos Anjos Caídos',   d: 213, seed: 19, hue: 'silver'  },
  { t: 'Pêndulo de Prata',         a: 'A. Z.',                    d: 187, seed: 31, hue: 'candle'  },
  { t: 'Constelação Carmesim',     a: 'Roselle Gustav',           d: 274, seed: 5,  hue: 'crimson' },
  { t: 'Lampião Vitoriano',        a: 'O Cocheiro',               d: 201, seed: 23, hue: 'candle'  },
  { t: 'Cartas do Tarô',           a: 'A Sacerdotisa',            d: 229, seed: 11, hue: 'silver'  },
  { t: 'Olhos na Névoa',           a: 'Sequência 0',              d: 256, seed: 41, hue: 'crimson' }
];

const HUE = {
  crimson: ['#c8102e', '#e63148', '#8a0f1a'],
  silver:  ['#9da3b4', '#e8eaee', '#5a6072'],
  candle:  ['#d4af37', '#f0d574', '#9c7d22']
};

function fmt(s) {
  s = Math.max(0, Math.floor(s));
  const m = Math.floor(s / 60), r = s % 60;
  return m + ':' + (r < 10 ? '0' : '') + r;
}

function seededRand(seed) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

/* procedural pixel album cover — symmetric arcane sigil */
function drawCover(canvas, seed, hue) {
  const N = 16;
  canvas.width = N; canvas.height = N;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const cols = HUE[hue] || HUE.crimson;
  // dark ground
  const g = ctx.createLinearGradient(0, 0, N, N);
  g.addColorStop(0, '#0c0e16'); g.addColorStop(1, '#08070e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, N, N);
  const R = seededRand(seed);
  // symmetric sigil
  for (let y = 1; y < N - 1; y++) {
    for (let x = 0; x < N / 2; x++) {
      const on = R() > 0.62;
      if (on) {
        const c = R() > 0.8 ? cols[1] : (R() > 0.5 ? cols[0] : cols[2]);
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
  ctx.fillRect(0, 0, N, 1); ctx.fillRect(0, N - 1, N, 1);
  ctx.fillRect(0, 0, 1, N); ctx.fillRect(N - 1, 0, 1, N);
}

function Cover({ seed, hue, className }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) drawCover(ref.current, seed, hue); }, [seed, hue]);
  return React.createElement('canvas', { ref, className });
}

/* ── the Fool scene (collapsed crop / expanded banner) ───────────────── */
function FoolCanvas({ playing, logicalW, logicalH, className, sceneRef, figure }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.FoolScene) return;
    const ctrl = window.FoolScene.mount(ref.current, { logicalW, logicalH, playing, figure });
    if (sceneRef) sceneRef.current = ctrl;
    return () => ctrl.destroy();
  }, []);
  useEffect(() => { if (sceneRef && sceneRef.current) sceneRef.current.setPlaying(playing); }, [playing]);
  return React.createElement('canvas', { ref, className });
}

function Corners() {
  return ['tl', 'tr', 'bl', 'br'].map(p =>
    React.createElement('span', { key: p, className: 'elo-corner ' + p }, React.createElement('i'))
  );
}

/* ── main app ────────────────────────────────────────────────────────── */
function App({ startExpanded }) {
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
    el.textContent = WIDGET_CSS; document.head.appendChild(el);
    return () => el.remove();
  }, []);

  // playback tick
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setPos(p => {
        if (p + 1 >= track.d) { advance(1, true); return 0; }
        return p + 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing, idx]);

  const advance = useCallback((dir, auto) => {
    if (auto && repeat === 2) { setPos(0); return; }
    setIdx(i => {
      let n;
      if (shuffle) { do { n = Math.floor(Math.random() * TRACKS.length); } while (n === i && TRACKS.length > 1); }
      else { n = (i + dir + TRACKS.length) % TRACKS.length; }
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

  const seek = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setPos(ratio * track.d);
  };
  const setVolume = (e) => {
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
    },
      React.createElement(Corners),
      React.createElement('span', { className: 'elo-c-pin' }),
      React.createElement(FoolCanvas, { playing, logicalW: 120, logicalH: 150, className: 'elo-c-canvas', sceneRef, figure: false }),
      React.createElement('div', { className: 'elo-c-hint' }, expanded ? '' : track.t),
      React.createElement('div', { className: 'elo-c-prog' },
        React.createElement('i', { style: { width: (pos / track.d * 100) + '%' } }))
    );
  }

  return React.createElement('div', { className: 'elo-expanded' },
    React.createElement(Corners),
    // header scene
    React.createElement('div', { className: 'elo-header' },
      React.createElement(FoolCanvas, { playing, logicalW: 172, logicalH: 74, className: 'elo-h-canvas', sceneRef, figure: false }),
      React.createElement('div', { className: 'elo-h-grad' }),
      React.createElement('div', { className: 'elo-h-label' }, playing ? '◈ uma visão de…' : '◈ a visão repousa'),
      React.createElement('button', { className: 'elo-collapse', onClick: () => setExpanded(false), title: 'Recolher' },
        React.createElement(PixelIcon, { name: 'cross', size: 12, color: 'currentColor' }))
    ),
    React.createElement('div', { className: 'elo-body' },
      // now playing
      React.createElement('div', { className: 'elo-now' },
        React.createElement('div', { className: 'elo-cover' + (playing ? ' spin' : '') },
          React.createElement(Cover, { seed: track.seed, hue: track.hue })),
        React.createElement('div', { className: 'elo-meta' },
          React.createElement('div', { className: 'elo-title' }, track.t),
          React.createElement('div', { className: 'elo-artist' }, track.a)),
        React.createElement('button', { className: 'elo-fav' + (fav ? ' on' : ''), onClick: () => setFav(f => !f), title: 'Marcar visão' },
          React.createElement(PixelIcon, { name: 'seal', size: 16, color: 'currentColor' }))
      ),
      // seek
      React.createElement('div', { className: 'elo-seek' },
        React.createElement('div', { className: 'elo-track', onClick: seek },
          React.createElement('div', { className: 'elo-fill', style: { width: (pos / track.d * 100) + '%' } })),
        React.createElement('div', { className: 'elo-times' },
          React.createElement('span', null, fmt(pos)),
          React.createElement('span', null, '-' + fmt(track.d - pos)))
      ),
      // transport
      React.createElement('div', { className: 'elo-controls' },
        React.createElement('button', { className: 'elo-btn' + (shuffle ? ' active' : ''), onClick: () => setShuffle(s => !s), title: 'Embaralhar o destino' },
          React.createElement(PixelIcon, { name: 'shuffle', size: 18, color: 'currentColor' })),
        React.createElement('button', { className: 'elo-btn', onClick: () => advance(-1), title: 'Visão anterior' },
          React.createElement(PixelIcon, { name: 'prev', size: 18, color: 'currentColor' })),
        React.createElement('button', { className: 'elo-btn elo-play', onClick: togglePlay, title: playing ? 'Pausar' : 'Tocar' },
          React.createElement('span', { className: 'seal-bg' }, React.createElement(PixelIcon, { name: 'seal', size: 40, color: 'currentColor' })),
          React.createElement(PixelIcon, { name: playing ? 'pause' : 'play', size: 18, color: 'currentColor' })),
        React.createElement('button', { className: 'elo-btn', onClick: () => advance(1), title: 'Próxima visão' },
          React.createElement(PixelIcon, { name: 'next', size: 18, color: 'currentColor' })),
        React.createElement('button', { className: 'elo-btn' + (repeat ? ' active' : ''), onClick: () => setRepeat(r => (r + 1) % 3), title: repeat === 2 ? 'Repetir uma visão' : 'Repetir o ciclo' },
          React.createElement(PixelIcon, { name: repeat === 2 ? 'repeat1' : 'repeat', size: 18, color: 'currentColor' }))
      ),
      // volume
      React.createElement('div', { className: 'elo-vol' },
        React.createElement('button', { onClick: () => setVol(v => v > 0 ? 0 : 60), title: 'Silenciar' },
          React.createElement(PixelIcon, { name: vol === 0 ? 'mute' : 'volume', size: 16, color: 'currentColor' })),
        React.createElement('div', { className: 'elo-vol-track', onClick: setVolume },
          React.createElement('div', { className: 'elo-vol-fill', style: { width: vol + '%' } })),
        React.createElement('span', { style: { fontFamily: 'var(--font-ui)', fontSize: 10, color: 'var(--silver-3)', width: 22, textAlign: 'right' } }, vol)
      ),
      // queue
      React.createElement('div', { className: 'elo-queue' },
        React.createElement('div', { className: 'elo-q-head' },
          React.createElement(PixelIcon, { name: 'queue', size: 13, color: 'var(--silver-2)' }),
          React.createElement('span', { className: 'elo-q-title' }, 'Próximas visões'),
          React.createElement('span', { className: 'elo-q-rule' })),
        React.createElement('div', { className: 'elo-q-list' },
          queue.map((q, i) =>
            React.createElement('div', {
              key: q.t, className: 'elo-q-item',
              onClick: () => { setIdx(TRACKS.indexOf(q)); setPos(0); setPlaying(true); }
            },
              React.createElement('span', { className: 'elo-q-num' }, i + 1),
              React.createElement('div', { className: 'elo-q-cover' }, React.createElement(Cover, { seed: q.seed, hue: q.hue })),
              React.createElement('div', { className: 'elo-q-meta' },
                React.createElement('div', { className: 'elo-q-t' }, q.t),
                React.createElement('div', { className: 'elo-q-a' }, q.a)),
              React.createElement('span', { className: 'elo-q-d' }, fmt(q.d))
            )
          ))
      )
    )
  );
}

function Stage() {
  return React.createElement('div', {
    style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '44px' }
  },
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' } },
      React.createElement(App, { startExpanded: false }),
      React.createElement('div', { style: { fontFamily: 'var(--font-ui)', fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silver-3)' } }, 'colapsado')
    ),
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' } },
      React.createElement(App, { startExpanded: true }),
      React.createElement('div', { style: { fontFamily: 'var(--font-ui)', fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silver-3)' } }, 'expandido')
    )
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Stage));
