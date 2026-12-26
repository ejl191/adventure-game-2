'use strict';
/* Places. Each returns { g, sky, sun, centre, span, floor, ... }. The parts that never change are modelled once and kept. */
{
const S = window.UM, T = THREE, PI = Math.PI, { lerp } = S;
const sets = S.sets = {}, KEPT = new Map(), kept = (id, seed, fn, o) => { let m = KEPT.get(id); if (!m) { const d = S.detail; S.detail = .8; const k = new S.Kit(seed); fn(k); m = k.mesh(o && S.mat(o)); S.detail = d; KEPT.set(id, m); } if (m.parent) m.parent.remove(m); m.visible = true; m.position.set(0, 0, 0); m.scale.set(1, 1, 1); return m; };
const RED = '#e5452f', INK = '#1b1a2c', BRASS = '#f3c84b', WOOD = '#8a5a48', CREAM = '#fbf3dc';

/* ---------- pieces of the town ---------- */
const window_ = (k, x, y, z, w, h, o = {}) => k.at(x, y, z, 0, () => {
  k.box(0, -.06, .01, w + .16, h + .14, .06, o.trim || CREAM); k.box(0, 0, .035, w, h, .05, o.lit ? '#ffdf7a' : '#3c6580', { fx: o.lit ? 1 : 0, j: .004 });
  k.one(() => { k.box(0, 0, .055, .045, h, .04, o.trim || CREAM, { j: .003 }); k.box(0, h * .48, .055, w, .045, .04, o.trim || CREAM, { j: .003 }); });
  if (!o.lit) for (const q of [-.12, .02]) k.box(w * .25 + q * w, h * .56, .068, .022, h * .3, .006, '#a9d3dc', { rz: -.5, fx: 1, j: 0 });
  k.box(0, -.13, .06, w + .3, .08, .2, o.trim || CREAM);
  if (o.shut) for (const s of [-1, 1]) k.at(s * (w / 2 + .08 + w * .25), -.02, .04, -s * (o.open || .16), () => { k.box(0, 0, 0, w * .5, h + .06, .05, o.shut); for (let i = 0; i < 4; i++) k.box(0, h * (.12 + i * .22), .025, w * .36, h * .1, .025, o.shut, { j: .003 }); });
  if (o.box) { k.box(0, -.33, .2, w + .14, .2, .22, WOOD); k.one(() => { for (let i = 0; i < 7; i++) k.ball(k.rnd(-w / 2, w / 2), -.1 + k.rnd(-.03, .05), .2 + k.rnd(-.05, .06), k.rnd(.07, .11), '#5f9a72', { seg: 9, hs: 7 }); }); for (let i = 0; i < 6; i++) k.ball(k.rnd(-w / 2, w / 2), -.02 + k.rnd(-.05, .08), .28 + k.rnd(-.04, .04), .042, o.box, { seg: 8, hs: 6 }); }
});
const bricks = (k, x, y, z, w, h, n, col) => { for (let i = 0; i < n; i++) { const a = k.rnd(-w / 2, w / 2), b = k.rnd(0, h); for (let j = 0; j < 3; j++) if (k.r() < .75) k.box(x + a + (j % 2) * .13 + (j > 1 ? .24 : 0), y + b + (j > 1 ? 0 : j * .12), z, .23, .1, .035, col, { j: .006 }); } };

const house = (k, o) => {
  o = Object.assign({ x: 0, y: 0, z: 0, ry: 0, w: 3.4, d: 3.6, floors: 2, fh: 2.05, wall: '#f0cf8e', roof: '#4a6fa0', trim: CREAM, shut: null, jet: .16, pitch: .95, beams: false, far: false, lit: .2, lean: 0, wins: 2, seed: 1 }, o);
  k.at(o.x, o.y, o.z, o.ry, () => {
    let y = 0, w = o.w, d = o.d;
    for (let f = 0; f < o.floors; f++) {
      k.box(0, y, 0, w, o.fh, d, o.wall, { j: .03 });
      if (!o.far) {
        k.box(0, y + o.fh - .1, 0, w + .12, .16, d + .12, o.beams || o.trim); if (f === 0) k.box(0, -.1, 0, w + .14, .5, d + .14, '#a9a6b8');
        if (o.beams) for (const s of [-1, 1]) { k.box(s * (w / 2 - .07), y, d / 2, .16, o.fh, .08, o.beams); if (f) k.box(s * (w / 2 - .36), y + .02, d / 2 + .005, .11, .95, .06, o.beams, { rz: s * .55 }); }
        bricks(k, 0, y + .5, d / 2 + .005, w * .8, o.fh - .9, 3, o.wall);
        k.at(w / 2, 0, 0, PI / 2, () => { bricks(k, 0, y + .5, .005, d * .7, o.fh - .9, 4, o.wall); if (f || !o.noSide) window_(k, d * .1, y + .72, 0, .62, .86, { trim: o.trim, lit: k.r() < o.lit }); });
        k.at(-w / 2, 0, 0, -PI / 2, () => { bricks(k, 0, y + .5, .005, d * .7, o.fh - .9, 4, o.wall); if (f || !o.noSide) window_(k, -d * .1, y + .72, 0, .62, .86, { trim: o.trim, lit: k.r() < o.lit }); });
      }
      const n = f === 0 && o.door ? 0 : o.wins;
      for (let i = 0; i < n; i++) { const q = n === 1 ? 0 : lerp(-w * .25, w * .25, i / (n - 1)); if (o.far) k.box(q, y + .7, d / 2 + .01, .45, .75, .05, k.r() < o.lit ? '#ffdf7a' : '#4b6c88'); else window_(k, q, y + .74, d / 2, .56, .86, { trim: o.trim, shut: o.shut, lit: k.r() < o.lit, box: f && o.flower, open: k.rnd(.05, .4) }); }
      y += o.fh; w += o.jet * 2; d += o.jet * 2;
    }
    w -= o.jet * 2; d -= o.jet * 2;
    const hw = w / 2 + .3, rise = w / 2 * o.pitch * 1.25, an = Math.atan2(rise, hw), L = Math.hypot(rise, hw), n = o.far ? 3 : 7;
    k.shape(0, y - .02, -d / 2, [[-w / 2, 0], [w / 2, 0], [0, rise * w / 2 / hw + .02]], d, o.wall);
    if (!o.far) { k.cyl(0, y + rise * .3, d / 2 + .02, .27, .27, .08, o.trim, { rx: PI / 2, mid: true, seg: 22 }); k.cyl(0, y + rise * .3, d / 2 + .05, .19, .19, .07, '#ffdf7a', { rx: PI / 2, mid: true, seg: 20, fx: 1 }); k.box(0, y + rise * .3 - .19, d / 2 + .08, .035, .38, .03, o.trim, { j: 0 }); k.box(0, y + rise * .3 - .017, d / 2 + .08, .38, .035, .03, o.trim, { j: 0 }); }
    for (const s of [-1, 1]) k.at(o.lean, y + rise + .06, 0, 0, () => { for (let i = n - 1; i >= 0; i--) k.box(s * (i + .5) * L / n, -.04 - .012 * i, 0, L / n + .07, .085, d + .62 + k.rnd(-.05, .05), o.roof, { rz: s * .07, j: .012, v: .05 }); if (!o.far) for (let i = 0; i < 16; i++) { const q = Math.floor(k.r() * n); k.box(s * (q + .55) * L / n, .015 - .012 * q, k.rnd(-d / 2, d / 2), L / n * .92, .06, .3, o.roof, { rz: s * .07, j: .008, v: .08 }); } }, 1, 0, -s * an);
    k.box(0, y + rise - .02, 0, .2, .16, d + .7, o.roof, { v: .05 });
    if (!o.far) for (const s of [-1, 1]) k.at(0, y + rise + .03, d / 2 + .3, 0, () => k.box(s * L / 2, -.17, 0, L + .05, .17, .07, o.trim), 1, 0, -s * an);
    if (!o.bare) k.at(w * .24, y + rise * .35, -d * .16, 0, () => { k.box(0, 0, 0, .5, rise * .95 + .3, .5, o.stack || '#c98a72', { lean: .05 }); k.box(.05, rise * .95 + .3, 0, .62, .13, .62, o.stack || '#c98a72'); if (!o.far) for (const q of [-.13, .13]) k.cyl(.05 + q, rise * .95 + .43, 0, .09, .075, .26, '#d9a184', { seg: 12 }); });
  });
};
const door = (k, x, z, ry, col, o = {}) => k.at(x, o.y || 0, z, ry, () => { k.arch(0, 0, -.02, 1.24, 2.1, .1, o.trim || CREAM); k.arch(0, 0, .04, .98, 1.94, .08, col); for (const q of [-.24, 0, .24]) k.box(q, .1, .11, .02, 1.5, .02, col, { j: 0 }); k.ball(.33, .92, .16, .045, BRASS); k.box(0, -.02, .3, 1.4, .14, .55, '#b9b6c6'); });
const pot = (k, x, y, z, s, col) => k.at(x, y, z, 0, () => { k.lathe(0, 0, 0, [[0, 0], [.13, 0], [.19, .26], [.21, .26], [.21, .31], [.0, .31]], '#d27a55'); k.one(() => { for (let i = 0; i < 8; i++) { const a = i * 2.4; k.ball(Math.cos(a) * .13, .42 + (i % 3) * .1, Math.sin(a) * .13, .12, '#5f9a72', { seg: 10, hs: 8 }); } }); for (let i = 0; i < 7; i++) { const a = i * 2.1; k.ball(Math.cos(a) * .19, .5 + (i % 3) * .11, Math.sin(a) * .17 + .04, .05, col, { seg: 8, hs: 6 }); } }, s);
const lamp = (k, x, z) => k.at(x, 0, z, 0, () => { const c = '#2f3f5c'; k.lathe(0, 0, 0, [[0, 0], [.2, 0], [.2, .1], [.11, .18], [.08, .5], [.05, .6], [.05, 2.7], [.09, 2.76], [.0, 2.78]], c, { seg: 16 }); k.tube([[-.32, 2.45, 0], [0, 2.5, 0], [.32, 2.45, 0]], .025, c); k.at(0, 2.78, 0, .3, () => { k.cyl(0, 0, 0, .11, .2, .42, '#ffe28a', { seg: 6, fx: 1 }); k.cyl(0, .42, 0, .27, .05, .2, c, { seg: 6 }); k.ball(0, .66, 0, .05, c); for (let i = 0; i < 6; i++) { const a = (i + .5) / 6 * PI * 2; k.tube([[Math.sin(a) * .11, 0, Math.cos(a) * .11], [Math.sin(a) * .2, .42, Math.cos(a) * .2]], .014, c, { rs: 5, seg: 2 }); } }); });
const cloud = (k, x, y, z, s, seed) => { const r = S.rng(seed); k.at(x, y, z, 0, () => k.one(() => { for (let i = 0; i < 7; i++) { const q = (i - 3) / 3; k.ball(q * 2.3, (1 - q * q) * .75 + r() * .3, r() * .3, .62 + (1 - q * q) * .55 + r() * .2, '#fffdf6', { s: [1, .86, .3], seg: 26, hs: 18, fx: 1 }); } k.box(0, -.55, 0, 5, .5, .3, '#fffdf6', { fx: 1 }); }), s); };

/* the open map she holds */
const heldMap = S.heldMap = () => {
  const k = new S.Kit(4), n = 14, W = .64, H = .4, P = [], N = [], I = [];
  const f = (u, v) => [u * W, v * H, -.05 * Math.cos(u * 3.4) + Math.max(0, Math.abs(u) - .4) * -.5];
  for (let j = 0; j <= 4; j++) for (let i = 0; i <= n; i++) { P.push(...f(i / n - .5, j / 4 - .5)); N.push(0, 0, 1); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; I.push(a, a + 1, a + n + 2, a, a + n + 2, a + n + 1); }
  k.raw(P, N, I, '#fff8e2', new T.Matrix4());
  /* what is drawn on it, on the side she reads, with a hole where a street should be */
  const on = (u, v) => { const [x, y, z] = f(u, v); return [x, y, z + .006]; }, blot = (u, v, r, c, sd) => { const q = S.rng(sd), p = [], ip = [], [cx, cy, cz] = on(u, v); p.push(cx, cy, cz); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, R = r * (.8 + q() * .4); p.push(...on(u + Math.cos(a) * R, v + Math.sin(a) * R * 1.5)); ip.push(0, i + 1, (i + 1) % 12 + 1); } k.raw(p, p.map((_, i) => i % 3 === 2 ? 1 : 0), ip, c, new T.Matrix4()); };
  blot(-.3, .2, .11, '#9cc08a', 3); blot(-.12, .3, .07, '#9cc08a', 5); blot(-.32, -.22, .13, '#7cc7c0', 8); blot(.1, -.28, .08, '#e9c98f', 4); for (const [u, v, c] of [[-.08, .02, RED], [-.02, .06, '#4a6b96'], [.03, 0, RED], [-.05, -.1, '#4a6b96']]) blot(u, v, .02, c, 2);
  k.tube([[-.42, .02], [-.24, -.04], [-.1, .1], [.02, .12], [.12, .06]].map(q => on(...q)), .005, INK, { fx: 1, rs: 4 }); for (let i = 0; i < 6; i++) k.tube([on(-.26 + i * .06, .02 - i * .035), on(-.235 + i * .06, .01 - i * .035)], .006, RED, { fx: 1, rs: 4 }); for (const s of [-1, 1]) k.cyl(s * W * .5, 0, -.07, .028, .028, H * 1.06, '#f3e2b8', { mid: true, seg: 12 });
  const m = k.mesh(S.mat({ fin: 1, rest: 1, side: T.DoubleSide })); return m;
};

