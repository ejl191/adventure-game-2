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
const dense = L => { const out = []; for (let i = 0; i < L.length - 1; i++) { const [a, b] = [L[i], L[i + 1]], n = Math.max(1, Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / 5)); for (let j = 0; j < n; j++) out.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); } out.push(L[L.length - 1]); return out; };
const wob = S.rng(77), W = Array.from({ length: 512 }, () => wob() - .5);
/* a pen line that swells and shakes a little */
const penLine = (g, pts, w, seed = 0, on) => { g.lineCap = g.lineJoin = 'round'; for (let i = 1; i < pts.length; i++) { if (on && !(on[i] && on[i - 1])) continue; const k = (i + seed * 13) % 500; g.lineWidth = w * (1 + W[k >> 2] * .7); g.beginPath(); g.moveTo(pts[i - 1][0] + W[k] * .9, pts[i - 1][1] + W[k + 5] * .9); g.lineTo(pts[i][0] + W[k + 1] * .9, pts[i][1] + W[k + 6] * .9); g.stroke(); } };
/* a little picture of one choice, for its button */
const thumb = (part, opt) => { const c = document.createElement('canvas'), P = S.PARTS[part], [x, y, w, h] = P.view, k = 132 / Math.max(w, h); c.width = c.height = 132; const g = c.getContext('2d'); g.translate(66 - (x + w / 2) * k, 66 - (y + h / 2) * k); g.scale(k, k); g.strokeStyle = INK; const lw = 5.2 / k; for (const L of P.base) { g.globalAlpha = .38; penLine(g, dense(L), lw * .7); } g.globalAlpha = 1; for (const L of P.opts[opt]) penLine(g, dense(L), lw * 1.5, 3); return c; };

