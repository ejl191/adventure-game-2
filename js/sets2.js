'use strict';
/* Places for chapter two: the beach, and the island in the middle of what ought to be the night. */
{
const S = window.UM, T = THREE, PI = Math.PI, { lerp } = S, sets = S.sets, { kept, cloud, blob, sheetOf, tri, tree } = S.bits;
const RED = '#e5452f', INK = '#1b1a2c', BRASS = '#f3c84b', WOOD = '#8a5a48', CREAM = '#fbf3dc', GOLD = '#f2c765', SAND = '#f6dfa9', BLUE = '#1f6d7a';
const M1 = () => S.mat({ fin: 1, side: T.DoubleSide });
const waves = (k, n, x0, x1, z0, z1, y, ok) => { for (let i = 0; i < n; i++) { const x = k.rnd(x0, x1), z = k.rnd(z0, z1), s = k.rnd(.8, 1.3); if (ok && !ok(x, z)) continue; k.tube([[-.5, 0], [-.25, .13], [0, 0], [.25, .13], [.5, 0]].map(([a, b]) => [x + a * s, y + b * s, z]), .03, BLUE, { fx: 1, rs: 5 }); } };
S.waves = waves;
/* small printed things that turn up in several places */
const bucket = (k, c = RED, hole) => { k.cyl(0, 0, 0, .15, .2, .32, c, { seg: 20, open: true }); k.cyl(0, .01, 0, .15, .15, .02, c, { seg: 20 }); k.ring(0, .32, 0, .2, .014, c, { rx: PI / 2, seg: 24, ts: 6 }); k.ring(0, .3, 0, .2, .012, '#fffdf4', { arc: PI, seg: 20, ts: 5, ry: .5 }); if (hole) k.ball(.02, .15, .168, .045, INK, { fx: 1, s: [1, 1, .3] }); };
const parasol = (k, x, y, z, c, ry = 0) => k.at(x, y, z, ry, () => { k.cyl(0, 0, 0, .035, .03, 2.3, '#fffaf0'); for (let i = 0; i < 10; i++) { const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(Math.sin(-PI / 10) * 1.15, -Math.cos(PI / 10) * 1.15); s.quadraticCurveTo(0, -1.02, Math.sin(PI / 10) * 1.15, -Math.cos(PI / 10) * 1.15); s.lineTo(0, 0); k.at(0, 2.42, 0, i * PI / 5, () => k.shape(0, 0, 0, s, .02, i % 2 ? '#fffaf0' : c, { rx: -1.12 }), 1); } k.ball(0, 2.45, 0, .05, c); }, 1, 0, -.14);
const starfish = (k, x, y, z, c, a) => k.shape(x, y, z, Array.from({ length: 10 }, (_, i) => { const q = i * PI / 5 + a, r = i % 2 ? .08 : .2; return [Math.cos(q) * r, Math.sin(q) * r]; }), .05, c, { rx: -PI / 2 });
const shell = (k, x, y, z, c, a, s = 1) => k.at(x, y, z, a, () => { for (let i = -2; i < 3; i++) k.lock([[0, .02, .08], [i * .045, .07, 0], [i * .06, .03, -.1]], .012, .036, c, { rs: 7, seg: 7 }); }, s);
const castle = (k, x, y, z, s) => k.at(x, y, z, .3, () => { const C = '#e9c98f'; k.cyl(0, 0, 0, .5, .44, .16, C); for (const [a, b] of [[-.22, -.1], [.22, -.1], [0, .2]]) { k.cyl(a, .14, b, .15, .12, .3, C); for (let i = 0; i < 4; i++) k.box(a + Math.cos(i * PI / 2 + .4) * .08, .43, b + Math.sin(i * PI / 2 + .4) * .08, .06, .06, .06, C, { j: .004 }); } k.cyl(0, .44, .2, .01, .01, .3, INK, { fx: 1, seg: 6 }); k.shape(.01, .62, .2, [[0, 0], [.18, .05], [0, .11]], .012, RED, { fx: 1 }); }, s);
S.things = { bucket, parasol, starfish, shell, castle };

/* ---------- the beach, which is mostly BEACH ---------- */
sets.shore = () => {
  const g = new T.Group(), H = { g }, y = (x, z) => tri(x / 6.5 + .2) * .3 + tri(z / 6 + .1) * .2 - Math.max(0, -2.4 - z) * .22 + .1; H.floor = (x, z) => Math.max(-.3, y(x, z));
  g.add(kept('shore', 61, k => {
    const X = [], Z = []; for (let i = -5; i <= 5; i++) X.push((i - .2) * 6.5); for (const z of [-7.4, -4.9, -2.4, -.6, 5.4, 11.4]) Z.push(z); sheetOf(k, SAND, X, Z, y);
    const sea = (d, h, c) => { const p = [[-46, -60], [46, -60], [46, -4.4 + d]]; for (let i = 0; i <= 40; i++) { const x = 46 - i * 2.3; p.push([x, -4.2 + d + Math.sin(x * .55) * .5 + Math.sin(x * 1.3 + 1) * .2]); } k.shape(0, h - .2, 0, p.map(q => [q[0], -q[1]]), .2, c, { rx: -PI / 2, seg: 1 }); };
    sea(.55, -.3, '#fffaf0'); sea(.2, -.26, '#a9ddd3'); sea(-1.6, -.22, '#7cc7c0'); sea(-9, -.18, '#58b3b3');
    waves(k, 60, -24, 24, -34, -7.4, -.16);
    /* a headland on the left with pines, and stripes of far hills */
    for (let i = 0; i < 5; i++) k.shape(-15.5 + i * .1, -.4 + i * .7, -11, blob(6.4 * (1 - i / 6), 4 + (i >> 2), .7), .72, ['#e3cf9b', '#cfd98f', '#b3cc84', '#93bb80', '#74a87e'][i], { rx: -PI / 2, seg: 1 });
    for (const [x, h, z, s] of [[-14.4, 2.4, -10, 1.2], [-13, 1.7, -9.2, 1], [-15.8, 2.9, -11, 1.4], [-12.4, 1.0, -8.6, .9], [-17, 2.4, -10, 1.1]]) tree(k, x, h, z, s, 0, k.pick(['#5f9680', '#4a8a7c']));
    /* boulders */
    k.one(() => { k.ball(6.3, .1, -.9, .95, '#b9adc2', { s: [1.35, .72, .9], seg: 18, hs: 12 }); k.ball(7.4, .0, -.6, .6, '#a89db4', { s: [1.2, .8, 1], seg: 16, hs: 10 }); }); k.ball(5.2, .0, -.3, .36, '#c9bfd0', { s: [1.3, .7, 1], seg: 14, hs: 10 });
    k.one(() => { k.ball(-10.6, .2, 0, .8, '#b9adc2', { s: [1.3, .8, 1] }); k.ball(-11.4, .3, -1, 1, '#a89db4', { s: [1, 1, 1] }); });
    /* a groyne, going out */
    for (let i = 0; i < 9; i++) k.cyl(9.7 + (i % 2) * .06, -.6, -1.6 - i * .85, .11, .1, 1.7 - i * .06 + k.r() * .2, WOOD, { seg: 10 }); k.box(9.75, .6, -5, .08, .12, 7.4, '#a8644a');
    for (let i = 0; i < 40; i++) { const x = k.rnd(-10, 9), z = k.rnd(-2, 5.6); k.ball(x, y(x, z) + .005, z, .03 + k.r() * .02, k.pick(['#d9b878', '#e9cf9a']), { seg: 6, hs: 4, fx: 1 }); }
    for (let i = 0; i < 8; i++) { const x = -9 + i * .95, z = 3.5 + Math.sin(i * .9) * .2; k.at(x, y(x, z) + .012, z, 1.4, () => k.box(0, 0, 0, .13, .02, .6, RED, { fx: 1 })); }
    cloud(k, -12, 11.5, -40, 1.2, 4); cloud(k, 3, 14.5, -44, 1.1, 6); cloud(k, 17, 10, -42, 1.2, 9);
    /* where the island must be: a glare on the horizon */
    k.shape(5.5, -.1, -47, blob(3.6, 3, .4).map(([a, b]) => [a, Math.max(0, b + .5)]), .2, '#fffdf4', { fx: 1 }); for (let i = 0; i < 9; i++) { const a = PI * (i + .5) / 9; k.tube([[5.5 + Math.cos(a) * 4.6, .5 + Math.sin(a) * 2.6, -47], [5.5 + Math.cos(a) * (i % 2 ? 7.4 : 6.2), .5 + Math.sin(a) * (i % 2 ? 5.6 : 4.4), -47]], .1, '#f0b04a', { fx: 1, seg: 2, rs: 4 }); }
  }));
  /* everything there is a lot of, and then one of each */
  const col = [RED, '#4a6b96', '#5f9a72', '#e9a24c', '#7a5ab0', '#2f8079'], O = (x, z) => [x, y(x, z), z];
  H.many = kept('many', 17, k => { const R = S.rng(9); [[-8.6, -2.0, RED], [-5.2, -2.9, '#4a6b96'], [-3.0, -2.6, '#e9a24c'], [-9.6, -3.2, '#2f8079']].forEach(([x, z, c], i) => parasol(k, ...O(x, z), c, i)); let n = 0; for (let i = 0; i < 40 && n < 14; i++) { const x = -9 + R() * 8.6, z = R() < .5 ? .6 + R() * .9 : -2.4 + R() * .6; n++; k.at(...O(x, z), R() * 6, () => bucket(k, col[n % 6], true), 1, R() < .4 ? 1.4 : 0); } for (let i = 0; i < 16; i++) { const x = -9.2 + R() * 9, z = .3 + R() * 1.8; starfish(k, ...O(x, z), k.pick(['#e98a6f', '#f0a04a', '#d9667a']), R() * 6); } for (let i = 0; i < 26; i++) shell(k, ...O(-9.4 + R() * 9.4, .2 + R() * 2.4), k.pick(['#f3c9a8', '#fbf3dc', '#d9a7c9']), R() * 6, 1.1); castle(k, ...O(-7.8, 1.5), 1); castle(k, ...O(-4.3, 1.4), .8); castle(k, ...O(-1.6, .9), .9); castle(k, ...O(-6.0, .9), .7); });
  H.each = kept('each', 18, k => { parasol(k, ...O(-8.7, -1.9), RED, 0); starfish(k, ...O(-6.4, 1.2), '#e98a6f', .3); shell(k, ...O(-5.2, 1.3), '#d9a7c9', .4, 1.7); castle(k, ...O(-7.7, 1.1), 1.15); });
  const bk = kept('bucket1', 5, k => bucket(k, RED), { fin: 1, side: T.DoubleSide }); H.bucket = bk; bk.position.set(...O(-3.6, .95)); bk.scale.setScalar(1.35); for (const m of [H.many, H.each, bk]) g.add(m);
  const e = S.is('each'); H.many.visible = !e; H.each.visible = e; bk.visible = e && !S.is('gotbucket');
  const word = (t, size, x, z, ry, c, seed, dy = 0) => { const w = S.letters(t, size, size * .18, c, { wonk: .1, seed }); w.position.set(x, y(x, z) - .04 + dy, z); w.rotation.y = ry; g.add(w); return w; };
  H.beach = word('BEACH', 1.75, -6.0, -.7, .14, GOLD, 4); H.beach.L[0].m.visible = !e;
  H.goat = word('GOAT', .95, 1.55, -.5, -.04, '#e98a6f', 6); H.snail = word('SNAIL', .78, 6.4, .55, -.14, '#2f8f88', 8);
  if (S.is('oat')) H.goat.L[0].m.visible = false; if (S.is('sail')) H.snail.L[1].m.visible = false;
  H.oat = kept('oat', 5, k => { k.lock([[0, .03, -.07], [0, .05, 0], [0, .03, .08]], .012, .008, '#e9c06a', { bulge: 2.2 }); k.tube([[0, .03, .08], [.01, .04, .15]], .006, '#c99a4a', { rs: 4 }); }, { fin: 1 }); H.oat.scale.setScalar(1.6); H.oat.position.set(...O(.1, .5)); H.oat.visible = false; g.add(H.oat);
  /* the sail, before anybody has put it up */
  H.sail = kept('sail1', 6, k => k.at(0, 0, 0, 0, () => S.sailKit(k), 1), { fin: 1, side: T.DoubleSide }); H.sail.position.set(5.9, .15, -1.0); H.sail.scale.setScalar(.72); H.sail.rotation.z = -.16; H.sail.visible = S.is('sail') && !S.is('gotsail'); g.add(H.sail);
  H.night = S.is('night') ? 1 : 0; if (H.night) nightSky(H, g);
  return Object.assign(H, { sky: S.sky('#fdf3d8', '#a9d9dc', { lines: .6, far: 34 }), sun: [-.5, .74, .52], centre: [0, 1, -3], span: 14, near: 1, far: 110, soft: 7, base: 0, draw: [[.2, .6, 3.6, 0, 66]], hole: [] });
};

/* the stars she drew: first in pencil, then in ink. Hers is the one with a point too many */
const nightSky = S.nightSky = (H, g, fin = 1, dy = 0) => {
  const st = (k, x, yy, z, R, a, c) => k.shape(x, yy, z, Array.from({ length: 10 }, (_, i) => { const q = i * PI / 5 + a, w = i % 2 ? R * .42 : R; return [Math.cos(q) * w, Math.sin(q) * w]; }), .06, c, { fx: 3 });
  const m = H.stars = kept('stars', 23, k => { const R = S.rng(12); for (let i = 0; i < 46; i++) { const x = -36 + R() * 72, yy = 4 + R() * 25; if (Math.hypot(x + 7.6, yy - 13.4) < 3) continue; st(k, x, yy, -46 - R() * 8, .22 + R() * .3, R() * 6, i % 3 ? '#fffbe0' : '#ffe9a0'); } k.shape(-7.6, 13.4, -44, Array.from({ length: 12 }, (_, i) => { const q = i * PI / 6 + .3, w = (i % 2 ? .62 : 1.5) * [1, 1.1, .92, 1, 1.16, .9][i % 6]; return [Math.cos(q) * w, Math.sin(q) * w]; }), .1, '#ffe27a', { fx: 3 }); }, { own: true });
  const M = m.material = S.mat({ fin, own: true, side: T.DoubleSide }); m.userData.cast = false; m.position.y = dy; g.add(m); return M;
};

/* ---------- the island: LIGHT, where there used to be NIGHT ---------- */
sets.isle = () => {
  const g = new T.Group(), H = { g, night: S.is('night') ? 1 : 0 }, y = (x, z) => z < -2.4 ? 0 : 0; H.floor = () => .02;
  g.add(kept('isle', 71, k => {
    /* the island is a pile of its own contours; you stand on the top one */
    const C = ['#a9ddd3', '#7cc7c0', '#e9cf9a', '#d9d18a', '#cfd98f']; [[14, -1.5], [12.9, -1.15], [12.0, -.8], [11.2, -.45], [10.4, -.12]].forEach(([r, h], i) => k.shape(0, h - .2, -.4, blob(r, 6, .52), i > 3 ? .34 : .36, C[i], { rx: -PI / 2, seg: 1 }));
    k.box(0, -2.4, -30, 130, .6, 90, '#dff0ea', { j: 0, fx: 1 }); waves(k, 46, -22, 22, -30, 9, -1.72, (x, z) => (x / 15) ** 2 + ((z + .4) / 8.6) ** 2 > 1);
    for (let i = 0; i < 30; i++) { const x = k.rnd(-8.6, 8.6), z = k.rnd(-3.6, 4); if ((x / 9) ** 2 + ((z + .4) / 4.6) ** 2 > 1 || (z > .2 && z < 3.4)) continue; k.at(x, .02, z, 0, () => { for (const a of [-.14, 0, .14]) k.tube([[a * .5, 0, 0], [a, .13, 0], [a * 1.7, .22 - Math.abs(a) * .3, 0]], .016, '#4a7a5c', { fx: 1, rs: 5, seg: 4 }); }); }
    /* the deck chair, and a travelling trunk */
    k.at(4.6, 0, -1.7, -.18, () => { for (const s of [-1, 1]) { k.box(s * .62, .1, .1, .07, 1.7, .07, WOOD, { rx: -.62, j: .003 }); k.box(s * .62, .02, .1, .07, 1.25, .07, WOOD, { rx: .75, j: .003 }); } k.box(0, .1, .68, 1.34, .07, .07, WOOD); k.box(0, 1.42, -.42, 1.34, .07, .07, WOOD); for (let i = 0; i < 7; i++) k.at((i - 3) * .165, 0, 0, 0, () => { const q = [[0, .28, .6], [0, .3, .3], [0, .62, 0], [0, 1.45, -.42]]; for (let j = 0; j < 3; j++) { const a = q[j], b = q[j + 1], L = Math.hypot(b[1] - a[1], b[2] - a[2]); k.box(0, (a[1] + b[1]) / 2 - .012, (a[2] + b[2]) / 2, .166, .024, L + .02, i % 2 ? '#fffaf0' : RED, { rx: Math.atan2(b[1] - a[1], -(b[2] - a[2])), j: 0 }); } }); });
    k.at(8.1, 0, -2.3, -.3, () => { k.box(0, 0, 0, 1.3, .66, .74, '#7a4a45', { j: .01 }); k.box(0, .66, 0, 1.34, .16, .78, '#8f5a50', { j: .01 }); for (const s of [-.45, .45]) k.box(s, 0, .01, .1, .84, .78, '#c98f4a', { j: .004 }); k.box(0, .5, .4, .16, .16, .04, BRASS); k.at(.02, .18, .385, 0, () => { k.cyl(0, 0, .0, .15, .15, .02, '#fff0b8', { rx: PI / 2, mid: true, fx: 1, seg: 18 }); k.cyl(.07, .03, .012, .13, .13, .02, '#7a4a45', { rx: PI / 2, mid: true, fx: 1, seg: 18 }); }); });
    /* a tide post */
    k.at(6.35, 0, -.35, .1, () => { for (let i = 0; i < 5; i++) k.box(0, i * .3, 0, .13, .3, .13, i % 2 ? '#fffdf4' : '#4f7fa8', { j: .003 }); });
    /* a kitchen sink, a long way from the kitchen */
    k.at(-6.7, 0, -1.5, .22, () => { k.box(0, 0, 0, 1.9, .72, .92, '#e9e3ee', { j: .008 }); for (const s of [-1, 1]) k.box(s * .48, .06, .47, .82, .56, .03, '#d6cfe0', { j: .003 }); for (const s of [-.15, .15]) k.ball(s, .4, .5, .035, BRASS); k.box(0, .72, 0, 2.0, .07, 1.0, '#fffdf4', { j: .004 }); k.box(0, .74, .02, 1.3, .06, .66, '#a89db4', { j: 0 }); k.box(0, .7, .02, 1.2, .105, .56, '#7d7393', { j: 0, fx: 1 }); k.tube([[0, .78, -.42], [0, 1.25, -.42], [0, 1.34, -.24], [0, 1.2, -.12]], .04, BRASS, { seg: 20 }); for (const s of [-1, 1]) k.at(s * .26, .79, -.4, 0, () => { k.cyl(0, 0, 0, .03, .03, .12, BRASS); k.box(0, .12, 0, .16, .035, .035, BRASS); k.box(0, .12, 0, .035, .035, .16, BRASS); }); });
    /* curls of rubbing-out */
    const Q = S.rng(14); for (let i = 0; i < 26; i++) k.at(-4.6 + Q() * 3.4, .04, .1 + Q() * 1.1, Q() * 6, () => k.ring(0, .02, 0, .06 + Q() * .05, .018, k.pick(['#cfc9d6', '#b9b2c4', '#e2dce4']), { rx: 1.1 + Q(), ry: Q() * 6, arc: 3 + Q() * 2, seg: 14, ts: 5 }));
  }));
  H.ink = kept('sinkink', 3, k => { k.box(0, 0, 0, 1.24, .02, .6, INK, { fx: 2, j: 0 }); k.ball(.3, .015, .12, .05, '#7fa6c9', { fx: 1, s: [1.6, .2, .6] }); }, { fin: 1 }); H.ink.position.set(-6.7, .795, -1.48); H.ink.rotation.y = .22; H.ink.visible = S.is('ink'); g.add(H.ink);
  const word = (t, size, x, yy, z, ry, c, seed) => { const w = S.letters(t, size, size * .18, c, { wonk: .1, seed }); w.position.set(x, yy, z); w.rotation.y = ry; g.add(w); return w; };
  H.light = word('LIGHT', 1.75, -1.7, 0, -.9, .05, GOLD, 5); H.N = S.letters('N', 1.75, .315, GOLD, { seed: 3 }); g.add(H.N); H.N.position.copy(H.light.position); H.N.rotation.y = .05; H.N.L[0].m.position.x = H.N.L[0].x = H.light.L[0].x; H.light.L[0].m.visible = !S.is('Loff'); H.N.visible = S.is('N');
  H.sink = word('SINK', .5, -6.55, .1, -.94, .22, '#e98a6f', 7); H.sink.L[0].m.visible = !S.is('ink');
  H.low = word('LOW', .7, 6.5, 1.15, -.24, .1, '#9ccfc2', 4); H.G = S.letters('G', .7, .13, '#e98a6f', { seed: 4 }); H.G.position.set(5.56, 1.15, -.12); H.G.rotation.y = .1; H.G.visible = S.is('glow'); g.add(H.G);
  /* the night: first in pencil, then in ink */
  H.pen = nightSky(H, g, S.is('night') ? 1 : .22); H.stars.visible = S.is('sketched');
  const sky = S.sky('#f6f1e4', '#f6f1e4', { lines: 0, fin: 1 }); H.tick = () => { sky.material.uniforms.k.value = H.night; };
  return Object.assign(H, { sky, sun: [-.42, .8, .5], centre: [0, 1, -1], span: 13, near: 1, far: 110, soft: 3, base: 1, hole: [], dark: '#7683c6' });
};

/* ---------- Margin again, by daylight at bedtime, and then by night ---------- */
sets.town2 = () => {
  const H = sets.town(), g = H.g; H.night = S.is('night') ? 1 : 0; if (!H.night) return H;
  /* her star stands exactly over the bell */
  nightSky(H, g, 1, 3.4); H.stars.position.x = 5.8;
  H.owl = kept('owl', 5, k => { k.one(() => { k.ball(0, .2, 0, .19, '#a8744a', { s: [.95, 1.15, .85] }); k.ball(0, .46, .01, .16, '#a8744a', { s: [1.1, .9, .9] }); for (const s of [-1, 1]) k.lock([[s * .1, .55, 0], [s * .15, .66, .01]], .045, .008, '#a8744a'); }); k.ball(0, .2, .09, .12, '#f3d9a4', { s: [.9, 1.15, .6] }); for (const s of [-1, 1]) { k.ball(s * .068, .47, .12, .066, '#ffe27a', { fx: 3, s: [1, 1, .4] }); k.ball(s * .068, .47, .147, .03, INK, { fx: 1, s: [1, 1, .4] }); } k.lock([[0, .44, .14], [0, .4, .18]], .024, .006, '#e9a24c'); }, { fin: 1 }); H.owl.position.set(8.0, 7.12, -2.45); H.owl.scale.setScalar(1.7); H.owl.rotation.y = -.5; g.add(H.owl);
  return H;
};
}
