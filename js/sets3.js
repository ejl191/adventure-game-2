'use strict';
/* Places for chapter three: the back of the map, where she did her rough work, and the studio in the corner of it. */
{
const S = window.UM, T = THREE, PI = Math.PI, sets = S.sets, { kept, blob, sheetOf, tri } = S.bits;
const RED = '#e5452f', INK = '#1b1a2c', BRASS = '#f3c84b', WOOD = '#8a5a48', CREAM = '#fbf3dc', PINE = '#c98a5c', KRAFT = '#dfc297';
/* a crossing-out: a stroke of ink that goes back and forth over something, w wide and h high */
const strike = S.strike = (k, x, y, z, w, h, n = 1, c = INK, r = .05) => { const q = [], m = n * 2; if (n < 1.5) { k.tube([[x - w / 2, y + h / 2, z], [x - w * .12, y + h * .1, z + .03], [x + w / 2, y - h / 2, z]].map(p => p.map((v, i) => i < 2 ? v + k.rnd(-.05, .05) * w * .3 : v)), r, c, { fx: 1, seg: 12 }); k.tube([[x + w / 2, y + h * .46, z + .02], [x + w * .05, y - h * .02, z + .05], [x - w * .46, y - h * .5, z + .02]], r * .9, c, { fx: 1, seg: 12 }); return; } for (let i = 0; i <= m; i++) q.push([x + (i % 2 ? 1 : -1) * w / 2 * k.rnd(.86, 1.06), y + h / 2 - h * i / m + k.rnd(-.02, .02), z + (i % 2) * .01]); k.tube(q, r, c, { fx: 1, seg: m * 5, rs: 6 }); };
/* a piece of paper with writing on it */
const page = S.pageOf = (k, x, y, z, w, h, o = {}) => k.at(x, y, z, o.ry || 0, () => { k.box(0, 0, 0, w, h, .02, o.c || '#fffaf0', { j: .003 }); const n = o.n || Math.floor(h / .11); for (let i = 1; i < n; i++) k.box(-w * .06 * (i % 3), h - i * h / n, .014, w * (.62 + (i * 37 % 20) / 100), .014, .006, INK, { fx: 1, j: 0 }); }, 1, o.rx || 0, o.rz || 0);

/* ---------- the back of the map ---------- */
sets.rough = () => {
  const g = new T.Group(), H = { g }, y = (x, z) => tri(x / 6.5 + .5) * .34 + tri(z / 6 + .1) * .22; H.floor = y;
  const marks = [], X_ = (k, ...a) => marks.push([k.top.clone(), a]);
  const base = kept('rough', 91, k => {
    const X = [], Z = []; for (let i = -5; i <= 5; i++) X.push((i - .5) * 6.5); for (const z of [-24.6, -18.6, -12.6, -6.6, -.6, 5.4, 11.4]) Z.push(z); sheetOf(k, KRAFT, X, Z, y); const O = (x, z) => [x, y(x, z), z];
    /* a mountain with too many tops */
    k.at(-1.5, .2, -15, 0, () => { k.shape(0, 0, 0, [[-7, 0], [-4.6, 4.4], [-3.6, 3.4], [-1.6, 6.8], [-.6, 5.2], [.8, 8], [2.4, 4.8], [3.4, 6], [6.6, 0]], .5, KRAFT, { seg: 1 }); k.shape(.8, 8, .02, [[0, 0], [-.7, -1.5], [-.2, -1.2], [.2, -1.7], [.5, -1.2], [.8, -1.5]], .52, KRAFT, { seg: 1 }); X_(k, 0, 3.6, .7, 10, 6, 1, INK, .13); });
    /* a lighthouse, the wrong way up */
    k.at(-10.6, .1, -6.2, .1, () => { k.cyl(0, 0, 0, .3, .3, .5, KRAFT); k.cyl(0, .5, 0, .62, .62, .12, KRAFT); for (let i = 0; i < 4; i++) k.cyl(0, .62 + i, 0, .55 + i * .12, .67 + i * .12, 1, KRAFT); k.box(0, 4.62, 0, 2.6, .3, 1.5, KRAFT); X_(k, 0, 2.6, 1.05, 2.8, 3.4, 1, INK, .075); });
    /* a bridge that gave up */
    k.at(9.6, .2, -9.5, -.1, () => { for (let i = 0; i < 6; i++) k.box(-2.8 + i * .75, .9 + Math.sin(i / 5 * PI * .55) * 1.5, 0, .8, .22, 1.3, KRAFT, { rz: .5 - i * .1 }); for (const x of [-2.6, -1.3, 0, .9]) k.box(x, 0, 0, .3, 1.2 + (x + 2.6) * .36, 1.0, KRAFT); X_(k, -.6, 1.7, 1.0, 4.4, 2.6, 1, INK, .085); });
    /* trees, square */
    for (const [x, z, s] of [[-7.6, -5.6, 1.2], [-6.2, -7.2, 1], [6.8, -6.6, 1.1], [12.4, -5.2, 1.3], [-13.4, -4, 1.2]]) k.at(x, y(x, z), z, x, () => { k.cyl(0, 0, 0, .1, .08, .7, KRAFT, { seg: 10 }); k.box(0, .7, 0, 1, 1, 1, KRAFT, { j: .03 }); }, s); X_(k, -7.6, 1.55, -4.8, 1.5, 1.6, 3, INK, .06); X_(k, 6.8, 1.5, -5.8, 1.4, 1.5, 3, INK, .06);
    /* sums, and lines of rough writing */
    for (let j = 0; j < 7; j++) { const z = 3.0 + (j % 4) * .42, x0 = -9.5 + (j >> 2) * 13; for (let i = 0; i < 9 - j % 3; i++) { const x = x0 + i * .52 + (j % 2) * .1, a = O(x, z); k.tube([[-.18, 0], [-.1, .06], [-.02, -.04], [.08, .07], [.16, -.02], [.2, .03]].map(([u, v]) => [a[0] + u, y(a[0] + u, z - v) + .012, z - v]), .014, INK, { fx: 1, seg: 9, rs: 4 }); } }
    /* a ring where she put her tea, and the sneeze */
    k.ring(8.0, y(8, 1.5) + .02, 1.5, .82, .05, '#a8744a', { rx: PI / 2, ts: 5, seg: 50, arc: 5.7, fx: 1 }); k.ring(8.0, y(8, 1.5) + .015, 1.5, .73, .018, '#a8744a', { rx: PI / 2, ts: 4, seg: 50, fx: 1 });
    { const R = S.rng(31), p = Array.from({ length: 40 }, (_, i) => { const a = i / 40 * PI * 2, q = .55 * (1 + (i % 5 ? .1 : .6) * R()); return [Math.cos(a) * q, Math.sin(a) * q * .8]; }); k.shape(-9.6, y(-9.6, 1) + .01, 1, p, .02, INK, { rx: -PI / 2, fx: 1, seg: 1 }); for (let i = 0; i < 16; i++) { const a = R() * 6, r = .8 + R() * 1.0, q = O(-9.6 + Math.cos(a) * r, 1 + Math.sin(a) * r * .7); k.cyl(...q, .03 + R() * .06, .03 + R() * .06, .015, INK, { fx: 1, seg: 10 }); } }
    /* the turned-up corner that the door is in */
    k.at(3.6, 0, -3.1, -.06, () => { const c = '#cfae80'; k.shape(0, 0, -.3, [[-3.4, 0], [-3.1, 2.6], [-2.2, 3.7], [.2, 4.3], [2.6, 3.9], [3.9, 2.4], [4.3, 0]], .3, c, { seg: 1 }); k.lock([[-3.1, 2.6, -.1], [-2.2, 3.72, -.1], [.2, 4.32, -.1], [2.6, 3.92, -.1], [3.9, 2.42, -.1]], .16, .12, KRAFT, { seg: 24 }); k.box(0, 2.44, .03, 1.95, .1, .16, PINE); k.at(-2.3, 1.1, .02, 0, () => { for (let i = 0; i < 3; i++) k.tube([[-.4, .3 - i * .22, 0], [-.2, .36 - i * .22, 0], [0, .27 - i * .22, 0], [.25, .34 - i * .22, 0], [.4, .28 - i * .22, 0]], .016, INK, { fx: 1 }); }); });
    /* a page of notes to herself, pegged to a stick */
    k.at(8.6, y(8.6, -1.2), -1.2, -.2, () => { k.cyl(0, 0, -.04, .05, .04, 2.1, WOOD, { seg: 10 }); });
  }); g.add(base);
  base.userData.marks = base.userData.marks || marks; g.add(kept('roughx', 94, k => { for (const [m, a] of base.userData.marks) { k.st.push(m); strike(k, ...a); k.st.pop(); } }, { fin: 1 }));
  g.add(kept('roughcol', 92, k => { k.at(8.6, y(8.6, -1.2), -1.2, -.2, () => { page(k, 0, .75, .03, 1.15, 1.3, { rz: .04, n: 8 }); for (let i = 0; i < 4; i++) k.box(-.04, 1.0 + i * .162, .062, .8, .018, .008, RED, { fx: 1, rz: .05, j: 0 }); k.box(0, 1.98, .04, .1, .16, .08, BRASS); }); }, { fin: 1 }));
  const word = (t, size, x, yy, z, ry, c, seed) => { const w = S.letters(t, size, size * .18, c, { wonk: .1, seed, mat: S.mat({ fin: 1, side: T.DoubleSide }) }); w.position.set(x, yy, z); w.rotation.y = ry; g.add(w); return w; };
  /* a drift of SNOW, with somebody under it */
  H.drift = kept('drift', 93, k => k.one(() => { const W = '#fffdf8'; k.ball(0, .2, 0, 1.5, W, { s: [1.75, 1.5, .8], seg: 34, hs: 22 }); k.ball(-1.9, .1, .3, .9, W, { s: [1.3, .9, .9] }); k.ball(1.9, .1, .35, 1.0, W, { s: [1.2, .85, .9] }); k.ball(-.4, .1, .9, .9, W, { s: [1.7, .6, .8] }); k.ball(.9, 1.7, -.2, .9, W, { s: [1.1, 1, .7] }); }), { fin: 1, side: T.DoubleSide }); H.drift.position.set(3.5, y(3.5, -2), -2.05); H.drift.visible = !S.is('sow'); g.add(H.drift);
  H.snow = word('SNOW', 1.15, -.35, y(-.35, -.6) - .03, -.6, .06, '#7fa6c9', 6); H.snow.L[1].m.visible = !S.is('sow');
  /* SMUG */
  H.smug = word('SMUG', 1.0, -7.55, y(-7.5, -.5) - .03, -.5, .16, '#e98a6f', 9); H.N = S.letters('N', 1.0, .18, '#7fa6c9', { seed: 5, mat: S.mat({ fin: 1, side: T.DoubleSide }) }); H.N.position.copy(H.smug.position); H.N.rotation.y = .16; H.N.L[0].m.position.x = H.N.L[0].x = H.smug.L[1].x; g.add(H.N); H.N.visible = S.is('snug'); H.smug.L[1].m.visible = !S.is('snug');
  /* a door for somebody extremely narrow */
  H.thin = word('THIN', .62, 3.6, 2.56, -2.95, -.06, '#f2c765', 4); if (S.is('Toff')) H.thin.L[0].m.visible = false; if (S.is('Hoff')) H.thin.L[1].m.visible = false;
  const door = (id, c, c2, tin) => kept(id, 5, k => { k.box(0, 0, 0, 1.36, 2.36, .1, c2, { j: .004 }); k.box(0, .04, .03, 1.14, 2.2, .1, c, { j: .004 }); if (tin) for (const x of [-.45, .45]) for (let i = 0; i < 6; i++) k.ball(x, .2 + i * .38, .085, .035, '#d9dde6'); else for (const u of [.25, 1.25]) for (const x of [-.27, .27]) k.box(x, u, .085, .4, .74, .02, '#c8453a', { j: .003 }); k.ball(.42, 1.08, .12, .06, BRASS); }, { fin: 1 });
  H.door = new T.Group(); H.door.position.set(3.6, .02 + y(3.6, -2.9), -3.0); H.door.rotation.y = -.06; H.red = door('rdoor', RED, WOOD); H.tin = door('tdoor', '#a9b2c4', '#6d7488', 1); H.door.add(H.red, H.tin); g.add(H.door); H.wide = S.is('in') ? 1 : .13; H.door.scale.x = H.wide;
  H.tick = () => { const t = S.is('Hoff') && !S.is('Toff'); H.tin.visible = t; H.red.visible = !t; };
  return Object.assign(H, { paper: '#e3c89e', sky: S.sky('#e3c89e', '#e3c89e', { lines: 0, far: 34 }), sun: [-.46, .76, .52], centre: [0, 1, -3], span: 15, near: 1, far: 110, soft: 5, base: .62, hole: [], draw: [] });
};

/* ---------- the studio, where it is very quiet and very clean ---------- */
sets.studio = () => {
  const g = new T.Group(), H = { g }, WALL = '#efe0c4', DARK = '#7a5a55', WHITE = '#fffdf8';
  g.add(kept('studio', 95, k => {
    for (let i = 0; i < 15; i++) k.box(-6.3 + i * .9, -.12, .6, .89, .12, 8.6, i % 2 ? '#c9a07a' : '#d0a884', { j: .004 }); k.box(0, 0, -3.5, 13, 5.4, .3, WALL, { j: 0 }); for (const s of [-1, 1]) k.box(s * 6.3, 0, -.4, .3, 5.4, 6.6, '#e3cfae', { ry: s * .12, j: 0 }); k.box(0, 0, -3.3, 13, .2, .1, DARK, { j: 0 }); for (let i = 0; i < 5; i++) k.box(-5 + i * 2.5, 4.5, -.2, .22, .3, 6.8, DARK, { j: .02 });
    /* the clean end. It has been wiped so hard there is no wall left, only paper */
    k.shape(1.0, .2, -3.34, [[0, 0], [-.3, 1.2], [.1, 2.2], [-.25, 3.4], [.2, 5.0], [5.4, 5.0], [5.4, 0]], .03, WHITE, { fx: 1, seg: 1 });
    /* a skylight with nothing much in it */
    k.box(-2.6, 3.35, -3.32, 1.9, 1.15, .08, DARK, { j: .004 }); k.box(-2.6, 3.42, -3.28, 1.74, 1.0, .06, '#dbe9ea', { fx: 1, j: 0 }); k.box(-2.6, 3.42, -3.24, .06, 1.0, .06, DARK, { j: 0 }); k.box(-2.6, 3.9, -3.24, 1.74, .05, .06, DARK, { j: 0 });
    /* a desk with everything lined up on it */
    k.box(-3.9, .86, -2.0, 2.7, .1, 1.05, PINE, { j: .004 }); for (const [x, z] of [[-5.1, -2.4], [-2.7, -2.4], [-5.1, -1.6], [-2.7, -1.6]]) k.box(x, 0, z, .11, .88, .11, WOOD, { j: .004 }); k.box(-3.9, .66, -1.5, 2.3, .2, .04, WOOD, { j: .003 });
    for (let i = 0; i < 6; i++) k.at(-4.95 + i * .17, .96, -1.75, 0, () => { k.cyl(0, .025, 0, .025, .025, .62, ['#f3c84b', '#e98a6f', '#5f9a72', '#4a6b96', '#7a5ab0', '#f3c84b'][i], { rx: PI / 2, mid: true, seg: 6 }); k.cyl(0, .025, .34, .025, .004, .08, CREAM, { rx: PI / 2, mid: true, seg: 6 }); }); for (let i = 0; i < 4; i++) k.box(-3.75, .96 + i * .012, -2.2, .7, .012, .5, WHITE, { ry: .0, j: 0 });
    k.box(-2.86, .96, -1.75, .3, .12, .18, '#f0a9a0', { j: .01 }); k.at(-4.8, .96, -2.25, .3, () => { k.cyl(0, 0, 0, .16, .18, .3, '#4f8f8b'); for (let i = 0; i < 5; i++) k.box(-.08 + i * .04, .12, (i % 2) * .05, .02, .42, .02, WOOD, { rz: .2 - i * .1 }); });
    /* an easel */
    k.at(1.75, 0, -1.35, -.12, () => { for (const s of [-1, 1]) k.box(s * .62, 0, -.16, .08, 2.9, .08, WOOD, { rx: -.12, lean: -s * .28, j: .004 }); k.box(0, .8, .02, 1.7, .08, .2, WOOD, { j: .004 }); k.box(0, .88, .0, 1.5, 1.86, .05, WHITE, { rx: -.12, j: .003 }); });
    /* a stool, and a bucket of clean water */
    k.at(3.35, 0, -.5, .2, () => { k.cyl(0, .62, 0, .24, .24, .07, PINE); for (let i = 0; i < 3; i++) k.tube([[Math.sin(i * 2.1) * .13, .63, Math.cos(i * 2.1) * .13], [Math.sin(i * 2.1) * .26, 0, Math.cos(i * 2.1) * .26]], .03, WOOD, { rs: 6 }); });
    k.at(4.7, 0, -1.7, 0, () => { k.cyl(0, 0, 0, .26, .33, .5, '#9fb3c9', { seg: 22, open: true }); k.cyl(0, .38, 0, .3, .3, .03, '#dff0ea', { fx: 1, seg: 22 }); k.ring(0, .5, 0, .33, .02, '#9fb3c9', { rx: PI / 2, seg: 24, ts: 6 }); });
    /* one small frame, low down in the corner, with nobody in it */
    k.box(-5.35, 1.75, -3.27, .74, .96, .06, WOOD, { j: .004 }); k.box(-5.35, 1.81, -3.23, .62, .84, .04, WHITE, { fx: 1, j: 0 }); k.tube([[-5.55, 1.85, -3.18], [-5.53, 2.1, -3.18], [-5.45, 2.2, -3.18], [-5.43, 2.42, -3.18], [-5.34, 2.5, -3.18], [-5.25, 2.42, -3.18], [-5.26, 2.2, -3.18], [-5.16, 2.1, -3.18], [-5.14, 1.85, -3.18]], .008, '#a9a4b4', { fx: 1, seg: 30, rs: 5 });
    /* the way back out */
    k.at(-6.1, 0, .55, .12 + PI / 2, () => { k.box(0, 0, 0, 1.6, 2.6, .12, WOOD, { j: 0 }); k.box(0, 0, .06, 1.34, 2.46, .08, '#e3c89e', { fx: 1, j: 0 }); }); k.at(-5.85, 0, -.3, .5, () => { k.box(.66, 0, 0, 1.3, 2.42, .07, RED); k.ball(1.16, 1.1, .1, .05, BRASS); });
    /* crossings-out all over the wall, that have not been got to yet */
    const R = S.rng(5); for (let i = 0; i < 17; i++) { const x = -4.6 + (i % 6) * .93 + R() * .3, yy = .7 + Math.floor(i / 6) * .95 + R() * .3; if (x < -4.7 && yy < 2.9 || (x > -3.7 && x < -1.5 && yy > 2.9) || (x < -2.3 && yy < 1.3)) continue; strike(k, x, yy, -3.3, .5 + R() * .3, .2 + R() * .3, 1 + Math.floor(R() * 4), INK, .022); }
  }));
  /* and four that have not been got to *yet* */
  H.scrib = [[3.4, 2.7, .7, .5, 1], [3.6, 3.65, .8, .3, 4], [2.4, 3.3, .8, .44, 3], [1.75, 3.9, .7, .3, 2]].map(([x, y, w, h, n], i) => { const m = kept('scrib' + i, 40 + i, k => strike(k, 0, 0, 0, w, h, n, INK, .028), { fin: 1 }); m.position.set(x, y, -3.24); m.visible = !S.is('wiped') || (i > 1 && !S.is('self')); g.add(m); return m; });
  /* the jar */
  H.jar = kept('jar', 7, k => { k.lathe(0, 0, 0, [[0, 0], [.17, 0], [.19, .05], [.19, .2], [.1, .29], [.09, .36], [.12, .38], [.12, .41], [0, .41]], INK, { fx: 2 }); k.box(0, .055, .165, .26, .13, .05, '#fffaf0', { j: .003 }); for (let i = 0; i < 2; i++) k.box(0, .13 - i * .045, .195, .19 - i * .06, .012, .004, INK, { fx: 1, j: 0 }); }, { fin: 1 }); H.jar.position.set(-3.1, .96, -2.1); H.jar.scale.setScalar(1.25); g.add(H.jar);
  /* what she draws */
  H.self = kept('selfpic', 8, k => { const L = S.FACE, P = L.parts, all = [...L.back, ...P.hair.opts.loaf, ...P.specs.opts.round, ...P.scarf.opts.behind]; for (const q of all) if (q.length > 1) k.tube(q.map(([a, b], i) => [(a - 200) / 300, (180 - b) / 300 + Math.sin(i * 2.1) * .003, 0]), .0085, INK, { fx: 1, rs: 5, seg: Math.min(60, q.length * 3) }); }, { fin: 1 }); H.self.position.set(1.7, 1.86, -1.33); H.self.rotation.set(-.12, -.12, .05); H.self.scale.setScalar(1.25); H.self.visible = S.is('self'); g.add(H.self);
  H.floor = () => 0; return Object.assign(H, { sky: S.sky('#efe0c4', '#efe0c4', { lines: 0 }), sun: [-.38, .66, .65], centre: [0, 1.4, -1], span: 8, near: 1, far: 60, soft: 3, base: 1, hole: [] });
};

/* ---------- Margin, on a morning when nobody knows her ---------- */
sets.town3 = () => sets.town();
}