/* what people hold */
const PROPS = S.PROPS = {
  hat: k => { k.loft([[0, .4, .38], [.012, .405, .385], [.03, .19, .18]], '#5d4a7a', { capA: true, seg: 40 }); k.loft([[.02, .18, .172], [.17, .155, .15], [.21, .02, .02]], '#5d4a7a', { capB: true, seg: 30 }); k.loft([[.03, .186, .178], [.075, .18, .172]], '#e9a24c', { seg: 30 }); },
  pencil: k => k.at(0, 0, 0, 0, () => { k.cyl(0, -.15, 0, .016, .016, .3, '#f3c84b', { seg: 7 }); k.cyl(0, .15, 0, .016, .003, .05, CREAM, { seg: 7 }); k.cyl(0, -.18, 0, .017, .017, .03, RED, { seg: 7 }); }, 1, 0, 1.1),
  conker: k => { k.ball(0, 0, 0, .07, '#7a3b22', { s: [1, .92, .95] }); k.ball(0, .035, .02, .035, '#d9b48a', { s: [1, .6, .8] }); k.tube([[0, -.05, 0], [.02, -.16, 0], [-.02, -.27, .01]], .008, CREAM, { rs: 5 }); k.ball(-.02, -.27, .01, .017, CREAM); },
  cloth: k => { k.one(() => { k.lock([[0, .02, 0], [.05, -.1, .02], [.02, -.24, 0]], .07, .09, '#e9e3ee', { rs: 10 }); k.lock([[0, 0, .02], [-.07, -.12, .03], [-.08, -.2, .02]], .05, .06, '#e9e3ee'); }); },
  bun: k => { k.ball(0, -.02, 0, .13, '#a9623a', { s: [1.15, .72, 1.05] }); k.ball(0, .045, 0, .1, '#c9793a', { s: [1.1, .5, 1] }); for (let i = 0; i < 5; i++) k.ball(Math.cos(i * 1.4) * .06, .088, Math.sin(i * 1.4) * .05, .011, '#fff3d2', { fx: 1, seg: 6, hs: 5 }); },
  letter: k => { k.box(0, -.1, 0, .3, .2, .014, '#fffaf0', { j: .002 }); k.tube([[-.14, .09, .012], [0, -.01, .014], [.14, .09, .012]], .006, INK, { fx: 1, rs: 5 }); k.box(.1, -.07, .01, .045, .05, .008, RED, { fx: 1, j: 0 }); },
  parcel: k => { k.box(0, -.09, 0, .5, .2, .32, '#d9a55c', { j: .004 }); k.box(0, -.094, 0, .05, .212, .33, CREAM, { j: 0 }); k.box(0, -.094, 0, .51, .212, .05, CREAM, { j: 0 }); },
  tube: k => { k.cyl(0, 0, 0, .075, .075, .62, '#33507a', { rz: PI / 2, mid: true, seg: 18 }); for (const s of [-1, 1]) k.cyl(s * .33, 0, 0, .088, .088, .09, BRASS, { rz: PI / 2, mid: true, seg: 18 }); k.ball(.27, -.06, .05, .035, INK, { fx: 1 }); k.ball(.24, -.1, .05, .02, INK, { fx: 1 }); },
  pretzel: k => S.pretzel(k, 0, -.06, 0, .3)
};
S.prop = id => { const k = new S.Kit(3); PROPS[id](k); const m = k.mesh(S.mat({ fin: 1, rest: 1, side: T.DoubleSide })); if (id === 'pretzel') m.rotation.set(1.35, 0, .1); return m; };

