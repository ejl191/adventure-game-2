'use strict';
/* Places. Each returns { group, sky, look, cam, draw, hole, ... } for the page to show. */
{
const S = window.UM, T = THREE, PI = Math.PI, { lerp } = S;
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
    k.at(w * .24, y + rise * .35, -d * .16, 0, () => { k.box(0, 0, 0, .5, rise * .95 + .3, .5, o.stack || '#c98a72', { lean: .05 }); k.box(.05, rise * .95 + .3, 0, .62, .13, .62, o.stack || '#c98a72'); if (!o.far) for (const q of [-.13, .13]) k.cyl(.05 + q, rise * .95 + .43, 0, .09, .075, .26, '#d9a184', { seg: 12 }); });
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
  k.raw(P, N, I, '#fff8e2', new T.Matrix4()); for (const s of [-1, 1]) k.cyl(s * W * .5, 0, -.07, .028, .028, H * 1.06, '#f3e2b8', { mid: true, seg: 12 });
  const m = k.mesh(S.mat({ fin: 1, rest: 1, side: T.DoubleSide })); return m;
};

/* ---------- the town, with a bite out of it ---------- */
S.town = () => {
  const k = new S.Kit(12), g = new T.Group();
  /* street and steps */
  k.box(0, -.4, 1, 30, .4, 13, '#e6c9a0', { j: 0 });
  for (let i = 0; i < 150; i++) { const x = k.rnd(-9, 9), z = k.rnd(-3.6, 6.4), c = k.pick(['#dcb98e', '#efd6b0', '#d6b596']); for (let j = 0; j < 3; j++) if (k.r() < .8) k.cyl(x + (j % 2) * .33, -.02, z + (j > 1 ? .26 : 0), .17, .15, .045, c, { seg: 9, s: [1, 1, .74], ry: 0 }); }
  k.at(-.9, 0, -4.6, .06, () => { for (let i = 0; i < 13; i++) k.box(k.rnd(-.05, .05), i * .27 - .2, -i * .5, 3.1 - i * .03, .47, .62, '#c9b9c4', { top: '#f0dfc4', j: .03 }); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) k.box(s * 1.75, i * .54 - .3, -i * 1, .34, 1.35, 1.02, '#a89db4', { j: .03, v: .05 }); });
  for (const [x0, x1, h] of [[-10, -2.75, 1.55], [.95, 9, 1.72]]) { const w = x1 - x0; k.box((x0 + x1) / 2, -.2, -6.4, w, h + .2, 1.6, '#b9adc2', { j: .01 }); k.box((x0 + x1) / 2, h, -6.4, w + .1, .14, 1.8, '#f0dfc4', { j: .01 }); bricks(k, (x0 + x1) / 2, .2, -5.6, w * .9, h - .6, 9, '#b9adc2'); }
  /* close houses */
  house(k, { x: -6.1, z: -1.7, ry: .42, w: 3.9, d: 4, floors: 3, wall: '#f2c765', roof: '#3f6d8f', beams: '#7a4a45', shut: '#2f8079', flower: '#f08a8a', door: true, seed: 2, wins: 2, lit: .25 });
  k.at(-6.1, 0, -1.7, .42, () => { door(k, -.85, 2.03, 0, '#2f8079'); window_(k, .85, .72, 2, 1.15, 1.0, { lit: true }); for (let i = 0; i < 6; i++) k.box(.85 + (i - 2.5) * .27, 1.93, 2.42, .272, .07, .95, i % 2 ? CREAM : '#e58a6a', { rx: .42, j: .004 }); k.box(0, 2.32, 2.4, 2.7, .52, .1, '#33507a'); k.word(0, 2.42, 2.45, 'POST', .46, .04, BRASS, { fx: 1 }); });
  house(k, { x: -3.9, z: -7.4, y: 1.3, ry: .2, w: 2.7, d: 3, floors: 3, fh: 1.9, wall: '#e79a86', roof: '#58708f', shut: '#f3e3c0', seed: 3, wins: 2, lit: .3 });
  house(k, { x: 5.9, z: -1.9, ry: -.42, w: 3.9, d: 3.9, floors: 3, wall: '#8fbcae', roof: '#b85a4e', beams: '#54486a', shut: '#e9a24c', flower: '#fbf3dc', door: true, seed: 4, wins: 2, lit: .2 });
  k.at(5.9, 0, -1.9, -.42, () => { door(k, .8, 1.98, 0, '#c96f4a'); window_(k, -.85, .72, 1.95, 1.0, 1.0, { shut: '#e9a24c' }); });
  house(k, { x: 2.7, z: -7.6, y: 1.5, ry: -.16, w: 2.6, d: 3, floors: 2, fh: 1.95, wall: '#f5e3bb', roof: '#6b5a86', shut: '#5f8f8a', beams: '#6b5a86', seed: 5, wins: 2, lit: .3 });
  /* hill town behind */
  const far = [[-9.5, 2.4, -14, '#cfdcc8', '#7b8fb0'], [-6.4, 3.6, -15, '#f3d9a4', '#8a7fa8'], [-3.2, 4.6, -15.5, '#eab7a4', '#6f8fae'], [-.2, 5.3, -16, '#f7ecd0', '#a5788a'], [2.7, 4.7, -15.2, '#bcd3cc', '#7b8fb0'], [5.6, 3.8, -15, '#f3d9a4', '#a5788a'], [8.8, 2.8, -14.4, '#eab7a4', '#6f8fae'], [-4.9, 7, -21, '#f7ecd0', '#8a7fa8'], [-1.8, 7.9, -21.6, '#cfdcc8', '#a5788a'], [4.2, 7.3, -21, '#eab7a4', '#7b8fb0'], [7.2, 6, -20.5, '#f7ecd0', '#8a7fa8']];
  far.forEach(([x, y, z, wall, roof], i) => house(k, { x, y, z, ry: k.rnd(-.35, .35), w: k.rnd(2.1, 2.7), d: 2.6, floors: 2, fh: 1.5, wall, roof, far: true, lit: .3, seed: i, jet: .1 }));
  k.ball(-.5, -3, -21, 13, '#a9c7a0', { s: [1.35, .85, .75], seg: 40, hs: 24 }); k.ball(-17, -5, -30, 14, '#b7d0bd', { s: [1.2, .9, .6], seg: 34 }); k.ball(17, -5, -31, 15, '#b7d0bd', { s: [1.2, .9, .6], seg: 34 });
  for (let i = 0; i < 26; i++) { const x = k.rnd(-11, 11), a = k.r(); k.one(() => { k.ball(x, 2.1 + (1 - Math.abs(x) / 12) * 3.4 + a * 1.3, -13 - a * 3, .55 + a * .3, '#7fae8b', { seg: 12, hs: 9 }); k.ball(x + .5, 1.9 + (1 - Math.abs(x) / 12) * 3.4 + a * 1.3, -12.8 - a * 3, .42, '#7fae8b', { seg: 12, hs: 9 }); }); }
  k.at(1.4, 7.6, -20, .1, () => { k.box(0, 0, 0, 1.9, 6.2, 1.9, '#f0d9b0', { taper: .9 }); k.box(0, 6.2, 0, 2.15, .3, 2.15, '#8a7fa8'); k.cyl(0, 5.2, .92, .62, .62, .12, CREAM, { rx: PI / 2, mid: true, seg: 26 }); k.box(0, 5.2, 1.02, .06, .46, .03, INK, { fx: 1 }); k.box(.13, 5.17, 1.02, .3, .06, .03, INK, { fx: 1 }); k.cyl(0, 6.5, 0, 1.45, .06, 2.7, '#4f6f95', { seg: 8 }); k.ball(0, 9.3, 0, .15, BRASS); });
  /* street furniture */
  lamp(k, -2.75, -.2); pot(k, -4.35, 0, .95, 1.1, '#f08a8a'); pot(k, -7.1, 0, 2.15, 1.35, '#fbf3dc'); pot(k, 4.05, 0, .55, 1, '#f0b04a');
  k.at(-3.25, 0, 2.3, .35, () => { k.box(0, 0, 0, .8, .62, .66, '#c08a5c'); for (const q of [-.3, .3]) k.box(q, 0, .34, .1, .62, .04, '#a8744a'); k.box(.05, .62, -.02, .62, .44, .52, '#d29d6c', { ry: .2 }); k.box(0, .05, .35, .55, .1, .03, '#a8744a'); k.box(.08, 1.06, 0, .36, .2, .3, CREAM, { ry: -.3 }); k.tube([[-.1, 1.15, .17], [.08, 1.27, .0], [.24, 1.15, -.16]], .012, '#c25a4a'); });
  const A = [-4.3, 4.9, .4], B = [3.9, 5.1, .2]; k.rope(A, B, .75, .014, INK); for (let i = 1; i < 12; i++) { const t = i / 12, x = lerp(A[0], B[0], t), y = lerp(A[1], B[1], t) - Math.sin(t * PI) * .75, c = k.pick(['#f0a08a', '#fbf3dc', '#6fb0a8', '#f2c765']); k.shape(x - .18, y, lerp(.4, .2, t), [[0, 0], [.36, 0], [.18, -.42]], .015, c, { ry: k.rnd(-.4, .4) }); }
  cloud(k, -10, 17.5, -46, 1.5, 3); cloud(k, 11, 21, -48, 1.9, 5); cloud(k, 1, 25, -50, 1.1, 8);
  g.add(k.mesh());
  const h = S.hattie(S.look), q = S.quibbleA(); h.o.position.set(.95, 0, 3.9); h.o.rotation.y = .74; h.o.scale.setScalar(1.12); q.o.position.set(-.45, 0, 4.0); q.o.rotation.y = .22; q.o.scale.setScalar(1.35); g.add(h.o, q.o);
  return { id: 'town', group: g, sky: S.sky('#d9ece6', '#8fc7d2'), sun: [-.34, .74, .68], centre: [0, 2, -3], span: 13, cam: { at: [.1, 2.12, 0], from: [-.4, 2.4, 12.6], fov: 33, near: 1, far: 100, swing: .3 }, soft: 4.4, base: 1, draw: [], hole: [[9.7, 3.4, 1.4, 12, -6], [17, 10, -20, 30, -8]], h, q, pose: 'map', mood: 'worried', tint: '#ffffff' };
};