/* spec: { truth: {chimney, door, sign}, clues: {...}, onWrong(n) } ; resolves true when every part is right, false if put away */
S.sketch = spec => new Promise(resolve => {
  const keys = Object.keys(S.PARTS), st = {}; let active = null, tries = 0, busy = false, drag = null; for (const k of keys) st[k] = null;
  const box = $('sketch'), cv = $('skcv'), g = cv.getContext('2d'), rows = $('skrows'), done = $('skdone'), msg = $('skmsg'), say = t => { S.lean(msg, t); };
  const make = (k, opt) => ({ opt, lines: [...S.PARTS[k].base, ...S.PARTS[k].opts[opt]].map(L => { const p = dense(L); return { p, on: new Uint8Array(p.length) }; }), full: false, x: 0 });
  /* the sheet slides in close to whatever is being drawn */
  const ALL = [0, 0, 400, 330]; let vw = ALL, zn = 0; const zoom = to => { const a = vw, n = ++zn; S.tween(.5, k => { if (n !== zn || !S.sk) return; vw = a.map((v, i) => S.lerp(v, to[i], k)); paint(); }); };
  const size = () => { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv.width = w * d; cv.height = h * d; paint(); };
  const fitK = () => { const w = cv.clientWidth, h = cv.clientHeight, k = Math.min(w / vw[2], h / vw[3]); return [k, (w - vw[2] * k) / 2 - vw[0] * k, (h - vw[3] * k) / 2 - vw[1] * k]; };
  const paint = () => {
    const d = cv.width / (cv.clientWidth || 1), [k, ox, oy] = fitK(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(d * k, 0, 0, d * k, d * ox, d * oy);
    g.strokeStyle = '#b9b2c4'; g.setLineDash([1, 7]); g.lineWidth = 2; g.beginPath(); g.moveTo(18, 301); g.lineTo(382, 301); g.stroke(); g.setLineDash([]);
    for (const q of keys) { const s = st[q]; if (!s) continue; s.lines.forEach((L, i) => { if (q === active && !s.full) { g.strokeStyle = '#8f8aa8'; g.setLineDash([.1, 10 / k]); g.lineCap = 'round'; g.lineWidth = 5 / k; g.beginPath(); L.p.forEach((p, j) => j ? g.lineTo(...p) : g.moveTo(...p)); g.stroke(); g.setLineDash([]); } g.strokeStyle = INK; penLine(g, L.p, Math.min(5.5, 6.5 / k), i * 7, L.on); }); if (s.x) { g.strokeStyle = '#e5452f'; const [x, y, w, h] = S.PARTS[q].view, m = s.x; penLine(g, dense([[x + 14, y + 14], [x + 14 + (w - 28) * Math.min(1, m * 2), y + 14 + (h - 28) * Math.min(1, m * 2)]]), 7, 2); if (m > .5) penLine(g, dense([[x + w - 14, y + 14], [x + w - 14 - (w - 28) * (m * 2 - 1), y + 14 + (h - 28) * (m * 2 - 1)]]), 7, 5); } }
  };
  const share = s => { let a = 0, n = 0; for (const L of s.lines) { n += L.on.length; for (const v of L.on) a += v; } return a / n; };
  const refresh = () => { for (const b of rows.querySelectorAll('button')) { const s = st[b.dataset.part]; b.setAttribute('aria-pressed', !!s && s.opt === b.dataset.opt); } done.disabled = !keys.every(k => st[k] && st[k].full); $('skink').hidden = !active || st[active].full; };
  const finish = k => { const s = st[k]; if (!s || s.full) return; s.full = true; for (const L of s.lines) L.on.fill(1); S.A.play('pop'); drag = null; const left = keys.filter(q => !st[q] || !st[q].full); say(left.length ? 'Good. Now the *' + S.PARTS[left[0]].label.toLowerCase() + '*.' : 'That’s all three. Is it *true*?'); zoom(ALL); refresh(); };
  const mark = (x, y) => { const s = st[active]; if (!s || s.full) return; const [k] = fitK(), r = 26 / k; let hit = false; for (const L of s.lines) for (let i = 0; i < L.p.length; i++) if (!L.on[i] && Math.hypot(L.p[i][0] - x, L.p[i][1] - y) < r) { L.on[i] = 1; hit = true; } if (hit) { if (performance.now() - (s.snd || 0) > 85) { s.snd = performance.now(); S.A.play('scratch'); } if (share(s) > .9) finish(active); else paint(); } };
  /* where the page is on the screen, whichever way up the phone is */
  const org = () => { let x = 0, y = 0, q = cv; while (q && q.id !== 'game') { x += q.offsetLeft + q.clientLeft; y += q.offsetTop + q.clientTop; q = q.offsetParent; } return [x, y]; };
  const pt = e => { const [gx, gy] = S.cssPt(e.clientX, e.clientY), [x, y] = org(), [k, ox, oy] = fitK(); return [(gx - x - ox) / k, (gy - y - oy) / k]; };
  const choose = (k, opt) => { if (busy) return; active = k; st[k] = make(k, opt); say('Go over the pencil line with your finger.'); drag = null; zoom(S.PARTS[k].near); refresh(); };
  rows.replaceChildren(); for (const k of keys) { const d = document.createElement('div'), t = document.createElement('p'), b = document.createElement('b'), i = document.createElement('span'); b.textContent = S.PARTS[k].label; i.textContent = spec.clues[k]; t.append(b, i); const f = document.createElement('div'); for (const opt of Object.keys(S.PARTS[k].opts)) { const e = document.createElement('button'); e.type = 'button'; e.dataset.part = k; e.dataset.opt = opt; e.setAttribute('aria-label', S.PARTS[k].label + ': ' + opt); e.append(thumb(k, opt)); e.onclick = () => { S.A.play('tap'); choose(k, opt); }; f.append(e); } d.append(t, f); rows.append(d); }
  const close = v => { box.hidden = true; ro.disconnect(); cv.onpointerdown = cv.onpointermove = cv.onpointerup = cv.onpointercancel = null; S.sk = null; resolve(v); };
  cv.onpointerdown = e => { e.preventDefault(); if (!active) { say('Pick a chimney first.'); return; } drag = pt(e); try { cv.setPointerCapture(e.pointerId); } catch (x) { /* gone */ } mark(...drag); };
  cv.onpointermove = e => { if (!drag) return; const q = pt(e), n = Math.max(1, Math.ceil(Math.hypot(q[0] - drag[0], q[1] - drag[1]) / 6)), a = drag; drag = q; for (let i = 1; i <= n && drag; i++) mark(a[0] + (q[0] - a[0]) * i / n, a[1] + (q[1] - a[1]) * i / n); }; cv.onpointerup = cv.onpointercancel = () => { drag = null; };
  $('skink').onclick = () => { if (!active || busy) return; const k = active, s = st[k], all = s.lines.flatMap(L => L.p.map((_, i) => [L, i])).filter(([L, i]) => !L.on[i]); busy = true; S.A.play('pen'); S.tween(.8, (_, t) => { const n = Math.floor(all.length * t); for (let i = 0; i < n; i++) all[i][0].on[all[i][1]] = 1; paint(); }).then(() => { busy = false; finish(k); }); };
  $('skout').onclick = () => { if (!busy) close(false); };
  done.onclick = async () => {
    if (busy || done.disabled) return; const bad = keys.filter(k => st[k].opt !== spec.truth[k]); if (!bad.length) { busy = true; S.A.play('solve'); say('*True.* Every line of it.'); await S.wait(1); return close(true); }
    busy = true; tries++; S.A.play('no'); say(bad.length === 3 ? 'None of that’s true. It’s a lovely drawing of *somewhere else*.' : bad.length === 2 ? 'Two of those aren’t true.' : 'One of those isn’t true.'); await S.wait(1.1);
    /* after a couple of goes he crosses out exactly what is wrong */
    const out = tries > 1 ? bad : keys; S.A.play('crossout'); await S.tween(.5, k => { for (const q of out) st[q].x = k; paint(); }); await S.wait(.7); for (const q of out) st[q] = null; active = null; say(tries > 1 ? 'I’ve crossed out the wrong bits. I’m *very* good at crossing out.' : 'I’ve crossed it out. That was rather enjoyable. Again?'); busy = false; paint(); refresh();
  };
  box.hidden = false; say('Quibble holds the pen. You tell him what’s true.'); refresh(); const ro = new ResizeObserver(size); ro.observe(cv); size(); S.sk = { st, finish, choose, close, keys, at: p => { const [x, y] = org(), [k, ox, oy] = fitK(); return [p[0] * k + ox + x, p[1] * k + oy + y]; } }; if (S.autoSketch) S.autoSketch(S.sk, spec);
});
}