/* ---------- the town, with a bite out of it ---------- */
/* number four, Folding Lane: a door hung upside down, a chimney that leans away from the bell, and a pretzel */
const four = (k, x, y, z, s, rz) => k.at(x, y, z, 0, () => k.one(() => { k.box(.12, -.5, 0, .16, 1, .1, BRASS, { fx: 1, j: 0 }); k.box(-.06, -.18, 0, .62, .15, .1, BRASS, { fx: 1, j: 0 }); k.box(-.16, .14, 0, .15, .68, .1, BRASS, { fx: 1, j: 0, rz: -.62 }); }), s, 0, rz);
const pretzel = S.pretzel = (k, x, y, z, s, o = {}) => k.at(x, y, z, o.ry || 0, () => { k.one(() => k.tube([[-.3, -.33, .1], [-.14, -.14, .09], [.02, .06, .05], [.17, .3, 0], [.36, .44, 0], [.54, .32, 0], [.54, .06, 0], [.36, -.24, 0], [0, -.4, 0], [-.36, -.24, 0], [-.54, .06, 0], [-.54, .32, 0], [-.36, .44, 0], [-.17, .3, 0], [-.02, .06, -.05], [.14, -.14, .05], [.3, -.33, .1]], .075, '#c9793a', { seg: 90, rs: 10 })); for (let i = 0; i < 9; i++) { const a = i * 2.4; k.ball(Math.cos(a) * .47, .02 + Math.sin(a) * .36, .075, .018, '#fffdf4', { fx: 1, seg: 7, hs: 5 }); } }, s);
const bakery = S.bakery = k => {
  house(k, { w: 3.9, d: 3.9, floors: 2, fh: 2.15, wall: '#8fbcae', roof: '#b85a4e', beams: '#54486a', shut: '#e9a24c', door: true, seed: 4, wins: 2, lit: .2, bare: true });
  k.at(.85, 0, 1.98, 0, () => { k.arch(0, 0, -.02, 1.3, 2.16, .1, CREAM); k.arch(0, 0, .04, 1.02, 1.98, .08, '#c96f4a'); for (const q of [-.24, 0, .24]) k.box(q, .1, .11, .02, 1.5, .02, '#c96f4a', { j: 0 }); k.ball(.35, 1.15, .16, .045, BRASS); k.box(0, .16, .12, .42, .12, .04, BRASS, { j: 0 }); k.box(0, .2, .145, .3, .035, .02, INK, { fx: 1, j: 0 }); four(k, 0, 1.45, .13, .3, PI); k.box(0, -.02, .3, 1.4, .14, .55, '#b9b6c6'); });
  window_(k, -.85, .66, 1.96, 1.2, 1.1, { lit: true }); for (let i = 0; i < 4; i++) k.ball(-1.25 + i * .27, .78, 2.1, .13, ['#d99a4e', '#c9793a'][i % 2], { s: [1.15, .75, .8] }); for (let i = 0; i < 6; i++) k.box(-.85 + (i - 2.5) * .27, 1.93, 2.4, .272, .07, .95, i % 2 ? CREAM : '#e9a24c', { rx: .42, j: .004 });
  k.box(0, 2.36, 2.24, 3.3, .56, .1, '#54486a');
  k.tube([[1.98, 3.3, 2.0], [1.98, 3.36, 2.5], [1.98, 3.3, 2.75]], .035, INK); for (const q of [-.2, .2]) k.tube([[1.98 + q, 3.26, 2.72], [1.98 + q * 1.3, 2.98, 2.74]], .014, INK, { rs: 5 }); k.tube([[1.74, 3.3, 2.72], [2.22, 3.3, 2.72]], .025, INK); pretzel(k, 1.98, 2.62, 2.74, .92);
  /* the chimney has its fingers in its ears */
  k.at(1.0, 4.7, .2, 0, () => { for (let i = 0; i < 5; i++) k.at(.09 * i * i * .55 + .05 * i, i * .52, 0, 0, () => { k.box(0, 0, 0, .74 - i * .02, .56, .74 - i * .02, i % 2 ? '#d39178' : '#c98a72', { j: .02 }); }, 1, 0, -.09 * i); k.at(1.32, 2.5, 0, 0, () => { k.box(0, 0, 0, .9, .16, .86, '#a96a5a'); for (const q of [-.18, .18]) k.cyl(q, .16, 0, .13, .1, .34, '#d9a184', { seg: 12 }); }, 1, 0, -.48); });
};
const SIGN = { size: .46, y: 2.45, z: 2.3 };
/* the letters over the bakery window, apart from its E, which goes in by hand */
S.bakerySign = mat => { const w = S.letters('BAKERY', SIGN.size, .04, BRASS, { mat: mat || S.mat() }); w.position.set(-.28, SIGN.y, SIGN.z); w.L[3].m.visible = S.is('E'); return w; };
sets.town = () => {
  const g = new T.Group(), H = { g };
  g.add(kept('town', 12, k => {
  /* street and steps */
  k.box(0, -.4, 1, 30, .4, 13, '#e6c9a0', { j: 0 });
  for (let i = 0; i < 150; i++) { const x = k.rnd(-9, 9), z = k.rnd(-3.6, 6.4), c = k.pick(['#dcb98e', '#efd6b0', '#d6b596']); for (let j = 0; j < 3; j++) if (k.r() < .8) k.cyl(x + (j % 2) * .33, -.02, z + (j > 1 ? .26 : 0), .17, .15, .045, c, { seg: 9, s: [1, 1, .74], ry: 0 }); }
  k.at(-.9, 0, -4.6, .06, () => { for (let i = 0; i < 13; i++) k.box(k.rnd(-.05, .05), i * .27 - .2, -i * .5, 3.1 - i * .03, .47, .62, '#c9b9c4', { top: '#f0dfc4', j: .03 }); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) k.box(s * 1.75, i * .54 - .3, -i * 1, .34, 1.35, 1.02, '#a89db4', { j: .03, v: .05 }); });
  /* hopscotch, in chalk, straight off into the blank */
  for (let i = 0; i < 7; i++) for (const o of i % 3 === 1 ? [-.3, .3] : [0]) for (const [a, b, w, d] of [[0, .28, .6, .035], [0, -.28, .6, .035], [.28, 0, .035, .6], [-.28, 0, .035, .6]]) k.box(-1.1 + i * .62 + a, .0, 1.05 + o + b, w, .022, d, '#fffdf4', { fx: 1, j: .004 });
  for (const [x0, x1, h] of [[-10, -2.75, 1.55], [.95, 9, 1.72]]) { const w = x1 - x0; k.box((x0 + x1) / 2, -.2, -6.4, w, h + .2, 1.6, '#b9adc2', { j: .01 }); k.box((x0 + x1) / 2, h, -6.4, w + .1, .14, 1.8, '#f0dfc4', { j: .01 }); bricks(k, (x0 + x1) / 2, .2, -5.6, w * .9, h - .6, 9, '#b9adc2'); }
  /* close houses */
  house(k, { x: -6.1, z: -1.7, ry: .42, w: 3.9, d: 4, floors: 3, wall: '#f2c765', roof: '#3f6d8f', beams: '#7a4a45', shut: '#2f8079', flower: '#f08a8a', door: true, seed: 2, wins: 2, lit: .25 });
  k.at(-6.1, 0, -1.7, .42, () => { door(k, -.85, 2.03, 0, '#2f8079'); window_(k, .85, .72, 2, 1.15, 1.0, { lit: true }); for (let i = 0; i < 6; i++) k.box(.85 + (i - 2.5) * .27, 1.93, 2.42, .272, .07, .95, i % 2 ? CREAM : '#e58a6a', { rx: .42, j: .004 }); k.box(0, 2.32, 2.4, 2.7, .52, .1, '#33507a'); k.word(0, 2.42, 2.45, 'POST', .46, .04, BRASS, { fx: 1 }); });
  house(k, { x: -3.9, z: -7.4, y: 1.3, ry: .2, w: 2.7, d: 3, floors: 3, fh: 1.9, wall: '#e79a86', roof: '#58708f', shut: '#f3e3c0', seed: 3, wins: 2, lit: .3 });
  k.at(5.9, 0, -1.9, -.42, () => bakery(k));
  house(k, { x: 2.7, z: -7.6, y: 1.5, ry: -.16, w: 2.6, d: 3, floors: 2, fh: 1.95, wall: '#f5e3bb', roof: '#6b5a86', shut: '#5f8f8a', beams: '#6b5a86', seed: 5, wins: 2, lit: .3 });
  /* hill town behind */
  const far = [[-9.5, 2.4, -14, '#cfdcc8', '#7b8fb0'], [-6.4, 3.6, -15, '#f3d9a4', '#8a7fa8'], [-3.2, 4.6, -15.5, '#eab7a4', '#6f8fae'], [2.7, 4.7, -15.2, '#bcd3cc', '#7b8fb0'], [5.6, 3.8, -15, '#f3d9a4', '#a5788a'], [8.8, 2.8, -14.4, '#eab7a4', '#6f8fae'], [1.1, 7.9, -21.6, '#cfdcc8', '#a5788a'], [4.2, 7.3, -21, '#eab7a4', '#7b8fb0'], [7.2, 6, -20.5, '#f7ecd0', '#8a7fa8']];
  far.forEach(([x, y, z, wall, roof], i) => house(k, { x, y, z, ry: k.rnd(-.35, .35), w: k.rnd(2.1, 2.7), d: 2.6, floors: 2, fh: 1.5, wall, roof, far: true, lit: .3, seed: i, jet: .1 }));
  k.ball(-.5, -3, -21, 13, '#a9c7a0', { s: [1.35, .85, .75], seg: 40, hs: 24 }); k.ball(-17, -5, -30, 14, '#b7d0bd', { s: [1.2, .9, .6], seg: 34 }); k.ball(17, -5, -31, 15, '#b7d0bd', { s: [1.2, .9, .6], seg: 34 });
  for (let i = 0; i < 26; i++) { const x = k.rnd(-11, 11), a = k.r(); k.one(() => { k.ball(x, 2.1 + (1 - Math.abs(x) / 12) * 3.4 + a * 1.3, -13 - a * 3, .55 + a * .3, '#7fae8b', { seg: 12, hs: 9 }); k.ball(x + .5, 1.9 + (1 - Math.abs(x) / 12) * 3.4 + a * 1.3, -12.8 - a * 3, .42, '#7fae8b', { seg: 12, hs: 9 }); }); }
  k.at(-.55, 4.5, -13.4, .06, () => { k.box(0, 0, 0, 1.9, 6.2, 1.9, '#f0d9b0', { taper: .9 }); k.box(0, 6.2, 0, 2.15, .3, 2.15, '#8a7fa8'); k.cyl(0, 5.2, .92, .62, .62, .12, CREAM, { rx: PI / 2, mid: true, seg: 26 }); k.box(0, 5.2, 1.02, .06, .46, .03, INK, { fx: 1 }); k.box(.13, 5.17, 1.02, .3, .06, .03, INK, { fx: 1 }); k.cyl(0, 6.5, 0, 1.45, .06, 2.7, '#4f6f95', { seg: 8 }); k.ball(0, 9.3, 0, .15, BRASS); }, .56);
  /* street furniture */
  lamp(k, -2.75, -.2); pot(k, -4.35, 0, .95, 1.1, '#f08a8a'); pot(k, -7.1, 0, 2.15, 1.35, '#fbf3dc'); pot(k, 4.05, 0, .55, 1, '#f0b04a');
  k.at(-3.25, 0, 2.3, .35, () => { k.box(0, 0, 0, .8, .62, .66, '#c08a5c'); for (const q of [-.3, .3]) k.box(q, 0, .34, .1, .62, .04, '#a8744a'); k.box(.05, .62, -.02, .62, .44, .52, '#d29d6c', { ry: .2 }); k.box(0, .05, .35, .55, .1, .03, '#a8744a'); k.box(.08, 1.06, 0, .36, .2, .3, CREAM, { ry: -.3 }); k.tube([[-.1, 1.15, .17], [.08, 1.27, .0], [.24, 1.15, -.16]], .012, '#c25a4a'); });
  const A = [-4.3, 4.9, .4], B = [3.9, 5.1, .2]; k.rope(A, B, .75, .014, INK); for (let i = 1; i < 12; i++) { const t = i / 12, x = lerp(A[0], B[0], t), y = lerp(A[1], B[1], t) - Math.sin(t * PI) * .75, c = k.pick(['#f0a08a', '#fbf3dc', '#6fb0a8', '#f2c765']); k.shape(x - .18, y, lerp(.4, .2, t), [[0, 0], [.36, 0], [.18, -.42]], .015, c, { ry: k.rnd(-.4, .4) }); }
  cloud(k, -10, 17.5, -46, 1.5, 3); cloud(k, 11, 21, -48, 1.9, 5); cloud(k, 1, 25, -50, 1.1, 8);
  }));
  H.sign = S.bakerySign(); const f = new T.Group(); f.position.set(5.9, 0, -1.9); f.rotation.y = -.42; f.add(H.sign); g.add(f);
  /* a watering can that can be picked up, and everything Pip threw */
  const small = (fn, x, z, ry = 0) => { const k = new S.Kit(3); fn(k); const m = k.mesh(S.mat({ fin: 1, side: T.DoubleSide })); m.position.set(x, 0, z); m.rotation.y = ry; g.add(m); return m; };
  H.can = small(S.canKit, -4.95, 1.75, .5);
  H.thrown = small(k => { k.ball(0, .13, 0, .14, '#d9a7c9', { s: [1, .9, 1] }); for (const a of [-.5, 0, .5]) k.lock([[0, .24, 0], [a * .14, .4, .02]], .025, .008, '#5f9a72'); for (const [x, z, c, a] of [[-.55, .25, '#c8453a', .6], [.5, .3, '#4a6b96', -.8], [.15, .62, '#c8453a', 2.2]]) k.at(x, 0, z, a, () => { k.ball(0, .06, .07, .075, c, { s: [.85, .75, 1.5] }); k.loft([[.07, .055, .06, 0, -.03], [.18, .06, .064, 0, -.03]], c, { capB: true }); }); for (let i = 0; i < 7; i++) k.ball(-.9 + i * .3, .035, .5 + (i % 3) * .2, .05, '#a9a6b8', { seg: 7, hs: 5 }); }, 2.6, 3.7); H.thrown.visible = S.is('E');
  H.smoke = [0, 1, 2, 3].map(i => { const k = new S.Kit(i + 4); k.one(() => { for (let j = 0; j < 5; j++) k.ball(Math.cos(j * 1.3) * .2, Math.sin(j * 1.3) * .14, j * .03, .2, '#fffdf6', { fx: 1, s: [1, .9, .5], seg: 14, hs: 10 }); }); const m = k.mesh(S.mat({ fin: 1 })); m.userData.cast = false; g.add(m); return m; });
  H.tick = (dt, t) => H.smoke.forEach((m, i) => { const q = (t * .22 + i / 4) % 1; m.visible = S.is('E') && !H.quiet; m.position.set(7.9 + q * 1.5, 7.2 + q * 2.6, -1.9); m.scale.setScalar(.35 + q * 1.1); m.rotation.z = i + q; });
  return Object.assign(H, { sky: S.sky('#d9ece6', '#8fc7d2'), sun: [-.34, .74, .68], centre: [0, 2, -3], span: 13, near: 1, far: 100, floor: () => 0, soft: 4.4, base: 1, hole: [[9.7, 3.4, 1.4, 12, -6], [17, 9, -20, 26, -8]] });
};
S.canKit = k => { const C = '#6fa7a0'; k.cyl(0, 0, 0, .17, .15, .3, C, { seg: 20 }); k.cyl(0, .295, 0, .13, .13, .012, '#2f5d63', { fx: 1 }); k.tube([[.14, .08, 0], [.3, .22, 0], [.38, .36, 0]], .028, C); k.cyl(.4, .35, 0, .035, .075, .06, C, { rz: -.7 }); k.tube([[-.15, .26, 0], [-.3, .24, 0], [-.28, .08, 0], [-.16, .06, 0]], .018, C); k.tube([[-.12, .3, 0], [0, .44, 0], [.12, .3, 0]], .018, C); };

