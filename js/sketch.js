'use strict';
/* Drawing a place back in, with a finger. For each part you choose what was true, then go over the pencil line. */
{
const S = window.UM, $ = id => document.getElementById(id), INK = '#1b1a2c';
const arc = (cx, cy, r, a0, a1, n = 14, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return [cx + Math.cos(a) * r, cy + Math.sin(a) * ry]; });
/* every shape is a list of lines on a sheet 400 wide and 330 high */
const chimney = lean => { const f = (x, y) => [282 + x + lean * (102 - y) * (102 - y) * .0062, y]; return [[f(-15, 112), f(-15, 80), f(-14, 50), f(-14, 24)], [f(-20, 24), f(20, 18 - lean * -4)], [f(14, 22), f(14, 50), f(15, 80), f(15, 126)]]; };
const box = y => [[[238, y], [276, y], [276, y + 11], [238, y + 11], [238, y]]], arch = [[[222, 300], [222, 218], ...arc(257, 218, 35, 180, 360), [292, 300]]];
S.PARTS = {
  chimney: { label: 'Chimney', opts: { left: chimney(-1), straight: chimney(0), right: chimney(1) }, view: [205, 5, 160, 130], near: [36, 0, 328, 176], base: [[[52, 160], [200, 62], [348, 160]], [[60, 160], [340, 160]]] },
  door: { label: 'Letterbox', opts: { top: box(206), middle: box(243), bottom: box(279) }, view: [196, 176, 122, 130], near: [48, 148, 304, 168], base: [...arch, [[60, 160], [60, 300], [340, 300], [340, 160]], [[88, 218], [176, 218], [176, 276], [88, 276], [88, 218]], [[132, 218], [132, 276]]] },
  sign: { label: 'Hanging sign', opts: { fish: [[...arc(306, 208, 17, 30, 330, 12, 10), [330, 199], [330, 217], [320.7, 213]]], pretzel: [[[298, 222], [304, 214], [311, 205], [317, 194], [324, 188], [332, 193], [332, 204], [325, 217], [310, 224], [295, 217], [288, 204], [288, 193], [296, 188], [303, 194], [309, 205], [316, 214], [322, 222]]], cake: [[[293, 218], [293, 202], [327, 202], [327, 218], [293, 218]], [[299, 202], [299, 193], [321, 193], [321, 202]], [[310, 193], [310, 185]]] }, view: [278, 172, 64, 58], near: [262, 160, 92, 72], base: [[[340, 176], [300, 176]], [[304, 176], [304, 186]], [[316, 176], [316, 186]]] }
};
/* the night over Margin, for chapter two */
const circ = (cx, cy, r, ry) => arc(cx, cy, r, 0, 360, 22, ry), owl = (x, y) => [[[x - 13, y - 34], [x - 9, y - 27], [x, y - 29], [x + 9, y - 27], [x + 13, y - 34], [x + 15, y - 18], [x + 12, y - 4], [x, y], [x - 12, y - 4], [x - 15, y - 18], [x - 13, y - 34]], circ(x - 6, y - 21, 4.5), circ(x + 6, y - 21, 4.5), [[x - 2, y - 15], [x, y - 11], [x + 2, y - 15]]], star = (x, y) => [Array.from({ length: 11 }, (_, i) => { const a = (i * 36 - 90) * Math.PI / 180, q = i % 2 ? 7 : 17; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; })];
const moon = k => k ? [[...arc(112, 84, 32, k > 0 ? 60 : 120, k > 0 ? 300 : -120, 22), ...arc(112 + k * 17, 84, 28, k > 0 ? 262 : -82, k > 0 ? 98 : 82, 16), arc(112, 84, 32, k > 0 ? 60 : 120, 0, 1)[0]]] : [circ(112, 84, 32), [[100, 78], [103, 78]], [[121, 78], [124, 78]], arc(112, 90, 9, 20, 160, 6)];
S.SKY = {
  back: [[[14, 240], [70, 214], [140, 196], [205, 190], [270, 200], [386, 250]], [[186, 192], [186, 112], [180, 112], [205, 74], [230, 112], [224, 112], [224, 192]], [[186, 112], [224, 112]], circ(205, 132, 11), [[60, 301], [60, 208], [50, 208], [54, 184], [66, 184], [70, 208], [60, 208]], [[118, 301], [118, 236], [108, 236], [148, 200], [188, 236], [178, 236], [178, 301]], [[262, 301], [262, 224], [250, 226], [306, 176], [362, 226], [350, 224], [350, 301]], [[318, 187], [320, 160], [328, 142]], [[336, 203], [338, 172], [344, 148]], [[322, 138], [350, 146]]],
  parts: {
    owl: { label: 'Owl', opts: { lamp: owl(60, 183), roof: owl(148, 199), chimney: owl(337, 141) }, views: { lamp: [8, 132, 104, 88], roof: [96, 140, 104, 88], chimney: [284, 92, 104, 88] }, base: [] },
    star: { label: 'Star', opts: { left: star(34, 128), tower: star(205, 50), right: star(300, 128) }, views: { left: [-14, 72, 124, 116], tower: [143, 26, 124, 116], right: [262, 90, 124, 116] }, base: [] },
    moon: { label: 'Moon', opts: { C: moon(1), O: moon(0), D: moon(-1) }, views: { C: [70, 42, 84, 84], O: [70, 42, 84, 84], D: [70, 42, 84, 84] }, base: [] }
  }
};
/* a self-portrait, for chapter three */
const loaf = [[[126, 134], [110, 118], [112, 96], [130, 84], [160, 78], [200, 74], [240, 78], [270, 84], [288, 96], [290, 118], [274, 134]], [[142, 82], [132, 62], [146, 42], [176, 32], [204, 28], [236, 34], [258, 46], [266, 64], [256, 82]], [[178, 48], [190, 60]], [[212, 46], [224, 58]]], bob = [[[128, 200], [118, 150], [124, 104], [156, 74], [200, 66], [244, 74], [276, 104], [282, 150], [272, 200]], [[150, 122], [176, 98], [206, 116], [232, 98], [252, 122]]], plait = [[[128, 140], [126, 104], [156, 76], [200, 68], [244, 76], [274, 104], [272, 140]], [[276, 128], [296, 146], [284, 164], [300, 182], [286, 200], [300, 220], [290, 236]], [[262, 138], [276, 152], [266, 170], [280, 188], [268, 206], [280, 224], [290, 236]]];
const lens = (f, w) => [...[-1, 1].map(q => f(200 + q * 34)), [[200 - 34 + w, 150], [200, 145], [200 + 34 - w, 150]]];
S.FACE = {
  back: [[[132, 134], [134, 170], [150, 208], [180, 232], [200, 238], [220, 232], [250, 208], [266, 170], [268, 134]], [[132, 150], [120, 148], [118, 168], [134, 178]], [[268, 150], [280, 148], [282, 168], [266, 178]], [[200, 160], [208, 182], [196, 186]], [[176, 207], [200, 213], [226, 204]], [[176, 232], [172, 252]], [[224, 232], [228, 252]], [[160, 150], [168, 150]], [[232, 150], [240, 150]]],
  parts: {
    hair: { label: 'Hair', opts: { plait, loaf, bob }, view: [96, 22, 212, 212], near: [40, 8, 320, 240], base: [] },
    specs: { label: 'Glasses', opts: { square: lens(x => [[x - 25, 134], [x + 25, 134], [x + 23, 166], [x - 23, 166], [x - 25, 134]], 25), half: lens(x => [[x - 26, 150], ...arc(x, 150, 26, 180, 0, 12), [x - 26, 150]].map(q => q), 26), round: lens(x => circ(x, 152, 25), 25) }, view: [128, 98, 144, 108], near: [96, 84, 208, 140], base: [] },
    scarf: { label: 'Scarf', opts: { front: [[[168, 250], [200, 262], [232, 250], [236, 268], [200, 280], [164, 268], [168, 250]], [[184, 278], [178, 322], [206, 322], [210, 278]]], bow: [[[168, 250], [200, 262], [232, 250], [236, 268], [200, 280], [164, 268], [168, 250]], [[200, 270], [150, 248], [150, 304], [200, 270], [250, 248], [250, 304], [200, 270]]], behind: [[[168, 250], [200, 262], [232, 250], [236, 268], [200, 280], [164, 268], [168, 250]], [[164, 254], [120, 240], [80, 258], [40, 238]], [[164, 268], [122, 262], [82, 282], [38, 266]], [[40, 238], [48, 250], [38, 266]]] }, view: [30, 206, 230, 120], near: [16, 196, 260, 130], base: [] }
  }
};
const dense = L => { const out = []; for (let i = 0; i < L.length - 1; i++) { const [a, b] = [L[i], L[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 5)); for (let j = 0; j < n; j++) out.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); } out.push(L[L.length - 1]); return out; };
const wob = S.rng(77), W = Array.from({ length: 512 }, () => wob() - .5);
/* a pen line that swells and shakes a little */
let shake = 1; const penLine = (g, pts, w, seed = 0, on) => { g.lineCap = g.lineJoin = 'round'; for (let i = 1; i < pts.length; i++) { if (on && !(on[i] && on[i - 1])) continue; const k = (i + seed * 13) % 500; g.lineWidth = w * (1 + W[k >> 2] * .7); g.beginPath(); const q = .9 * shake; g.moveTo(pts[i - 1][0] + W[k] * q, pts[i - 1][1] + W[k + 5] * q); g.lineTo(pts[i][0] + W[k + 1] * q, pts[i][1] + W[k + 6] * q); g.stroke(); } };
/* a little picture of one choice, for its button */
const thumb = (P, opt, back) => { const c = document.createElement('canvas'), [x, y, w, h] = P.views ? P.views[opt] : P.view, k = 132 / Math.max(w, h); c.width = c.height = 132; const g = c.getContext('2d'); g.translate(66 - (x + w / 2) * k, 66 - (y + h / 2) * k); g.scale(k, k); g.strokeStyle = INK; const lw = 5.2 / k; for (const L of [...back, ...P.base]) { g.globalAlpha = .38; penLine(g, dense(L), lw * .7); } g.globalAlpha = 1; for (const L of P.opts[opt]) penLine(g, dense(L), lw * 1.5, 3); return c; };