/* ---------- inside the map ---------- */
const tri = x => Math.abs(((x % 2) + 2) % 2 - 1), fold = (x, z) => (x > 4.2 ? 0 : x > -2.3 ? (4.2 - x) / 6.5 * .5 : tri(x / 6.5 + .35) * .5) + tri(z / 6 + .2) * .38;
const blob = (r, seed, sq = 1) => { const q = S.rng(seed), a = q() * 6, b = q() * 6, p = []; for (let i = 0; i < 44; i++) { const t = i / 44 * PI * 2, R = r * (1 + .11 * Math.sin(t * 2 + a) + .07 * Math.sin(t * 3 + b) + .03 * Math.sin(t * 5 + a * b)); p.push([Math.cos(t) * R, Math.sin(t) * R * sq]); } return p; };
S.map = () => {
  const k = new S.Kit(31), g = new T.Group(), land = '#f6dfa9';
  /* a sheet folded and never quite flattened */
  const X = [], Z = []; for (let i = -5; i <= 5; i++) X.push((i - .35) * 6.5); for (let i = -7; i <= 2; i++) Z.push((i - .2) * 6);
  for (let i = 0; i < X.length - 1; i++) for (let j = 0; j < Z.length - 1; j++) { const p = [[X[i], Z[j]], [X[i + 1], Z[j]], [X[i + 1], Z[j + 1]], [X[i], Z[j + 1]]].map(([x, z]) => new T.Vector3(x, fold(x, z), z)), n = p[3].clone().sub(p[0]).cross(p[1].clone().sub(p[0])).normalize(), P = [], N = []; p.forEach(v => { P.push(v.x, v.y, v.z); N.push(n.x, n.y, n.z); }); k.raw(P, N, [0, 2, 1, 0, 3, 2], land, new T.Matrix4()); }
  const y = fold, on = (x, z, fn, ry = 0, s = 1) => k.at(x, y(x, z), z, ry, fn, s);
  /* hills made of their own contour lines */
  const hill = (x, z, r, n, seed, C, step = .42) => on(x, z, () => { for (let i = 0; i < n; i++) k.shape(i * .05, i * step - .3, 0, blob(r * (1 - i / (n + .35)), seed + (i >> 2), .82), step + (i ? 0 : .3), C[Math.min(i, C.length - 1)], { rx: -PI / 2, seg: 1 }); });
  const G = ['#cfd98f', '#b3cc84', '#93bb80', '#74a87e', '#5f9680', '#fbf3dc'];
  hill(-5.6, -7.5, 4.6, 6, 3, G); hill(4.6, -13.5, 5.2, 6, 9, G); hill(-11, -16, 5, 5, 5, G); hill(1.2, -4.4, 1.7, 3, 14, G, .3);
  /* sea, with the waves a mapmaker draws */
  k.shape(13.4, .0, -7, blob(8.2, 22, 1.1), .5, '#58b3b3', { rx: -PI / 2, seg: 1 }); k.shape(13.4, .04, -7, blob(7.6, 22, 1.1), .5, '#7cc7c0', { rx: -PI / 2, seg: 1 });
  for (let i = 0; i < 26; i++) { const x = k.rnd(7, 17), z = k.rnd(-15, 1); if (Math.hypot((x - 13.4) / 6.4, (z + 7) / 7) > 1) continue; k.tube([[x - .5, .56, z], [x - .25, .69, z], [x, .56, z], [x + .25, .69, z], [x + .5, .56, z]], .03, '#1f6d7a', { fx: 1, rs: 5 }); }
  /* something in the sea */
  k.at(8.7, .4, -6.2, -.45, () => { const c = '#6f86b8', b = '#f2c765'; k.lock([[-1.1, -.3, 0], [-1.05, .9, 0], [-.85, 1.75, .05], [-.35, 1.98, .1]], .33, .26, c, { seg: 26, rs: 16 }); k.ball(-.22, 1.98, .12, .36, c, { s: [1.3, .82, .92] }); k.ball(.16, 1.88, .14, .22, c, { s: [1.25, .75, 1] }); for (const s of [-1, 1]) { k.ball(-.3, 2.24, .12 + s * .2, .1, '#fffdf4', { fx: 1 }); k.ball(-.24, 2.25, .14 + s * .22, .045, INK, { fx: 1 }); k.lock([[-.55, 2.2, .1 + s * .16], [-.75, 2.5, .1 + s * .2]], .05, .015, b); } for (let i = 0; i < 5; i++) k.shape(-1.42 + i * .1, .35 + i * .38, -.03, [[0, 0], [-.3, .22], [.04, .32]], .06, b); for (const [x, r] of [[.75, .62], [2.35, .46]]) { k.ring(x, -.12, 0, r, .24 * r / .55, c, { seg: 36, ts: 14, arc: PI }); k.shape(x - .14, r + .02, -.03, [[0, 0], [.14, .32], [.3, 0]], .06, b); } k.lock([[3.4, -.2, 0], [3.5, .45, 0], [3.8, .8, 0]], .15, .04, c); k.shape(3.8, .7, -.03, [[0, 0], [-.16, .4], [.1, .28], [.42, .36], [.16, 0]], .06, b); }, .92);
  /* woods, spelled out */
  const lolly = (x, z, s) => on(x, z, () => { k.cyl(0, 0, 0, .09, .07, .7, WOOD, { seg: 10 }); k.ball(0, 1.12, 0, .56, k.pick(['#5f9f80', '#7db486', '#4a8a7c']), { s: [1, 1.08, 1] }); }, 0, s), fir = (x, z, s) => on(x, z, () => { const c = k.pick(['#3f7f78', '#4f937f', '#5f9f80']); k.cyl(0, 0, 0, .09, .08, .4, WOOD, { seg: 10 }); for (let i = 0; i < 3; i++) k.cyl(0, .32 + i * .46, 0, .56 - i * .14, .06, .72, c, { seg: 16 }); }, 0, s);
  const R = S.rng(8); for (let i = 0; i < 30; i++) { const x = -11 + R() * 8.2, z = -3.2 + R() * 5.6; if (z > -.95 && x > -9.4 && x < -3.1) continue; if (x > -3.6 && z > -1) continue; (R() < .5 ? lolly : fir)(x, z, .75 + R() * .5); }
  on(-6.1, -.2, () => k.word(0, -.05, 0, 'WOODS', 1.95, .34, '#f2c765', { wonk: .1 }), .24);
  on(6.75, 1.2, () => k.word(-.5, .62, 0, 'HERE BE', .8, .2, '#f2c765', { wonk: .1 }), -.2); on(6.75, 1.25, () => k.word(0, .0, 0, 'SOMETHING', .8, .2, '#e98a6f', { wonk: .12 }), -.2);
  /* little marks: tufts of grass, a village, ploughed fields */
  for (let i = 0; i < 46; i++) { const x = k.rnd(-13, 8), z = k.rnd(-15, 6); if (Math.hypot(x + .3, z - 3.4) < 1.6 || (x > 2 && z > 3)) continue; on(x, z, () => { for (const a of [-.14, 0, .14]) k.tube([[a * .5, 0, 0], [a, .13, 0], [a * 1.7, .22 - Math.abs(a) * .3, 0]], .016, '#4a7a5c', { fx: 1, rs: 5, seg: 4 }); }); }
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
  /* a sun with opinions */
  k.at(-6.4, 10.2, -33, 0, () => { k.cyl(0, 0, 0, 2.3, 2.3, .3, '#f7c948', { rx: PI / 2, mid: true, seg: 44, fx: 1 }); for (let i = 0; i < 16; i++) k.at(0, 0, -.1, 0, () => { if (i % 2) k.shape(0, 0, 0, [[-.3, 2.5], [0, 4.1], [.3, 2.5]], .1, '#f7c948', { fx: 1 }); else k.tube([[0, 2.55, 0], [.18, 2.95, 0], [-.14, 3.3, 0], [.1, 3.7, 0]], .09, '#ef9f4a', { fx: 1 }); }, 1, 0, i * PI / 8); for (const s of [-1, 1]) { k.tube([[s * .4, .35, .2], [s * .75, .2, .2], [s * 1.1, .4, .2]], .06, INK, { fx: 1 }); k.ball(s * 1.25, -.35, .1, .38, '#ef9f4a', { s: [1, .8, .3], fx: 1 }); } k.tube([[-.05, .3, .2], [.22, -.35, .22], [-.08, -.42, .2]], .05, INK, { fx: 1 }); k.tube([[-.55, -.95, .2], [0, -1.12, .2], [.6, -.85, .2]], .06, INK, { fx: 1 }); });
  cloud(k, 6, 12.5, -36, 1.05, 4); cloud(k, 16, 9.6, -36, .9, 6);
  g.add(k.mesh());
  const h = S.hattie(S.look), q = S.quibbleA(); h.o.position.set(-.3, y(-.3, 4.5), 4.5); h.o.rotation.y = .5; h.o.scale.setScalar(1.12); q.o.position.set(1.15, y(1.15, 5.1), 5.1); q.o.rotation.y = -.2; q.o.scale.setScalar(1.4); g.add(h.o, q.o);
  return { id: 'map', group: g, sky: S.sky('#fbeac4', '#f0b79e', { lines: .55, far: 30 }), sun: [-.6, .72, .5], centre: [0, 1, -5], span: 17, cam: { at: [.7, 2.0, -3], from: [.9, 4.3, 13.4], fov: 35, near: 1, far: 110, swing: .3 }, soft: 7, base: 0, draw: [[.2, .6, 3.6, 9.5]], full: 46, hole: [], h, q, pose: 'point', mood: 'pleased', tint: '#ffffff' };
};