/* ---------- the sorting room at the back of the post office ---------- */
sets.post = () => {
  const g = new T.Group(), H = { g }, WALL = '#e9b98f', W2 = '#d99f7c', PINE = '#c98a5c', DARK = '#7a4a45', TEAL = '#2f7d78', LET = ['#fffaf0', '#fbf3dc', '#f3c9a8', '#cfe0e6', '#f0a08a'];
  g.add(kept('post', 41, k => {
    for (let i = 0; i < 15; i++) k.box(-6.3 + i * .9, -.12, .6, .89, .12, 8.6, i % 2 ? '#b9785a' : '#c08262', { j: .004 });
    k.box(0, 0, -3.5, 13, 5.4, .3, WALL, { j: 0 }); k.box(0, 0, -3.3, 13, 1.0, .12, TEAL, { j: 0 }); k.box(0, 1.0, -3.28, 13, .09, .18, DARK, { j: 0 }); for (let i = 0; i < 15; i++) k.box(-6.4 + i * .9, .08, -3.23, .7, .8, .03, '#3a8d86', { j: .003 });
    for (const s of [-1, 1]) k.at(s * 6.3, 0, 0, s * .12, () => { k.box(0, 0, -.4, .3, 5.4, 6.6, W2, { j: 0 }); k.box(-s * .18, 0, -.4, .1, 1, 6.6, TEAL, { j: 0 }); }); for (let i = 0; i < 5; i++) k.box(-5 + i * 2.5, 4.5, -.2, .26, .34, 6.8, DARK, { j: .02 });
    /* pigeonholes */
    const X = -4.05, Y = 1.12, cw = .44, ch = .43, nx = 12, ny = 6, w = nx * cw, h = ny * ch; k.box(X + w / 2, Y - .1, -3.02, w + .2, h + .2, .16, '#6b4038', { j: 0 });
    for (let i = 0; i <= nx; i++) k.box(X + i * cw, Y - .08, -2.82, .045, h + .14, .42, PINE, { j: .003 }); for (let j = 0; j <= ny; j++) k.box(X + w / 2, Y + j * ch - .02, -2.81, w + .12, .045, .44, PINE, { j: .003 }); k.box(X + w / 2, Y + h + .02, -2.78, w + .3, .14, .56, DARK, { j: .005 });
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = X + (i + .5) * cw, y = Y + j * ch + .025; if (i === 8 && j === 3) { k.box(x, y, -2.74, cw - .05, ch - .05, .3, '#fffdf6', { fx: 1, j: 0 }); continue; } const n = Math.floor(k.r() * 4); for (let q = 0; q < n; q++) k.box(x - .11 + q * .075, y, -2.78, .03, .24 + k.r() * .08, .3, k.pick(LET), { rz: k.rnd(-.2, .1), j: .002 }); if (k.r() < .22) k.box(x, y, -2.78, .28, .1, .26, k.pick(['#d9a55c', '#c98a5c']), { j: .004 }); }
    k.box(X + w / 2, .0, -2.7, w + .1, .86, .72, '#a8644a', { j: .005 }); k.box(X + w / 2, .86, -2.62, w + .3, .09, .98, PINE, { j: .005 }); for (let i = 0; i < 6; i++) k.box(X + (i + .5) * .88, .16, -2.33, .76, .56, .03, '#b9785a', { j: .003 }); for (let i = 0; i < 6; i++) k.ball(X + (i + .5) * .88, .46, -2.3, .035, BRASS);
    for (let i = 0; i < 9; i++) k.box(k.rnd(-3.7, -.4), .95 + i % 3 * .02, k.rnd(-2.5, -2.3), .32, .02, .2, k.pick(LET), { ry: k.rnd(-.5, .5), j: .002 });
    /* a clock that takes sides */
    k.at(-1.4, 4.33, -3.1, 0, () => { k.cyl(0, 0, 0, .43, .43, .14, DARK, { rx: PI / 2, mid: true, seg: 34 }); k.cyl(0, 0, .06, .36, .36, .06, '#fffaf0', { rx: PI / 2, mid: true, seg: 34, fx: 1 }); for (let i = 0; i < 12; i++) k.box(Math.sin(i * PI / 6) * .3, Math.cos(i * PI / 6) * .3 - .02, .1, .02, .045, .01, INK, { fx: 1, j: 0 }); k.ball(0, 0, .12, .03, RED, { fx: 1 }); });
    /* counter, book, scales, bell */
    k.box(3.7, 0, -.55, 3.7, 1.02, .8, '#a8644a', { j: .005 }); for (let i = 0; i < 4; i++) k.box(2.35 + i * .9, .14, -.13, .74, .72, .04, '#b9785a', { j: .003 }); k.box(3.7, 1.02, -.52, 3.95, .1, 1.0, PINE, { j: .005 });
    k.at(2.5, 1.12, -.5, .22, () => { k.box(0, 0, 0, .62, .1, .46, DARK, { rx: .28 }); k.box(0, .1, 0, .6, .05, .42, '#33507a', { rx: .28, j: .003 }); for (const s of [-1, 1]) k.box(s * .14, .15, 0, .27, .05, .38, '#fffaf0', { rx: .28, rz: -s * .06, j: .002 }); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) k.box(s * .14, .235 - i * .019, -.12 + i * .06, .19, .006, .012, INK, { fx: 1, rx: .28, j: 0 }); });
    k.at(4.75, 1.12, -.5, -.2, () => { k.box(0, 0, 0, .56, .09, .3, INK); k.cyl(0, .09, 0, .03, .03, .42, BRASS); k.box(0, .48, 0, .78, .04, .05, BRASS); for (const s of [-1, 1]) { k.tube([[s * .36, .5, 0], [s * .36, .3, 0]], .009, INK, { rs: 5 }); k.cyl(s * .36, .27, 0, .12, .17, .05, BRASS); } k.box(.36, .32, 0, .14, .1, .1, '#d9a55c'); });
    k.at(3.45, 1.12, -.25, 0, () => { k.cyl(0, 0, 0, .1, .1, .03, DARK); k.ball(0, .04, 0, .085, BRASS, { s: [1, .9, 1] }); k.ball(0, .12, 0, .02, INK); });
    /* dead letters */
    k.box(4.15, 2.42, -3.05, 2.9, .08, .5, PINE); k.box(4.15, 3.32, -3.05, 2.9, .08, .5, PINE); for (const x of [2.72, 5.58]) k.box(x, 2.3, -3.05, .08, 1.3, .5, DARK); for (let j = 0; j < 2; j++) for (let i = 0; i < 24; i++) k.box(2.86 + i * .112, 2.5 + j * .9, -3.0, .05, .3 + k.r() * .28, .32, k.pick([...LET, '#b9b6c6', '#d9cdb4']), { rz: k.rnd(-.12, .12), j: .003 }); k.box(4.15, 3.44, -2.95, 2.3, .4, .08, '#33507a'); k.word(4.15, 3.5, -2.9, 'DEAD LETTERS', .29, .03, BRASS, { fx: 1 });
    /* the hook for her hat */
    k.at(2.0, 2.62, -3.1, 0, () => k.lock([[0, 0, .0], [0, -.03, .12], [0, .05, .16]], .02, .015, BRASS));
    /* stove and kettle */
    k.at(-5.1, 0, -2.2, .3, () => { k.box(0, .1, 0, .9, .95, .74, '#3a3a52', { j: .01 }); for (const s of [-1, 1]) k.ball(s * .34, .06, .28, .07, '#3a3a52'); k.box(0, 1.05, 0, 1.04, .08, .86, '#2c2b40'); k.box(0, .3, .38, .56, .42, .04, '#4a4a66'); for (let i = 0; i < 4; i++) k.box(-.18 + i * .12, .38, .405, .06, .24, .02, '#f7a03c', { fx: 1, j: 0 }); k.cyl(.22, 1.13, -.16, .1, .1, 4, '#3a3a52'); k.lathe(-.16, 1.13, .08, [[0, 0], [.17, 0], [.19, .08], [.13, .22], [.05, .25], [0, .27]], RED); k.tube([[-.3, 1.22, .08], [-.42, 1.3, .08], [-.44, 1.38, .08]], .025, RED); k.tube([[-.28, 1.34, .08], [-.16, 1.52, .08], [-.04, 1.34, .08]], .015, INK); });
    /* sacks, a stool, a rug, a lamp */
    for (const [x, z, s, c] of [[-5.3, .9, 1, '#d9b98a'], [-4.55, 1.5, .85, '#cfa878'], [5.6, 1.0, .9, '#d9b98a']]) k.at(x, 0, z, x, () => { k.one(() => { k.loft([[0, .34, .3], [.1, .42, .36], [.5, .38, .33], [.78, .2, .18], [.88, .13, .12], [1.02, .24, .2]], c, { capA: true, fold: .06, folds: 6 }); }); k.ring(0, .86, 0, .14, .022, RED, { rx: PI / 2 }); for (let i = 0; i < 4; i++) k.box(k.rnd(-.1, .1), .92, k.rnd(-.06, .06), .2, .26, .02, k.pick(LET), { rz: k.rnd(-.5, .5), ry: k.rnd(-.6, .6) }); }, s);
    k.cyl(-.4, .0, 1.0, 1.75, 1.75, .025, '#a94f48', { seg: 44, s: [1.35, 1, .7] }); k.cyl(-.4, .02, 1.0, 1.45, 1.45, .02, '#e9a24c', { seg: 44, s: [1.35, 1, .7] }); k.cyl(-.4, .035, 1.0, 1.3, 1.3, .02, '#a94f48', { seg: 44, s: [1.35, 1, .7] });
    k.at(.6, 0, -1.7, .2, () => { k.cyl(0, .55, 0, .22, .22, .06, PINE); for (let i = 0; i < 3; i++) k.tube([[Math.sin(i * 2.1) * .12, .56, Math.cos(i * 2.1) * .12], [Math.sin(i * 2.1) * .24, 0, Math.cos(i * 2.1) * .24]], .028, DARK, { rs: 6 }); });
    k.at(.9, 0, -.2, 0, () => { k.cyl(0, 3.55, 0, .012, .012, 1.2, INK, { seg: 8 }); k.lathe(0, 3.2, 0, [[.36, 0], [.34, .04], [.12, .26], [.05, .36], [0, .36]], TEAL); k.ball(0, 3.2, 0, .11, '#ffe9a0', { fx: 1 }); });
    /* the door to the square, standing open on a bright morning */
    k.at(-6.1, 0, .55, .12 + PI / 2, () => { k.arch(0, 0, .0, 1.7, 2.75, .12, CREAM); k.arch(0, 0, .06, 1.42, 2.6, .08, '#cfe9e2', { fx: 1 }); }); k.at(-5.85, 0, -.35, .5, () => { k.arch(.66, 0, 0, 1.36, 2.56, .07, '#2f8079'); k.ball(1.16, 1.2, .1, .05, BRASS); });
  }));
  if (S.is('E')) { const k = new S.Kit(9), x = -4.05 + 8.5 * .44, y = 1.12 + 3 * .43 + .025; k.box(x, y, -2.6, .39, .38, .03, '#6b4038', { j: 0 }); for (let q = 0; q < 3; q++) k.box(x - .1 + q * .08, y, -2.57, .03, .26, .03, ['#fffaf0', '#f3c9a8', '#cfe0e6'][q], { rz: -.1, j: .002 }); g.add(k.mesh(S.mat())); }
  /* her hat, on its hook since a Tuesday */
  H.hat = S.prop('hat'); H.hat.position.set(2.0, 2.52, -2.96); H.hat.rotation.x = 1.25; H.hat.scale.setScalar(.92); H.hat.visible = !S.is('gothat'); g.add(H.hat);
  /* the hands of the clock, and whose pigeonhole is whose */
  const [hr, mn] = { 1: [9, 4], 2: S.is('night') ? [11, 20] : [10, 30], 3: S.is('nine') ? [9, 0] : [8, 59], 4: [9, 45] }[S.state.ch || 1], hand = (w, h, a, z) => { const k = new S.Kit(2); k.box(0, 0, 0, w, h, .012, INK, { fx: 1, j: 0 }); const m = k.mesh(S.mat({ fin: 1 })); m.position.set(-1.4, 4.33, z); m.rotation.z = -a; g.add(m); return m; }; H.hands = [hand(.035, .2, (hr + mn / 60) * PI / 6, -2.99), hand(.024, .28, mn * PI / 30, -2.985)];
  const nk = new S.Kit(6); nk.box(0, -.05, 0, .4, .13, .02, '#fffaf0', { j: .002 }); nk.word(0, -.03, .012, 'H VOLE', .115, .01, INK, { fx: 1 }); H.name = nk.mesh(S.mat({ side: T.DoubleSide })); H.name.position.set(1.0, 1.1, -2.57); g.add(H.name);
  const kn = new S.Kit(4); kn.box(0, 0, 0, .52, .2, .34, '#d9a55c', { j: .004 }); kn.box(0, -.004, 0, .06, .212, .35, '#fbf3dc', { j: 0 }); kn.box(0, -.004, 0, .53, .212, .05, '#fbf3dc', { j: 0 }); H.parcel = kn.mesh(S.mat({ fin: 1 })); H.parcel.position.set(3.95, 1.12, -.35); H.parcel.rotation.y = -.25; H.parcel.visible = false; g.add(H.parcel);
  return Object.assign(H, { sky: S.sky('#e9b98f', '#e9b98f', { lines: 0, fin: 1 }), sun: [-.5, .72, .78], centre: [0, 1.2, -.5], span: 7.4, near: .8, far: 60, floor: () => 0, soft: 2, base: 1, hole: [] });
};

