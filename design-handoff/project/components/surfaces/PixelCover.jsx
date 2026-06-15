import React from 'react';

const HUES = {
  crimson: ['#c8102e', '#e63148', '#8a0f1a'],
  silver:  ['#9da3b4', '#e8eaee', '#5a6072'],
  candle:  ['#d4af37', '#f0d574', '#9c7d22']
};

function seeded(seed) {
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

function draw(canvas, seed, hue) {
  const N = 16; canvas.width = N; canvas.height = N;
  const ctx = canvas.getContext('2d'); ctx.imageSmoothingEnabled = false;
  const cols = HUES[hue] || HUES.crimson;
  const g = ctx.createLinearGradient(0, 0, N, N);
  g.addColorStop(0, '#0c0e16'); g.addColorStop(1, '#08070e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, N, N);
  const R = seeded(seed);
  for (let y = 1; y < N - 1; y++) {
    for (let x = 0; x < N / 2; x++) {
      if (R() > 0.62) {
        ctx.fillStyle = R() > 0.8 ? cols[1] : (R() > 0.5 ? cols[0] : cols[2]);
        ctx.fillRect(x, y, 1, 1); ctx.fillRect(N - 1 - x, y, 1, 1);
      }
    }
  }
  ctx.fillStyle = cols[1];
  ctx.fillRect(N / 2 - 1, 2, 2, N - 4); ctx.fillRect(2, N / 2 - 1, N - 4, 2);
  ctx.fillStyle = cols[0]; ctx.fillRect(N / 2 - 1, N / 2 - 1, 2, 2);
  ctx.fillStyle = '#1f2433';
  ctx.fillRect(0, 0, N, 1); ctx.fillRect(0, N - 1, N, 1); ctx.fillRect(0, 0, 1, N); ctx.fillRect(N - 1, 0, 1, N);
}

/**
 * PixelCover — procedural pixel-art album cover: a symmetric arcane sigil
 * tinted crimson / silver / candle. Deterministic per `seed`.
 */
export function PixelCover({ seed = 7, hue = 'crimson', size = 56, framed = true }) {
  const ref = React.useRef(null);
  React.useEffect(() => { if (ref.current) draw(ref.current, seed, hue); }, [seed, hue]);
  return React.createElement('canvas', {
    ref,
    style: {
      width: size, height: size, display: 'block', imageRendering: 'pixelated',
      border: framed ? '2px solid var(--silver-2)' : 'none',
      boxShadow: framed ? '3px 3px 0 0 var(--void)' : 'none'
    }
  });
}