/* ---------- a plain stage for looking at the cast ---------- */
const stage = (k, floor) => { k.cyl(0, -.5, 0, 26, 26, .5, floor, { seg: 60 }); };
S.portrait = () => {
  const k = new S.Kit(2), g = new T.Group(); stage(k, '#f2c765'); k.cyl(0, 0, 0, 1.0, 1.0, .1, '#fbf3dc', { seg: 48 }); g.add(k.mesh(S.mat({ fin: 1 })));
  const h = S.hattie(S.look); h.o.position.y = .1; g.add(h.o);
  return { id: 'hattie', group: g, sky: S.sky('#f2c765', '#f2c765', { lines: 0, fin: 1 }), sun: [-.6, .7, .62], centre: [0, .6, 0], span: 3, cam: { at: [0, 1.0, 0], from: [0, 1.3, 6.4], fov: 22, near: .5, far: 95, swing: PI }, soft: 1, base: 1, draw: [], hole: [], h, pose: 'stand', mood: 'easy', spin: h.o };
};
S.creatures = () => {
  const k = new S.Kit(2), g = new T.Group(), Q = []; stage(k, '#7cc7c0');
  [[-1.15, S.quibbleA, 'A'], [0, S.quibbleB, 'B'], [1.15, S.quibbleC, 'C']].forEach(([x, f, l]) => { k.at(x, 0, 0, 0, () => { k.box(0, 0, 0, .74, .34, .6, '#fbf3dc', { j: .006 }); k.word(0, .06, .3, l, .3, .012, INK, { fx: 1 }); }); const q = f(); q.o.position.set(x, .34, 0); q.o.scale.setScalar(1.12); g.add(q.o); Q.push(q); });
  g.add(k.mesh(S.mat({ fin: 1 })));
  return { id: 'quibble', group: g, sky: S.sky('#7cc7c0', '#7cc7c0', { lines: 0, fin: 1 }), sun: [-.6, .7, .62], centre: [0, .5, 0], span: 3, cam: { at: [0, .66, 0], from: [0, 1.05, 5.4], fov: 22, near: .5, far: 95, swing: .5, wide: 3.16 }, soft: 1, base: 1, draw: [], hole: [], Q, mood: 'easy' };
};
}