/* ---------- inside the map ---------- */
const tri = x => Math.abs(((x % 2) + 2) % 2 - 1), fold = (x, z) => (x > 4.2 ? 0 : x > -2.3 ? (4.2 - x) / 6.5 * .5 : tri(x / 6.5 + .35) * .5) + tri(z / 6 + .2) * .38;
const blob = (r, seed, sq = 1) => { const q = S.rng(seed), a = q() * 6, b = q() * 6, p = []; for (let i = 0; i < 44; i++) { const t = i / 44 * PI * 2, R = r * (1 + .11 * Math.sin(t * 2 + a) + .07 * Math.sin(t * 3 + b) + .03 * Math.sin(t * 5 + a * b)); p.push([Math.cos(t) * R, Math.sin(t) * R * sq]); } return p; };
const sheetOf = (k, land, X, Z, fold) => { for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) { const p = [[X[i], Z[j]], [X[i + 1], Z[j]], [X[i + 1], Z[j + 1]], [X[i], Z[j + 1]]].map(([x, z]) => new T.Vector3(x, fold(x, z), z)), n = p[3].clone().sub(p[0]).cross(p[1].clone().sub(p[0])).normalize(), P = [], N = []; p.forEach(v => { P.push(v.x, v.y, v.z); N.push(n.x, n.y, n.z); }); k.raw(P, N, [0, 2, 1, 0, 3, 2], land, new T.Matrix4()); } };
const GREEN = ['#cfd98f', '#b3cc84', '#93bb80', '#74a87e', '#5f9680', '#fbf3dc'];
const tree = (k, x, y, z, s, kind, c) => k.at(x, y, z, 0, () => { if (kind) { k.cyl(0, 0, 0, .09, .07, .7, WOOD, { seg: 10 }); k.ball(0, 1.12, 0, .56, c, { s: [1, 1.08, 1] }); } else { k.cyl(0, 0, 0, .09, .08, .4, WOOD, { seg: 10 }); for (let i = 0; i < 3; i++) k.cyl(0, .32 + i * .46, 0, .56 - i * .14, .06, .72, c, { seg: 16 }); } }, s);
sets.sheet = () => {
  const g = new T.Group(), H = { g }, land = '#f6dfa9', y = fold;
  g.add(kept('sheet', 31, k => {
  /* a sheet folded and never quite flattened */
  const X = [], Z = []; for (let i = -5; i <= 5; i++) X.push((i - .35) * 6.5); for (let i = -7; i <= 2; i++) Z.push((i - .2) * 6);
  sheetOf(k, land, X, Z, fold);
  const on = (x, z, fn, ry = 0, s = 1) => k.at(x, y(x, z), z, ry, fn, s);
  /* hills made of their own contour lines */
  const hill = (x, z, r, n, seed, C, step = .42) => on(x, z, () => { for (let i = 0; i < n; i++) k.shape(i * .05, i * step - .3, 0, blob(r * (1 - i / (n + .35)), seed + (i >> 2), .82), step + (i ? 0 : .3), C[Math.min(i, C.length - 1)], { rx: -PI / 2, seg: 1 }); });
  const G = GREEN;
  hill(-5.6, -7.5, 4.6, 6, 3, G); hill(4.6, -13.5, 5.2, 6, 9, G); hill(-11, -16, 5, 5, 5, G); hill(1.2, -4.4, 1.7, 3, 14, G, .3);
  /* sea, with the waves a mapmaker draws */
  k.shape(13.4, .0, -7, blob(8.2, 22, 1.1), .5, '#58b3b3', { rx: -PI / 2, seg: 1 }); k.shape(13.4, .04, -7, blob(7.6, 22, 1.1), .5, '#7cc7c0', { rx: -PI / 2, seg: 1 });
  for (let i = 0; i < 26; i++) { const x = k.rnd(7, 17), z = k.rnd(-15, 1); if (Math.hypot((x - 13.4) / 6.4, (z + 7) / 7) > 1) continue; k.tube([[x - .5, .56, z], [x - .25, .69, z], [x, .56, z], [x + .25, .69, z], [x + .5, .56, z]], .03, '#1f6d7a', { fx: 1, rs: 5 }); }
  /* little marks: tufts of grass, a village, ploughed fields */
  for (let i = 0; i < 46; i++) { const x = k.rnd(-13, 8), z = k.rnd(-15, 6); if (Math.hypot(x + .3, z - 3.4) < 1.6 || (x > 2 && z > 3) || (x < -1.4 && x > -9.6 && z > -4 && z < 3)) continue; on(x, z, () => { for (const a of [-.14, 0, .14]) k.tube([[a * .5, 0, 0], [a, .13, 0], [a * 1.7, .22 - Math.abs(a) * .3, 0]], .016, '#4a7a5c', { fx: 1, rs: 5, seg: 4 }); }); }
  for (const [x, z, s] of [[2.6, -1.6, 1], [3.5, -2.3, .85], [4.3, -1.4, 1.1], [3.3, -.9, .8]]) on(x, z, () => { k.box(0, 0, 0, .7, .5, .55, '#fffdf4'); k.shape(0, .5, -.32, [[-.45, 0], [0, .48], [.45, 0]], .64, k.pick(['#c9695a', '#4f7fa8'])); k.box(0, 0, .29, .14, .28, .02, WOOD); }, -.2, s);
  for (let i = 0; i < 5; i++) on(-2.6 + i * .42, -9.6 + i * .1, () => { k.box(0, 0, 0, .3, .09, 2.4, i % 2 ? '#e9b75c' : '#d9cf7a'); }, .3);
  /* mountains cut out flat, shaded on one side */
  for (const [x, z, s, c] of [[-3.6, -21, 1.5, '#8d93bb'], [1.4, -23, 2.1, '#7b84b2'], [6.6, -21.5, 1.6, '#9aa0c4'], [-8.8, -23, 1.9, '#7b84b2'], [11.6, -23, 1.9, '#8d93bb']]) on(x, z, () => { k.shape(0, -.4, 0, [[-2.3, 0], [-1.2, 1.7], [-.8, 1.55], [0, 3.3], [.5, 2.5], [.9, 2.6], [2.4, 0]], .3, c); k.shape(0, -.4, .3, [[0, 3.3], [-.42, 2.4], [-.15, 2.55], [.08, 2.3], [.3, 2.6], [.42, 2.62]], .04, '#fffdf4'); for (let i = 0; i < 7; i++) { const t = i / 7; k.tube([[.12 + t * 1.75, 2.1 - t * 1.75, .33], [.3 + t * 1.75, 1.6 - t * 1.55, .33], [.32 + t * 1.8, 1.1 - t * 1.05, .33]], .022, INK, { fx: 1, rs: 5 }); } }, 0, s);
  /* a lighthouse, a mill and the red dashed way between them */
  on(4.5, -13.5, () => k.at(.25, 2.2, 0, 0, () => { for (let i = 0; i < 5; i++) k.cyl(0, i * .62, 0, .62 - i * .055, .565 - i * .055, .62, i % 2 ? '#fffdf4' : '#4f7fa8', { seg: 22 }); k.cyl(0, 3.1, 0, .52, .52, .1, INK); k.cyl(0, 3.2, 0, .27, .27, .55, '#ffdf7a', { fx: 1 }); k.cyl(0, 3.75, 0, .42, .03, .45, '#4f7fa8'); }));
  on(-5.6, -7.6, () => k.at(.2, 2.2, .1, .35, () => { k.cyl(0, 0, 0, .72, .5, 1.75, '#fbf3dc', { seg: 8 }); k.cyl(0, 1.75, 0, .62, .05, .7, '#c9695a', { seg: 8 }); k.box(0, 0, .62, .38, .72, .12, WOOD); k.at(0, 1.62, .62, 0, () => { for (let i = 0; i < 4; i++) k.at(0, 0, 0, 0, () => { k.box(0, 0, .02, .06, 1.7, .05, WOOD); k.box(.2, .45, .03, .34, 1.2, .03, '#fffdf4'); for (let j = 0; j < 4; j++) k.box(.2, .6 + j * .28, .05, .34, .03, .03, WOOD, { j: 0 }); }, 1, 0, .4 + i * PI / 2); k.ball(0, 0, .08, .1, BRASS); }); }));
  const way = new T.CatmullRomCurve3([[2.2, 4.6], [.6, 2.4], [-1.6, .6], [-1.5, -2.2], [.0, -6.6], [1.2, -9.5], [2.0, -11.6]].map(p => new T.Vector3(p[0], 0, p[1]))); for (let i = 0; i < 40; i += 2) { const a = way.getPointAt(i / 40), b = way.getPointAt((i + 1) / 40); k.at((a.x + b.x) / 2, y((a.x + b.x) / 2, (a.z + b.z) / 2) + .012, (a.z + b.z) / 2, Math.atan2(b.x - a.x, b.z - a.z), () => k.box(0, 0, 0, .13, .02, a.distanceTo(b) * .98, RED, { fx: 1 })); }
  /* compass rose, printed on the ground and half worn away */
  on(4.3, 4.2, () => { k.cyl(0, -.02, 0, 1.6, 1.75, .04, '#fbf3dc', { seg: 48 }); k.ring(0, .03, 0, 1.62, .025, INK, { rx: PI / 2, seg: 60, fx: 1 }); for (let i = 0; i < 8; i++) k.at(0, .02, 0, i * PI / 4, () => { const L = i % 2 ? .95 : 1.5, w = i % 2 ? .2 : .28; k.shape(0, 0, 0, [[0, 0], [w, w], [0, L]], .03, i % 2 ? '#7cc7c0' : '#33507a', { rx: -PI / 2 }); k.shape(0, 0, 0, [[0, 0], [0, L], [-w, w]], .03, '#fffdf4', { rx: -PI / 2 }); }); k.cyl(0, .03, 0, .17, .17, .05, BRASS); }, .35);
  cloud(k, 6, 12.5, -36, 1.05, 4); cloud(k, 16, 9.6, -36, .9, 6);
  }));
  /* the woods, which are only there while the label says so */
  const cold = S.is('wood'); H.trees = [0, 1].map(n => { const m = kept('trees' + n, 8 + n, k => { const R = S.rng(8 + n * 5), C = ['#5f9f80', '#7db486', '#4a8a7c', '#3f7f78', '#4f937f']; for (let i = 0; i < 30; i++) { const x = -9.6 + (i % 8) * 1.06 + (n ? .5 : 0) + R() * .5, z = -3.3 + Math.floor(i / 8) * .78 + (n ? .35 : 0) + R() * .3; if (z > -.7) continue; tree(k, x, y(x, z), z, .95 + R() * .45, R() < .5, C[Math.floor(R() * 5)]); } for (const [x, z] of n ? [[-9.7, .3], [-2.0, -.5], [-1.9, -2.4]] : [[-9.3, 1.6], [-1.5, -1.4], [-2.4, -3.2]]) tree(k, x, y(x, z), z, .9 + R() * .3, n, C[(n * 2 + 1) % 5]); }); m.visible = !cold; g.add(m); return m; });
  H.pile = kept('pile', 6, k => k.at(-2.35, y(-2.35, -1.5), -1.5, .25, () => { for (let r = 0; r < 4; r++) for (let i = 0; i < 5 - r; i++) { const x = (i - (4 - r) / 2) * .31, h = .15 + r * .26; k.cyl(x, h, 0, .15, .15, 1.25, '#a8744a', { rx: PI / 2, mid: true, seg: 14 }); k.cyl(x, h, .63, .125, .125, .02, '#efd3a2', { rx: PI / 2, mid: true, seg: 14 }); k.ring(x, h, .645, .07, .009, '#a8744a', { fx: 1, seg: 14, ts: 5 }); } })); H.pile.visible = cold; g.add(H.pile);
  const rod = () => { const k = new S.Kit(5); for (let i = 0; i < 6; i++) k.cyl(0, i * .3, 0, .045, .045, .3, i % 2 ? '#fffdf4' : RED, { seg: 12 }); k.cyl(0, 1.8, 0, .05, .01, .1, INK, { seg: 10 }); return k.mesh(S.mat({ fin: 1 })); };
  H.pole = rod(); H.pole.position.set(-3.05, y(-3.05, -1.15) - .03, -1.05); H.pole.rotation.z = -.22; H.pole.visible = cold && !S.is('gotpole'); g.add(H.pole);
  /* words */
  H.woods = S.letters('WOODS', 1.9, .34, '#f2c765', { wonk: .1, seed: 4 }); H.woods.position.set(-6.1, y(-6.1, -.2) - .05, -.2); H.woods.rotation.y = .16; g.add(H.woods); if (cold) H.woods.L[4].m.visible = false;
  const lab = H.label = new T.Group(); lab.position.set(6.4, y(6.75, 1.2), 1.1); lab.rotation.y = -.2; g.add(lab);
  const word = (t, x, yy, c, seed) => { const w = S.letters(t, .84, .2, c, { wonk: .1, seed }); w.position.set(x, yy, 0); lab.add(w); return w; };
  H.here = word('HERE', -1.35, .66, '#f2c765', 3); H.be = word('BE', .28, .66, '#f2c765', 7); H.some = word('SOMETHING', -.35, 0, '#e98a6f', 5); H.is = S.letters('S', .84, .2, '#f2c765', { seed: 2 }); H.is.position.set(.5, .66, .02); lab.add(H.is); H.I = rod(); H.I.scale.set(1.5, .36, 1.5); H.I.position.set(.06, .68, .1); lab.add(H.I);
  H.be.visible = !S.is('isdone'); H.is.visible = H.I.visible = S.is('isdone');
  return Object.assign(H, { sky: S.sky('#fbeac4', '#f0b79e', { lines: .55, far: 30 }), sun: [-.6, .72, .5], centre: [0, 1, -5], span: 17, near: 1, far: 110, floor: y, soft: 7, base: 0, draw: [[.2, .6, 3.6, 0, 62]], hole: [] });
};