/* what is said over the page when Quibble holds the pen */
const HIS = { start: 'Quibble holds the pen. You tell him what’s true.', trace: 'Go over the pencil line with your finger.', next: 'Good. Now the *', all: 'That’s all three. Is it *true*?', yes: '*True.* Every line of it.', no3: 'None of that’s true. It’s a lovely drawing of *somewhere else*.', no2: 'Two of those aren’t true.', no1: 'One of those isn’t true.', out: 'I’ve crossed it out. That was rather enjoyable. Again?', out2: 'I’ve crossed out the wrong bits. I’m *very* good at crossing out.', ink: 'Let Quibble ink it', pick: 'Pick a chimney first.' };
/* spec: { page: { parts, back }, truth: { part: option }, clues: { part: words }, words, shake } ; resolves true when every part is right, false if put away */
S.sketch = spec => new Promise(resolve => {
  const PARTS = spec.page ? spec.page.parts : S.PARTS, BACK = spec.page ? spec.page.back : [], say_ = Object.assign({}, HIS, spec.words), nearOf = (k, o) => { const P = PARTS[k]; if (P.near) return P.near; const [x, y, w, h] = P.views[o]; return [x - w * .3, y - h * .12, w * 1.6, h * 1.24]; }; shake = spec.shake || 1; $('skink').textContent = say_.ink;
  const keys = Object.keys(PARTS), st = {}; let active = null, tries = 0, busy = false, drag = null; for (const k of keys) st[k] = null;
  const box = $('sketch'), cv = $('skcv'), g = cv.getContext('2d'), rows = $('skrows'), done = $('skdone'), msg = $('skmsg'), say = t => { S.lean(msg, t); };
  const make = (k, opt) => ({ opt, lines: [...PARTS[k].base, ...PARTS[k].opts[opt]].map(L => { const p = dense(L); return { p, on: new Uint8Array(p.length) }; }), full: false, x: 0 });
  /* the sheet slides in close to whatever is being drawn */
  const ALL = [0, 0, 400, 330]; let vw = ALL, zn = 0; const zoom = to => { const a = vw, n = ++zn; S.tween(.5, k => { if (n !== zn || !S.sk) return; vw = a.map((v, i) => S.lerp(v, to[i], k)); paint(); }); };
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * d; cv.height = h * d; paint(); };
  const fitK = () => { const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(w / vw[2], h / vw[3]); return [k, (w - vw[2] * k) / 2 - vw[0] * k, (h - vw[3] * k) / 2 - vw[1] * k]; };
  const paint = () => {
    const d = cv.width / (cv.clientWidth || 1), [k, ox, oy] = fitK(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(d * k, 0, 0, d * k, d * ox, d * oy);
    g.strokeStyle = '#b9b2c4'; g.setLineDash([1, 7]); g.lineWidth = 2; g.beginPath(); g.moveTo(18, 301); g.lineTo(382, 301); g.stroke(); g.setLineDash([]);
    if (BACK.length) { g.strokeStyle = '#8b86a3'; BACK.forEach((L, i) => penLine(g, dense(L), 3, i * 5)); }
    for (const q of keys) { const s = st[q]; if (!s) continue; s.lines.forEach((L, i) => { if (q === active && !s.full) { g.strokeStyle = '#8f8aa8'; g.setLineDash([.1, 10 / k]); g.lineCap = 'round'; g.lineWidth = 5 / k; g.beginPath(); L.p.forEach((p, j) => j ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.setLineDash([]); } g.strokeStyle = INK; penLine(g, L.p, Math.min(5.5, 6.5 / k), i * 7, L.on); }); if (s.x) { g.strokeStyle = '#e5452f'; const P = PARTS[q], [x, y, w, h] = P.views ? P.views[s.opt] : P.view, m = s.x; penLine(g, dense([[x + 14, y + 14], [x + 14 + (w - 28) * Math.min(1, m * 2), y + 14 + (h - 28) * Math.min(1, m * 2)]]), 7, 2); if (m > .5) penLine(g, dense([[x + w - 14, y + 14], [x + w - 14 - (w - 28) * (m * 2 - 1), y + 14 + (h - 28) * (m * 2 - 1)]]), 7, 5); } }
  };
  const share = s => { let a = 0, n = 0; for (const L of s.lines) { n += L.on.length; for (const v of L.on) a += v; } return a / n; };
  const refresh = () => { for (const b of rows.querySelectorAll('button')) { const s = st[b.dataset.part]; b.setAttribute('aria-pressed', !!s && s.opt === b.dataset.opt); } done.disabled = !keys.every(k => st[k] && st[k].full); $('skink').hidden = !active || st[active].full; };
  const finish = k => { const s = st[k]; if (!s || s.full) return; s.full = true; for (const L of s.lines) L.on.fill(1); S.A.play('pop'); drag = null; const left = keys.filter(q => !st[q] || !st[q].full); say(left.length ? say_.next + PARTS[left[0]].label.toLowerCase() + '*.' : say_.all); zoom(ALL); refresh(); };
  const mark = (x, y) => { const s = st[active]; if (!s || s.full) return; const [k] = fitK(), r = 26 / k; let hit = false; for (const L of s.lines) for (let i = 0; i < L.p.length; i++) if (!L.on[i] && Math.hypot(L.p[i][0] - x, L.p[i][1] - y) < r) { L.on[i] = 1; hit = true; } if (hit) { if (performance.now() - (s.snd || 0) > 85) { s.snd = performance.now(); S.A.play('scratch'); } if (share(s) > .9) finish(active); else paint(); } };
  /* where the page is on the screen, whichever way up the phone is */
  const org = () => { let x = 0, y = 0, q = cv; while (q && q.id !== 'game') { x += q.offsetLeft + q.clientLeft; y += q.offsetTop + q.clientTop; q = q.offsetParent; } return [x, y]; };
  const pt = e => { const [gx, gy] = S.cssPt(e.clientX, e.clientY), [x, y] = org(), [k, ox, oy] = fitK(); return [(gx - x - ox) / k, (gy - y - oy) / k]; };
  const choose = (k, opt) => { if (busy) return; active = k; st[k] = make(k, opt); say(say_.trace); drag = null; zoom(nearOf(k, opt)); refresh(); };
  rows.replaceChildren(); for (const k of keys) { const d = document.createElement('div'), t = document.createElement('p'), b = document.createElement('b'), i = document.createElement('span'); b.textContent = PARTS[k].label; i.textContent = spec.clues[k]; t.append(b, i); const f = document.createElement('div'); for (const opt of Object.keys(PARTS[k].opts)) { const e = document.createElement('button'); e.type = 'button'; e.dataset.part = k; e.dataset.opt = opt; e.setAttribute('aria-label', PARTS[k].label + ': ' + opt); e.append(thumb(PARTS[k], opt, BACK)); e.onclick = () => { S.A.play('tap'); choose(k, opt); }; f.append(e); } d.append(t, f); rows.append(d); }
  const close = v => { box.hidden = true; ro.disconnect(); cv.onpointerdown = cv.onpointermove = cv.onpointerup = cv.onpointercancel = null; S.sk = null; resolve(v); };
  cv.onpointerdown = e => { e.preventDefault(); if (!active) { say(say_.pick); return; } drag = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* gone */ } mark(...drag); };
  cv.onpointermove = e => { if (!drag) return; const q = pt(e), n = Math.max(1, Math.ceil(Math.hypot(q[0] - drag[0], q[1] - drag[1]) / 6)), a = drag; drag = q; for (let i = 1; i <= n && drag; i++) mark(a[0] + (q[0] - a[0]) * i / n, a[1] + (q[1] - a[1]) * i / n); }; cv.onpointerup = cv.onpointercancel = () => { drag = null; };
  $('skink').onclick = () => { if (!active || busy) return; const k = active, s = st[k], all = s.lines.flatMap(L => L.p.map((_, i) => [L, i])).filter(([L, i]) => !L.on[i]); busy = true; S.A.play('pen'); S.tween(.8, (_, t) => { const n = Math.floor(all.length * t); for (let i = 0; i < n; i++) all[i][0].on[all[i][1]] = 1; paint(); }).then(() => { busy = false; finish(k); }); };
  $('skout').onclick = () => { if (!busy) close(false); };
  done.onclick = async () => {
    if (busy || done.disabled) return; const bad = keys.filter(k => st[k].opt !== spec.truth[k]); if (!bad.length) { busy = true; S.A.play('solve'); say(say_.yes); await S.wait(1); return close(true); }
    busy = true; tries++; S.A.play('no'); say(bad.length === 3 ? say_.no3 : bad.length === 2 ? say_.no2 : say_.no1); await S.wait(1.1);
    /* after a couple of goes he crosses out exactly what is wrong */
    const out = tries > 1 ? bad : keys; S.A.play('crossout'); await S.tween(.5, k => { for (const q of out) st[q].x = k; paint(); }); await S.wait(.7); for (const q of out) st[q] = null; active = null; say(tries > 1 ? say_.out2 : say_.out); busy = false; paint(); refresh();
  };
  box.hidden = false; say(say_.start); refresh(); const ro = new ResizeObserver(size); ro.observe(cv); size(); S.sk = { parts: PARTS, truth: spec.truth, st, finish, choose, close, keys, at: p => { const [x, y] = org(), [k, ox, oy] = fitK(); return [p[0] * k + ox + x, p[1] * k + oy + y]; } }; if (S.autoSketch) S.autoSketch(S.sk, spec);
});
}
