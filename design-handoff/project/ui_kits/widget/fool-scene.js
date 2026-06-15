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
    a: '#05060b', // hood interior / deepest void
    b: '#0b0e16', // cloak dark
    c: '#141826', // cloak mid
    d: '#232a3b', // cloak fold (lit)
    e: '#343b4d', // rim dim
    f: '#5a6072', // rim silver
    g: '#9aa0b1', // silver light
    h: '#c8ccd6', // silver bright
    i: '#5b4f54', // face shadow
    i: '#a8794f', // skin shadow (warm)
    j: '#dcb78e', // skin
    k: '#f0d6ad', // skin highlight
    l: '#3a2230', // features (eyes/mouth)
    m: '#3a2c22', // hair
    M: '#54402e', // hair highlight
    n: '#c8102e', // crimson
    o: '#e63148', // crimson bright
    p: '#d4af37', // gold
    P: '#f4d98a', // gold bright
    q: '#cf8f86'  // blush
  };

  // ── hand-authored chibi hooded Klein bust (left half, 26 cols, mirrored) ──
  // gold-trimmed black hood, brown bangs, serene closed eyes, gold earrings.
  var HEAD = [
    '..........................',
    '.....................bbPpp',
    '..................fbbbbpPp',
    '...............fbbbbbbbbbb',
    '.............fbbbbbbbbbbbb',
    '...........fbbbbbbbbbbbbbb',
    '..........fbbbbbbpmmmmmmmm',
    '.........fbbbbbbpmmmmmmmmm',
    '........fbbbbbbpmmmMmmmmmM',
    '........fbbbbbpmmjjjjjjjmm',
    '........fbbbbbpmjjlljjjjjj',
    '........fbbbbbpmjqjjjjjjjj',
    '........fbbbbbpmjjjjjjjjll',
    '.........fbbbPmjjjjjjjjjjj',
    '..........fbbpmijjjjjjjjjj',
    '...........fbpbmijjjjjjjjj',
    '............fbbbiijjjjjjjj',
    '............fbbbbbijjjjjjj'
  ];

  // ── lower-body half-widths (rows 18..54) → procedural cloak drape ──
  var HW = [15, 17, 19, 20, 21, 22, 23, 24, 25,
            26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26, 26,
            25, 25, 24, 23, 22, 20, 18, 15, 12, 9];

  function cloakRow(hw) {
    var L = 26 - hw, s = '';
    for (var c = 0; c < 26; c++) {
      if (c < L) s += '.';
      else if (c === L) s += 'f';
      else if (c === L + 1) s += 'e';
      else if (c === 21) s += 'c';
      else s += 'b';
    }
    return s;
  }

  var SPRITE = HEAD.slice();
  for (var hi = 0; hi < HW.length; hi++) SPRITE.push(cloakRow(HW[hi]));
  var SPR_H = SPRITE.length;   // 55 rows
  var HALF = 26, FULLW = 52;

  function rnd(seed) {
    var s = seed % 2147483647; if (s <= 0) s += 2147483646;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }

  // crimson/silver constants reused by fx
  var FX = { star: '#c8102e', starHi: '#e63148', eye: '#e63148', eyeHot: '#ffd9dc',
    seal: '#c4c8d2', sealHi: '#e8eaee', sealSh: '#5a6072',
    cloakSh: '#070811', cloak: '#0b0e16', rim: '#5a6072', rimLit: '#9aa0b1',
    mistPale: '#8b8389', mist: '94,83,86', mistHi: '139,131,137', candle: '#d4af37' };

  function mount(canvas, opts) {
    opts = opts || {};
    var LW = opts.logicalW || 120, LH = opts.logicalH || 150;
    canvas.width = LW; canvas.height = LH;
    canvas.style.imageRendering = 'pixelated';
    var ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    var playing = !!opts.playing;
    var showFigure = opts.figure !== false;   // set figure:false to leave an empty atmospheric stage
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var cx = Math.round(LW / 2);
    var SC = Math.max(1, Math.round(LH / 76));        // sprite cell size in px (height-driven)
    var f = SC / 2;                                   // fx scale factor
    function S(v) { return Math.round(v * (LH / 150)); }
    var originX = Math.round(cx - HALF * SC);
    var baseOriginY = Math.round(S(12));

    // star field
    var R = rnd(909 + LW * 7);
    var stars = [];
    for (var i = 0; i < 28; i++) stars.push({
      x: Math.floor(R() * LW), y: Math.floor(R() * (LH * 0.5)),
      ph: R() * Math.PI * 2, sp: 0.6 + R() * 1.5, big: R() > 0.82
    });
    var cS = LH / 150;
    var constellation = [
      { x: cx - 30 * cS, y: 14 * cS }, { x: cx - 12 * cS, y: 8 * cS }, { x: cx + 8 * cS, y: 12 * cS },
      { x: cx + 28 * cS, y: 7 * cS }, { x: cx + 14 * cS, y: 24 * cS }, { x: cx - 8 * cS, y: 26 * cS }
    ];

    var sparks = [];
    function burst(bx, by) {
      if (reduced) return;
      bx = (bx == null) ? cx : bx; by = (by == null) ? LH * 0.45 : by;
      for (var k = 0; k < 16; k++) {
        var a = (k / 16) * Math.PI * 2 + Math.random() * 0.4, v = 0.5 + Math.random() * 1.5;
        sparks.push({ x: bx, y: by, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.3, life: 1 });
      }
    }

    function px(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, Math.max(1, w | 0), Math.max(1, h | 0)); }

    // ── the floating Seal — the Path of the Fool emblem ──
    function drawSeal(t) {
      var sx = cx, sy = S(13);
      var pulse = reduced ? 0.5 : 0.5 + 0.5 * Math.sin(t / 700);
      sy += reduced ? 0 : Math.round(Math.sin(t / 900) * (LH / 150));
      var u = Math.max(1, S(1));
      // glow
      ctx.save(); ctx.globalAlpha = 0.08 + pulse * 0.16; ctx.fillStyle = FX.sealHi;
      ctx.beginPath(); ctx.arc(sx, sy, S(11), 0, Math.PI * 2); ctx.fill(); ctx.restore();
      // faint hexagram outline behind the emblem
      ctx.save(); ctx.globalAlpha = 0.20 + pulse * 0.12; ctx.strokeStyle = FX.sealSh; ctx.lineWidth = 1;
      var rr = S(10);
      for (var fl = 0; fl < 2; fl++) {
        ctx.beginPath();
        for (var a = 0; a < 3; a++) {
          var ang = -Math.PI / 2 + (fl ? Math.PI / 3 : 0) + a * 2 * Math.PI / 3;
          var X = sx + Math.cos(ang) * rr, Y = sy + Math.sin(ang) * rr;
          if (a === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.closePath(); ctx.stroke();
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
      var x = bx, y = by, w = SC, drop = SC * len * 0.82, curl = SC * len * 0.55;
      for (var s = 1; s <= len; s++) {
        var p = s / len;
        var sway = reduced ? 0 : Math.sin(t / 640 + phase + p * 3.6) * amp * p;
        var out = Math.sin(p * Math.PI * 0.82);
        x = bx + dir * (SC * 2 + out * reach) + sway;
        y = by + p * drop - (p > 0.72 ? (p - 0.72) * curl : 0);
        w = Math.max(SC, Math.round(SC * 3 * (1 - p * 0.45)));
        px(x - SC, y + SC, w + SC * 2, SC * 2, FX.cloakSh);                       // underside shadow
        px(x, y, w + SC, SC * 2, p < 0.4 ? FX.cloak : (p < 0.75 ? FX.rim : FX.mistPale)); // body
        px(x, y - 1, Math.max(SC, w - SC), SC, FX.rimLit);                        // top highlight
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
          var col = COLORS[row[c]]; if (!col) continue;
          var X = originX + c * SC, Y = oy + y * SC;
          ctx.fillStyle = col;
          ctx.fillRect(X, Y, SC, SC);
          ctx.fillRect(originX + (FULLW - 1 - c) * SC, Y, SC, SC);  // mirror
        }
      }
    }

    function drawRelic(oy) {
      // small silver tarot relic cupped at the chest
      var cw = 9 * SC, ch = 10 * SC;
      var rx = cx - cw / 2, ry = oy + 27 * SC;
      px(rx - SC, ry - SC, cw + SC * 2, ch + SC * 2, '#070811');     // shadow backing
      px(rx, ry, cw, ch, '#8a909e');                                 // frame
      px(rx + SC, ry + SC, cw - SC * 2, ch - SC * 2, '#c0c4ce');     // silver face
      px(rx + SC, ry + SC, SC, SC, FX.candle); px(rx + cw - SC * 2, ry + SC, SC, SC, FX.candle);
      px(rx + SC, ry + ch - SC * 2, SC, SC, FX.candle); px(rx + cw - SC * 2, ry + ch - SC * 2, SC, SC, FX.candle);
      px(cx - SC, ry + 3 * SC, SC * 2, 3 * SC, '#8a0f1a');           // crimson sigil
      px(cx - SC, ry + 4 * SC, SC * 2, SC, FX.starHi);
      px(rx, ry, cw, SC, '#e8eaee');                                 // top glint
      // pale hands cupping the lower corners
      px(rx - SC, ry + ch - 3 * SC, 3 * SC, 3 * SC, '#dcb78e');
      px(rx + cw - SC * 2, ry + ch - 3 * SC, 3 * SC, 3 * SC, '#dcb78e');
      px(rx - SC, ry + ch - 3 * SC, 3 * SC, SC, '#f0d6ad');
      px(rx + cw - SC * 2, ry + ch - 3 * SC, 3 * SC, SC, '#f0d6ad');
    }

    function drawEyes(t, oy) {
      var blink = !reduced && (Math.sin(t / 1700) > 0.985);
      if (blink) return;
      var glow = reduced ? 0.6 : 0.5 + 0.5 * Math.abs(Math.sin(t / 430));
      var ey = oy + 15 * SC;
      var lx = originX + 21 * SC, rx = originX + (FULLW - 1 - 21) * SC;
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
      ctx.save(); ctx.strokeStyle = 'rgba(200,16,46,0.24)'; ctx.lineWidth = 1; ctx.beginPath();
      for (var c = 0; c < constellation.length; c++) {
        var pt = constellation[c];
        if (c === 0) ctx.moveTo(pt.x + 0.5, pt.y + 0.5); else ctx.lineTo(pt.x + 0.5, pt.y + 0.5);
      }
      ctx.stroke(); ctx.restore();
      for (var c2 = 0; c2 < constellation.length; c2++) {
        var p2 = constellation[c2], tw = reduced ? 0.7 : 0.4 + 0.6 * Math.abs(Math.sin(t / 360 + c2));
        ctx.save(); ctx.globalAlpha = tw; px(p2.x, p2.y, Math.max(1, S(2)), Math.max(1, S(2)), FX.starHi); ctx.restore();
      }
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i], tw2 = reduced ? 0.6 : 0.25 + 0.75 * Math.abs(Math.sin(t / 300 * st.sp + st.ph));
        ctx.save(); ctx.globalAlpha = tw2;
        var col = st.big ? FX.starHi : FX.star, sz = st.big ? Math.max(2, S(2)) : 1;
        px(st.x, st.y, sz, sz, col);
        ctx.restore();
      }
    }

    function drawMist(t) {
      var layers = [
        { y: LH - S(20), a: 0.20, sp: 0.012, col: FX.mist },
        { y: LH - S(11), a: 0.26, sp: 0.020, col: FX.mistHi },
        { y: LH - S(4), a: 0.30, sp: 0.028, col: FX.mist }
      ];
      for (var l = 0; l < layers.length; l++) {
        var Lr = layers[l], off = reduced ? 0 : (t * Lr.sp) % (LW + 40);
        for (var b = -1; b < 5; b++) {
          var bx = (b * (LW * 0.5)) - off + 20;
          ctx.save(); ctx.globalAlpha = Lr.a; ctx.fillStyle = 'rgba(' + Lr.col + ',1)';
          var bw = S(26) + (b % 2) * S(14);
          ctx.fillRect(Math.round(bx), Lr.y, bw, Math.max(2, S(5))); ctx.restore();
        }
      }
    }

    function drawSparks() {
      for (var i = sparks.length - 1; i >= 0; i--) {
        var sp = sparks[i];
        sp.x += sp.vx; sp.y += sp.vy; sp.vy += 0.06; sp.life -= 0.04;
        if (sp.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.save(); ctx.globalAlpha = Math.max(0, sp.life);
        px(sp.x, sp.y, Math.max(1, S(1.4)), Math.max(1, S(1.4)), sp.life > 0.5 ? FX.eyeHot : FX.star);
        ctx.restore();
      }
    }

    function background() {
      var g = ctx.createLinearGradient(0, 0, 0, LH);
      g.addColorStop(0, '#08070e'); g.addColorStop(0.55, '#0b0e14'); g.addColorStop(1, '#10131f');
      ctx.fillStyle = g; ctx.fillRect(0, 0, LW, LH);
      var halo = ctx.createRadialGradient(cx, LH * 0.42, 2, cx, LH * 0.42, LW * 0.6);
      halo.addColorStop(0, 'rgba(150,160,180,0.10)'); halo.addColorStop(1, 'rgba(150,160,180,0)');
      ctx.fillStyle = halo; ctx.fillRect(0, 0, LW, LH);
    }

    var timer = null, start = performance.now();
    function frame() {
      var t = performance.now() - start;
      var oy = baseOriginY + (reduced ? 0 : Math.round(Math.sin(t / 1500) * (LH / 150)));
      var hb = oy + 44 * SC;
      ctx.clearRect(0, 0, LW, LH);
      background();
      drawStars(t);
      drawSeal(t);
      if (showFigure) {
        drawTentacles(t, hb);     // billow from behind / beneath
        drawSprite(oy);           // the cloaked figure over the tentacle roots
        drawRelic(oy);
      }
      drawMist(t);
      drawSparks();
      var vg = ctx.createRadialGradient(cx, LH * 0.5, LW * 0.34, cx, LH * 0.5, LW * 0.8);
      vg.addColorStop(0, 'rgba(8,7,14,0)'); vg.addColorStop(1, 'rgba(8,7,14,0.5)');
      ctx.fillStyle = vg; ctx.fillRect(0, 0, LW, LH);
    }
    frame();
    if (!reduced) timer = setInterval(frame, 1000 / 30);

    return {
      setPlaying: function (b) { playing = !!b; },
      burst: burst,
      redraw: function () { frame(); },
      destroy: function () { if (timer) clearInterval(timer); timer = null; }
    };
  }

  window.FoolScene = { mount: mount };
})();