/* ---------- the second sheet: a ridge that ought to be a bridge, and the edge of the blank ---------- */
sets.ridge = () => {
  const g = new T.Group(), H = { g }, land = '#e9d3c4', GAP = [.2, 3.9];
  const y = (x, z) => tri(z / 5.4 + .3) * .3 + (x < GAP[0] ? tri(x / 5 + .1) * .34 : x > GAP[1] ? .1 : 0);
  H.floor = (x, z) => x > GAP[0] - .5 && x < GAP[1] + .5 ? Math.max(y(GAP[0], z), y(GAP[1] + .01, z)) * .5 + .12 + Math.sin(S.clamp((x - GAP[0] + .5) / (GAP[1] - GAP[0] + 1)) * PI) * .62 : y(x, z);
  g.add(kept('ridge', 52, k => {
    const Z = []; for (let j = -8; j <= 4; j++) Z.push(5.4 * (j - .3) / 1); const zs = Z, L = [-27, -22, -17.5, -12.5, -8, -5.5, -3, -.5, GAP[0]], R = [GAP[1] + .01, 6, 9, 13, 18, 26];
    for (const X of [L, R]) sheetOf(k, land, X, zs, y);
    /* the sides of the gully, in layers, going down to nothing much */
    for (const [x, s] of [[GAP[0], -1], [GAP[1], 1]]) for (let i = 0; i < 5; i++) k.box(x + s * (.5 - i * .07), -.9 - i * .8, -14, 1, .86, 46, ['#cdb3b8', '#b49ab0', '#9a86a8', '#7f7499', '#655f86'][i], { j: .02 });
    k.box(2, -5, -14, 6, .2, 46, '#4a4a72', { j: 0 }); k.tube([[2, -4.6, 6], [1.6, -4.6, 0], [2.4, -4.6, -8], [1.9, -4.6, -20]], .32, '#7cc7c0', { fx: 1 });
    const on = (x, z, fn, ry = 0, s = 1) => k.at(x, y(x, z), z, ry, fn, s), hill = (x, z, r, n, seed, C, st = .42) => on(x, z, () => { for (let i = 0; i < n; i++) k.shape(i * .05, i * st - .3, 0, blob(r * (1 - i / (n + .35)), seed + (i >> 2), .82), st + (i ? 0 : .3), C[Math.min(i, C.length - 1)], { rx: -PI / 2, seg: 1 }); }), P = ['#d9c0d6', '#c3a9cc', '#a992bd', '#8f7fae', '#776f9f', '#fbf3dc'];
    hill(-7.2, -9, 4.2, 6, 4, P); hill(-14.5, -13, 5.4, 6, 8, P); hill(-3.2, -14.5, 3.6, 5, 11, P); hill(11, -14, 5.2, 6, 6, P); hill(-11.5, -3.6, 1.8, 3, 9, P, .3);
    for (const [x, z, s] of [[-10, -2.4, 1.1], [-9, -4.4, 1.3], [-5.4, -4.6, 1.2], [-2.0, -6, 1.1], [-6.2, -5.6, .9], [-12.4, .4, 1.2], [-1.2, -4.4, .9]]) tree(k, x, y(x, z), z, s, s > 1.15, k.pick(['#c9886f', '#d99f6a', '#b9756a']));
    /* Folding Lane as far as anyone has left it: one, two, three */
    [[5.6, -5.6, '#f3d9a4', '#6b5a86'], [8.4, -7.2, '#eab7a4', '#58708f'], [11.4, -6.2, '#f7ecd0', '#a5788a']].forEach(([x, z, wall, roof], i) => house(k, { x, y: y(x, z), z, ry: -.3 + i * .1, w: 2.1, d: 2.3, floors: 2, fh: 1.35, wall, roof, far: true, lit: .4, seed: i + 3, jet: .08 }));
    for (const [x, z, s, c] of [[-8, -24, 1.9, '#9a90b8'], [-1, -26, 2.3, '#857fae'], [7, -25, 2.0, '#a79cc0'], [-17, -24, 2.1, '#857fae'], [16, -24, 2.2, '#9a90b8']]) on(x, z, () => { k.shape(0, -.4, 0, [[-2.3, 0], [-1.2, 1.7], [-.8, 1.55], [0, 3.3], [.5, 2.5], [.9, 2.6], [2.4, 0]], .3, c); k.shape(0, -.4, .3, [[0, 3.3], [-.42, 2.4], [-.15, 2.55], [.08, 2.3], [.3, 2.6], [.42, 2.62]], .04, '#fffdf4'); for (let i = 0; i < 7; i++) { const t = i / 7; k.tube([[.12 + t * 1.75, 2.1 - t * 1.75, .33], [.3 + t * 1.75, 1.6 - t * 1.55, .33], [.32 + t * 1.8, 1.1 - t * 1.05, .33]], .022, INK, { fx: 1, rs: 5 }); } }, 0, s);
    /* curls of rubbing-out, and the place where a B stood */
    const Q = S.rng(4); for (let i = 0; i < 30; i++) { const x = -1.4 + Q() * 2.0 - (i % 3) * 1.4, z = 2.0 + Q() * 2.3; on(x, z, () => k.ring(0, .03, 0, .06 + Q() * .05, .018, k.pick(['#cfc9d6', '#b9b2c4', '#e2dce4']), { rx: 1.1 + Q(), ry: Q() * 6, arc: 3 + Q() * 2, seg: 14, ts: 5 }), Q() * 6); }
    on(-4.86, .35, () => { k.box(0, -.02, .15, .8, .035, .5, '#fffdf6', { fx: 1 }); }, .06);
    for (let i = 0; i < 9; i++) { const x = -9.4 + i * 1.05, z = 2.5 + Math.sin(i * .8) * .25; on(x, z, () => k.box(0, .012, 0, .62, .02, .13, RED, { fx: 1 }), Math.cos(i * .8) * -.2); } for (let i = 0; i < 3; i++) on(4.9 + i * 1.05, 2.4 - i * .12, () => k.box(0, .012, 0, .62, .02, .13, RED, { fx: 1 }), .1);
    cloud(k, -12, 11, -38, 1.2, 4); cloud(k, 4, 13.5, -40, 1.0, 6);
  }));
  const up = S.is('B');
  H.wall = kept('ridgewall', 13, k => { const C = ['#c3a9cc', '#b39bc3', '#a48eba', '#9582b1', '#8777a7', '#7a6d9d', '#6f6594']; for (let i = 0; i < 7; i++) { const w = 4.4 - i * .56, r = S.rng(i + 2), p = []; for (let j = 0; j <= 16; j++) p.push([-w / 2 - .12 + r() * .24, -16 + j * 1.4]); for (let j = 16; j >= 0; j--) p.push([w / 2 - .12 + r() * .24, -16 + j * 1.4]); k.shape(2.05, -.35 + i * .56, 0, p, .57, C[i], { rx: -PI / 2, seg: 1, s: [1, -1, 1] }); } }); H.wall.position.y = up ? -9 : 0; H.wall.visible = !up; g.add(H.wall);
  H.bridge = kept('bridge', 14, k => { const x0 = GAP[0] - .5, x1 = GAP[1] + .5, h = x => H.floor(x, 2.4), Wd = 1.9; for (let i = 0; i < 16; i++) { const x = lerp(x0, x1, (i + .5) / 16), a = Math.atan2(h(x + .1) - h(x - .1), .2); k.box(x, h(x) - .12, 2.4, (x1 - x0) / 16 + .02, .12, Wd, i % 2 ? '#d99f6a' : '#c98a5c', { rz: a, j: .012 }); } for (const s of [-1, 1]) { const z = 2.4 + s * (Wd / 2 - .06); k.tube(Array.from({ length: 9 }, (_, i) => { const x = lerp(x0, x1, i / 8); return [x, h(x) + .72, z]; }), .05, RED); k.tube(Array.from({ length: 9 }, (_, i) => { const x = lerp(x0, x1, i / 8); return [x, h(x) + .4, z]; }), .028, '#c98a5c'); for (let i = 0; i < 8; i++) { const x = lerp(x0 + .1, x1 - .1, i / 7); k.box(x, h(x) - .1, z, .09, .94, .09, RED, { j: .005 }); if (i % 7 === 0) k.ball(x, h(x) + .92, z, .09, BRASS); } k.tube(Array.from({ length: 9 }, (_, i) => { const x = lerp(x0 + .5, x1 - .5, i / 8), t = (i / 8 - .5) * 2; return [x, -.1 - t * t * 1.3, z]; }), .09, '#8a5a48'); } }); H.bridge.visible = up; g.add(H.bridge);
  H.word = S.letters('BRIDGE', 1.3, .3, '#f2c765', { wonk: .1, seed: 6 }); H.word.position.set(-2.9, y(-2.9, .3), .3); H.word.rotation.y = .06; g.add(H.word); H.word.L[0].m.visible = up;
  /* number four: there already, and blank until somebody draws it */
  const plot = H.plot = new T.Group(); plot.position.set(8.3, .1, -1.0); plot.rotation.y = -.34; plot.scale.setScalar(.8); const bk = kept('bakery', 12, k => bakery(k), { own: true }), M = H.ink = bk.material; M.uniforms.uFin.value = S.is('E') ? -3 : -2.56;   /* no more than ink until its name is right */
  plot.add(bk); H.sign = S.bakerySign(M); plot.add(H.sign); g.add(plot); if (!S.is('drawn')) H.sign.visible = false;
  return Object.assign(H, { sky: S.sky('#f3dcd2', '#a9a6d0', { lines: .8, far: 40 }), sun: [-.62, .66, .55], centre: [1, 1, -3], span: 14, near: 1, far: 110, soft: 3.4, base: 1, hole: [[12.6, 1.5, -.6, 6.4, -8], [25, 5, -16, 15.5, 12]] });
};
/* the same pieces, for the later chapters */
S.bits = { kept, window_, bricks, house, door, pot, lamp, cloud, blob, sheetOf, tri, fold, tree, GREEN, bakery };
}
