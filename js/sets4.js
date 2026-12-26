'use strict';
/* Places for chapter four: the last edge of the map, the blank, and the very middle of it. */
{
const S = window.UM, T = THREE, PI = Math.PI, sets = S.sets, { kept, blob, sheetOf, tri, tree, house, cloud } = S.bits;
const RED = '#e5452f', INK = '#1b1a2c', BRASS = '#f3c84b', WOOD = '#8a5a48', CREAM = '#fbf3dc', PINE = '#c98a5c', PAPER = '#f6f1e4', GOLD = '#f2c765';
const M = fin => S.mat({ fin, side: T.DoubleSide });
const word = (g, t, size, x, yy, z, ry, c, seed, fin = 1) => { const w = S.letters(t, size, size * .18, c, { wonk: .1, seed, mat: M(fin) }); w.position.set(x, yy, z); w.rotation.y = ry; g.add(w); return w; };
/* small curls of rubbing-out */
const curls = (k, n, x0, x1, z0, z1, y, seed) => { const Q = S.rng(seed); for (let i = 0; i < n; i++) k.at(S.lerp(x0, x1, Q()), y + .03, S.lerp(z0, z1, Q()), Q() * 6, () => k.ring(0, .02, 0, .06 + Q() * .05, .018, ['#cfc9d6', '#b9b2c4', '#e2dce4'][i % 3], { rx: 1.1 + Q(), ry: Q() * 6, arc: 3 + Q() * 2, seg: 14, ts: 5 })); };

/* ---------- the last edge, with everybody on it ---------- */
sets.edge = () => {
  const g = new T.Group(), H = { g }, y = (x, z) => tri(x / 6 + .3) * .26 + tri(z / 5 + .2) * .16; H.floor = y; const O = (x, z) => [x, y(x, z), z];
  g.add(kept('edge', 101, k => {
    const X = [], Z = []; for (let i = -5; i <= 5; i++) X.push(i * 6 + 1.2); for (const z of [-16, -11, -6, -1, 4, 9]) Z.push(z); sheetOf(k, '#cfe0b4', X, Z, y);
    for (const [x, z, s] of [[-9.4, -3.4, 1.3], [-10.8, -4.6, 1.6], [-8.0, -4.8, 1.1], [-5.4, -5.0, 1.2], [-12.4, -3.2, 1.2]]) tree(k, x, y(x, z), z, s, 0, k.pick(['#5f9680', '#4a8a7c', '#74a87e']));
    /* a road that was on its way somewhere */
    for (let i = 0; i < 13; i++) { const x = -9.6 + i * .95, z = 3.4 + Math.sin(i * .7) * .3; k.at(x, y(x, z) + .012, z, 1.45, () => k.box(0, 0, 0, .13, .02, .6, RED, { fx: 1 })); }
    /* a finger-post */
    k.at(-8.4, y(-8.4, -.4), -.4, 0, () => { k.cyl(0, 0, 0, .06, .05, 2.3, WOOD); k.box(.45, 1.9, .05, 1.0, .26, .05, CREAM, { rz: .06, j: .003 }); k.word(.42, 1.93, .08, 'MARGIN', .2, .02, INK, { fx: 1 }); k.box(-.4, 1.52, .05, .9, .26, .05, CREAM, { rz: -.05, j: .003 }); k.word(-.4, 1.54, .08, 'THE SEA', .19, .02, INK, { fx: 1 }); });
    /* what people brought: a trunk, a birdcage, a standard lamp */
    k.at(-6.9, y(-6.9, -1.4), -1.4, .3, () => { k.box(0, 0, 0, 1.1, .6, .66, '#33507a', { j: .01 }); k.box(0, .6, 0, 1.14, .14, .7, '#3f6296', { j: .01 }); for (const s of [-.36, .36]) k.box(s, 0, .01, .09, .76, .7, '#c98f4a', { j: .004 }); k.box(.1, .74, 0, .62, .32, .44, '#c8453a', { ry: .2, j: .01 }); k.tube([[-.05, 1.06, 0], [.1, 1.16, 0], [.25, 1.06, 0]], .02, INK); });
    k.at(-2.9, y(-2.9, -2.4), -2.4, 0, () => { k.cyl(0, 0, 0, .2, .18, .05, '#7a4a45'); k.cyl(0, 0, 0, .03, .03, 1.5, BRASS); k.loft([[1.42, .34, .34], [1.8, .18, .18]], '#e98a6f', { seg: 18 }); });
  }));
  /* a wheelbarrow with a village in it */
  H.cart = kept('cart', 102, k => { k.box(0, .42, 0, 1.3, .36, .8, '#5f9a72', { taper: 1.12, j: .01 }); for (const s of [-1, 1]) { k.tube([[-.5, .5, s * .34], [.7, .5, s * .38], [1.15, .58, s * .4]], .035, WOOD); k.box(.42, 0, s * .3, .07, .5, .07, WOOD); } k.ring(-.72, .24, 0, .2, .05, INK, { seg: 24 }); for (const [x, z, h, c, r] of [[-.42, .1, .2, '#f2c765', RED], [-.1, -.16, .26, '#fffaf0', '#4a6b96'], [.02, .2, .16, '#e98a6f', '#3f6d8f'], [.32, 0, .22, '#cfdcc8', RED], [-.3, -.22, .16, '#fffaf0', '#5f9a72']]) { k.box(x, .78, z, .22, h, .2, c, { j: .004 }); k.shape(x, .78 + h, z - .11, [[-.15, 0], [0, .14], [.15, 0]], .22, r); } k.at(.46, .78, .2, 0, () => { k.box(0, 0, 0, .1, .34, .1, '#fffaf0', { j: 0 }); k.cyl(0, .34, 0, .09, .005, .2, '#4a6b96', { seg: 6 }); }); }, { fin: 1 }); H.cart.position.set(...O(-4.35, -1.05)); H.cart.rotation.y = -.25; H.cart.scale.setScalar(1.15); g.add(H.cart);
  /* rough ground: she pressed very hard */
  const bram = (id, seed, x0, x1) => kept(id, seed, k => { const R = S.rng(seed); for (let i = 0; i < 15; i++) { const cx = S.lerp(x0, x1, R()), cz = -.4 - R() * 1.8, r = .5 + R() * .7, P = []; for (let j = 0; j < 16; j++) { const a = j * 2.1 + R(); P.push([cx + Math.cos(a) * r * (.6 + R() * .7), .1 + Math.max(0, .9 + Math.sin(a * 1.3) * (.8 + R() * .9)), cz + Math.sin(a) * r * .5]); } k.tube(P, .035 + R() * .03, R() < .7 ? INK : '#5d4a7a', { fx: 1, seg: 84, rs: 5 }); } }, { fin: 1 });
  H.brush = new T.Group(); H.brush.add(bram('bramL', 21, .4, 3.4), bram('bramR', 22, 3.0, 6.2), bram('bramX', 23, 5.6, 8.8)); H.brush.position.set(0, .05, -1.5); g.add(H.brush);
  H.word = word(g, 'THROUGH', 1.32, 2.6, y(2.6, -.2) - .04, -.2, -.03, '#e98a6f', 6); const L = H.word.L, hw = L[1].w; if (!S.is('Hon')) L[1].m.visible = false; if (!S.is('Ton')) L[0].m.visible = false; else if (!S.is('Hon')) L[0].m.position.x = L[0].x + hw;
  /* TROUGH */
  H.trough = kept('trough', 103, k => { const C = '#a9a6b8', D = '#8a86a0'; k.box(0, .1, 0, 3.0, .2, .95, C); for (const s of [-1, 1]) { k.box(0, .1, s * .44, 3.0, .62, .14, C, { j: .02 }); k.box(s * 1.45, .1, 0, .16, .62, .95, C, { j: .02 }); k.box(s * 1.1, 0, 0, .3, .14, .9, D); } k.box(0, .46, 0, 2.8, .05, .8, '#d9c98f', { fx: 1, j: 0 }); for (const [x, z, c] of [[-.9, .1, '#e98a6f'], [-.3, -.15, '#cfd98f'], [.4, .12, RED], [.95, -.08, '#f0b04a']]) k.ball(x, .52, z, .12, c, { s: [1, .8, 1] }); }, { fin: 1 }); H.trough.position.set(6.9, y(6.9, -1.0), -1.0); H.trough.rotation.y = -.12; H.trough.visible = S.is('Ton') && !S.is('Hon'); g.add(H.trough);
  /* THROUGH: a hole in the page, torn, with a great deal of nothing on the far side */
  H.arch = kept('arch', 104, k => { const s = new T.Shape(); [[-2.3, 0], [-2.5, 1.7], [-2.0, 3.5], [-.6, 4.0], [.9, 3.8], [2.2, 3.3], [2.5, 1.6], [2.2, 0]].forEach(([a, b], i) => i ? s.lineTo(a, b) : s.moveTo(a, b)); const h = new T.Path(); const R = S.rng(12); const P = []; for (let i = 0; i <= 22; i++) { const a = PI * i / 22, r = i % 2 ? .92 : 1.06 + R() * .08; P.push([Math.cos(a) * r * .86, Math.max(0, Math.sin(a)) * r * 2.5 + .02]); } P.forEach(([a, b], i) => i ? h.lineTo(a, b) : h.moveTo(a, b)); s.holes.push(h); k.shape(0, 0, 0, s, .06, '#fffdf4', { seg: 1 }); for (let i = 1; i < 22; i += 2) { const [a, b] = P[i]; k.shape(a, b, .06, [[-.12, .0], [.0, .26], [.14, .02]], .02, '#e9dcc0', { rx: .7, seg: 1 }); } for (let i = 0; i < 6; i++) k.box(0, .01, -.6 - i * .75, .5 - i * .05, .015, .1, '#b9b2c4', { fx: 1, j: 0 }); }, { fin: 1 }); H.arch.position.set(6.9, y(6.9, -2) - .02, -2.0); H.arch.rotation.y = -.1; H.arch.visible = S.is('Hon'); g.add(H.arch); H.brush.visible = !S.is('Ton');
  const bites = [[12, 3, -4, 7], [2, 4, -14, 9]]; return Object.assign(H, { sky: S.sky(PAPER, PAPER, { lines: 0, fin: 1 }), sun: [-.44, .78, .5], centre: [0, 1, -1], span: 14, near: 1, far: 110, soft: 4.5, base: 0, draw: [[-6.2, 1, .8, 0, 8.6]], hole: [], bites });
};

/* a raft */
const raftKit = S.raftKit = k => { for (let i = 0; i < 6; i++) k.cyl(0, .12, -1.05 + i * .42, .2, .2, 3.4 + (i % 2) * .22, i % 2 ? PINE : '#b97f58', { rz: PI / 2, mid: true, seg: 14 }); for (const x of [-1.2, 1.2]) k.box(x, .3, 0, .16, .07, 2.5, CREAM, { j: .004 }); k.cyl(1.35, .3, -.7, .05, .045, 2.0, WOOD); k.shape(1.38, 1.62, -.7, [[0, 0], [.95, .1], [.7, .32], [.98, .6], [0, .62]], .02, '#e98a6f'); };

/* ---------- the blank ---------- */
sets.middle = () => {
  const g = new T.Group(), H = { g }; H.floor = () => 0;
  g.add(kept('middle', 111, k => {
    /* the last bit of paper there is, with a torn edge */
    const R = S.rng(17), P = [[-16, 9], [16, 9]]; for (let i = 0; i <= 44; i++) { const x = 16 - i * 32 / 44; P.push([x, 1.5 + (Math.abs(x) / 13) ** 2 * -3 + (i % 2 ? .16 : -.05) + R() * .16]); }
    k.shape(0, -.2, 0, P.map(([x, z]) => [x, -z < -8.9 ? -9 : z === 9 ? -9 : z]), .2, '#fffdf4', { rx: -PI / 2, seg: 1 });
    /* the grid it was all ruled on */
    for (let i = -5; i <= 5; i++) k.box(i * 2.6, .004, 3.5, .015, .004, 8, '#8d93bb', { fx: 1, j: 0 }); for (let i = 0; i < 3; i++) k.box(0, .004, 1.2 + i * 2.6, 28, .004, .015, '#8d93bb', { fx: 1, j: 0 });
    curls(k, 46, -6, 6, -.9, 3.6, 0, 8);
    /* half a compass rose */
    k.at(-6.6, .01, 1.9, .3, () => { k.ring(0, 0, 0, .9, .018, INK, { rx: PI / 2, seg: 40, ts: 4, arc: 3.6, fx: 1 }); for (let i = 0; i < 5; i++) k.at(0, 0, 0, i * PI / 4, () => k.shape(0, 0, 0, [[-.12, 0], [0, i % 2 ? .55 : .85], [.12, 0]], .012, i % 2 ? '#b9b2c4' : INK, { rx: -PI / 2, fx: 1 })); });
  }, { fin: .5, side: T.DoubleSide }));
  /* what is left of the sea it might have been */
  H.sea = kept('msea', 112, k => S.waves(k, 34, -17, 17, -26, -3.2, -.5), { fin: .3 }); g.add(H.sea);
  H.pail = kept('pail', 113, k => { k.cyl(0, 0, 0, .26, .33, .5, '#9fb3c9', { seg: 22, open: true }); k.cyl(0, .38, 0, .3, .3, .03, '#dff0ea', { fx: 1, seg: 22 }); k.ring(0, .5, 0, .33, .02, '#9fb3c9', { rx: PI / 2, seg: 24, ts: 6 }); }, { fin: .58 }); H.pail.position.set(4.9, 0, -.3); g.add(H.pail);
  H.draft = word(g, 'DRAFT', 1.25, -2.6, 0, -.35, .05, '#e9e4f0', 6, .58); const D = H.draft.L; if (S.is('raft')) D[0].m.visible = false; H.D = D[0];
  H.raft = kept('raft', 5, raftKit, { fin: 1 }); H.raft.position.set(-1.2, -.42, -3.2); H.raft.rotation.y = .08; H.raft.visible = S.is('raft'); g.add(H.raft);
  /* somebody's umbrella, a very long way off */
  H.islet = kept('farisle', 114, k => { k.shape(0, -.1, 0, blob(2.6, 5, .5), .2, '#e9cf9a', { rx: -PI / 2, seg: 1 }); S.things.parasol(k, 0, 0, 0, '#6b5590', 0); k.box(.7, 0, .2, .5, .5, .4, WOOD); }, { fin: 1 }); H.islet.position.set(5.2, -.2, -27); H.islet.scale.setScalar(1.25); H.islet.visible = S.is('ow'); g.add(H.islet);
  H.tick = (dt, t) => { H.raft.position.y = -.42 + Math.sin(t * 1.3) * .035; H.raft.rotation.z = Math.sin(t * 1.1) * .015; };
  return Object.assign(H, { sky: S.sky(PAPER, PAPER, { lines: 0, fin: 1 }), sun: [-.4, .8, .5], centre: [0, 1, 0], span: 11, near: 1, far: 90, soft: 3, base: 0, draw: [], hole: [] });
};

/* ---------- the middle of the middle ---------- */
sets.heart = () => {
  const g = new T.Group(), H = { g }; H.floor = () => .02;
  /* the world, which is not there, and then is */
  H.land = kept('world', 121, k => {
    k.box(0, -2.6, -40, 170, .6, 110, '#bfe0d8', { j: 0, fx: 1 }); S.waves(k, 40, -26, 26, -20, 9, -2.1, (x, z) => (x / 13) ** 2 + (z / 7) ** 2 > 1.1);
    /* land, in rings, the way she draws it */
    const land = (x, z, r, n, seed, sq, C, y0 = -2.5) => { for (let i = 0; i < n; i++) k.shape(x + i * .3, y0 + i * .85, z - i * .6, blob(r * (1 - i / (n + 1.2)), seed, sq), .9, C[Math.min(i, C.length - 1)], { rx: -PI / 2, seg: 1 }); };
    const G = ['#e9cf9a', '#d9d18a', '#cfd98f', '#b3cc84', '#93bb80', '#74a87e']; land(-20, -24, 14, 5, 4, .6, G); land(4, -34, 17, 6, 7, .55, G); land(27, -27, 14, 5, 5, .6, G); land(-40, -38, 16, 6, 3, .6, G); land(44, -42, 17, 6, 8, .6, G);
    /* Margin, up its steps, with the bell at the top */
    const W = ['#f2c765', '#e79a86', '#cfdcc8', '#f5e3bb', '#eab7a4'], R = ['#3f6d8f', '#6b5a86', '#7b8fb0', '#a5788a']; [[-1.6, 1.6, -27, 0], [1.6, 1.6, -26.6, 1], [5.0, 1.6, -27, 2], [8.2, 1.6, -27.6, 3], [-.2, 2.6, -30, 4], [3.2, 2.6, -30, 0], [7.0, 2.6, -30.4, 2], [1.6, 3.5, -32.4, 1], [6.2, 3.5, -32.8, 3]].forEach(([x, y, z, i], n) => house(k, { x, y, z, ry: k.rnd(-.3, .3), w: k.rnd(1.9, 2.4), d: 2.2, floors: 1 + n % 2, fh: 1.4, wall: W[i], roof: R[n % 4], far: true, lit: .4, seed: n, jet: .1 })); k.at(4.8, 3.4, -34.4, 0, () => { k.box(0, 0, 0, 1.5, 4.6, 1.5, '#f0d9b0', { taper: .9 }); k.box(0, 4.6, 0, 1.75, .26, 1.75, '#8a7fa8'); k.cyl(0, 3.7, .74, .5, .5, .1, CREAM, { rx: PI / 2, mid: true, seg: 22 }); k.cyl(0, 4.8, 0, 1.15, .05, 2.2, '#4f6f95', { seg: 8 }); k.ball(0, 7.1, 0, .13, BRASS); });
    /* a lighthouse, a long way from the sea */
    k.at(-20, 1.0, -26.5, 0, () => { for (let i = 0; i < 5; i++) k.cyl(0, i * 1.0, 0, .85 - i * .08, .77 - i * .08, 1.0, i % 2 ? '#fffdf4' : RED); k.cyl(0, 5, 0, .62, .62, .12, INK); k.cyl(0, 5.1, 0, .36, .36, .6, BRASS, { fx: 1 }); k.cyl(0, 5.7, 0, .56, .04, .6, '#33507a'); });
    /* a bridge, that was once a ridge */
    { const n = 12, a = [-8.4, .2, -25], b = [-13.4, .2, -24]; for (let i = 0; i <= n; i++) { const u = i / n, x = S.lerp(a[0], b[0], u), z = S.lerp(a[2], b[2], u); k.box(x, -.3 + Math.sin(u * PI) * 1.2, z, .5, .2, 1.4, WOOD); if (i % 3 === 0) k.box(x, -2.6, z, .16, 2.6 + Math.sin(u * PI) * 1.2, .16, '#7a4a45'); } }
    for (const [x, y, z, s] of [[-17, .2, -21, 1.6], [-15.4, .2, -20.6, 1.3], [-18.6, .2, -20.6, 1.4], [-24, .9, -23, 1.7], [-26, .3, -21, 1.5], [22, .2, -23, 1.6], [24, .3, -22.4, 1.4], [29, 1, -25, 1.8], [31, .4, -23.4, 1.6], [13.6, .2, -30, 1.6], [-5.4, .2, -30, 1.5], [26, 1.8, -28, 1.7], [-22, 1.7, -28, 1.5]]) tree(k, x, y, z, s, 0, k.pick(['#5f9680', '#4a8a7c', '#74a87e']));
    /* a windmill */
    k.at(27, 2.5, -30, 0, () => { k.cyl(0, 0, 0, 1.1, .75, 3.2, '#fffaf0', { seg: 14 }); k.cyl(0, 3.2, 0, .85, .05, 1.0, '#c8453a', { seg: 14 }); for (let i = 0; i < 4; i++) k.at(0, 3.1, .95, 0, () => k.box(0, .2, 0, .5, 2.2, .06, CREAM), 1, 0, i * PI / 2 + .4); });
    /* a goat, with a sail up */
    k.at(13, -2.1, -14, -.4, () => { const half = new T.SphereGeometry(1, 26, 10, 0, PI * 2, PI / 2, PI / 2); k.geo(half, 0, .62, 0, PINE, { s: [2.05, .78, .86] }); k.cyl(0, .4, 0, .06, .045, 3.5, WOOD); k.shape(.05, 1.1, 0, [[0, 0], [1.6, .1], [0, 2.7]], .04, '#f0b04a'); k.lock([[-1.7, .5, 0], [-2.0, 1.0, 0], [-2.1, 1.4, 0]], .24, .2, '#f7ecd6'); k.ball(-2.25, 1.5, .05, .28, '#f7ecd6', { s: [1.3, .9, .9] }); for (const s of [-1, 1]) k.lock([[-2.0, 1.7, s * .1], [-1.8, 2.05, s * .16], [-1.45, 2.0, s * .2]], .07, .02, '#b98a62'); });
    cloud(k, -24, 13, -52, 1.6, 4); cloud(k, 10, 17, -56, 1.4, 6); cloud(k, 33, 12, -52, 1.6, 9); cloud(k, -4, 11, -54, 1, 2);
  }); H.land.visible = S.is('world'); g.add(H.land);
  /* the island: one page's worth of ground, and it is all in colour */
  g.add(kept('heart', 122, k => {
    [[9.4, -2.2, '#e9dcc0'], [8.8, -1.5, '#f3e6c8'], [8.3, -.8, '#fbf3dc']].forEach(([r, h, c]) => k.shape(0, h, -.2, blob(r, 6, .47), .82, c, { rx: -PI / 2, seg: 1 }));
    for (let i = 0; i < 9; i++) k.ring(-2.4 + (i * 37 % 60) / 14, .03 + i * .001, .4 + (i * 23 % 30) / 14, .3 + (i % 3) * .03, .02, '#c08a5c', { rx: PI / 2, ts: 4, seg: 30, arc: 5 + (i % 3) * .5, fx: 1 });
    S.things.parasol(k, -.9, 0, -1.65, '#6b5590', 0);
    /* a chair, and a small table with tea on it */
    k.at(-1.5, 0, -.85, .1, () => { k.box(0, .52, 0, .74, .08, .66, PINE); for (const [x, z] of [[-.32, -.28], [.32, -.28], [-.32, .28], [.32, .28]]) k.box(x, 0, z, .07, .54, .07, WOOD); for (const x of [-.32, .32]) k.box(x, .56, -.3, .07, .85, .07, WOOD, { rx: -.1 }); for (let i = 0; i < 3; i++) k.box(0, .74 + i * .22, -.33 - i * .025, .62, .12, .05, PINE); });
    k.at(-.15, 0, -1.15, 0, () => { k.cyl(0, .66, 0, .5, .5, .06, PINE); k.cyl(0, 0, 0, .06, .05, .68, WOOD); for (let i = 0; i < 3; i++) k.tube([[0, .2, 0], [Math.sin(i * 2.1) * .34, 0, Math.cos(i * 2.1) * .34]], .035, WOOD); k.lathe(-.16, .72, -.08, [[0, 0], [.15, 0], [.18, .09], [.13, .22], [.05, .25], [0, .28]], '#2f8f88'); k.tube([[0, .82, -.08], [.12, .9, -.08], [.15, .97, -.08]], .024, '#2f8f88'); k.cyl(.2, .72, .16, .06, .085, .1, '#fffdf4', { seg: 16 }); k.cyl(.2, .8, .16, .074, .074, .012, '#a8644a', { fx: 1, seg: 16 }); k.lathe(.02, .72, .26, [[0, 0], [.07, 0], [.08, .04], [.08, .1], [.04, .14], [.05, .17], [0, .17]], '#dff0ea', { fx: 1 }); });
    /* a page on a stand: the last corner of the map, where the name goes */
    k.at(2.35, 0, -1.55, -.06, () => { for (const s of [-1, 1]) { k.box(s * 1.36, 0, -.06, .12, 2.75, .12, WOOD, { j: .004 }); k.ball(s * 1.36, 2.82, -.06, .11, BRASS); k.box(s * 1.36, 0, -.06, .5, .1, .5, WOOD); } k.box(0, .72, 0, 2.56, 1.86, .05, '#fffdf4', { j: .003 }); for (const y of [.7, 2.56]) k.cyl(0, y, 0, .09, .09, 2.8, '#c98f4a', { rz: PI / 2, mid: true, seg: 14 }); k.word(0, 2.0, .04, 'DRAWN BY', .36, .02, INK, { fx: 1 }); k.box(0, 1.02, .04, 2.1, .02, .01, INK, { fx: 1, j: 0 }); k.shape(0, 1.86, .03, [[-1.0, 0], [0, .03], [1.0, 0], [0, -.03]], .01, '#c8453a', { fx: 1 }); });
    curls(k, 10, -6, 6, 1.6, 3, 0, 5);
  }, { fin: 1, side: T.DoubleSide }));
  H.world = word(g, 'WORLD', 1.3, -5.0, .0, -.7, .16, GOLD, 5); const W = H.world.L; if (!S.is('world')) { W[3].m.visible = false; W[4].m.position.x = W[4].x - W[3].w; }
  H.mend = word(g, 'MEND', 1.3, 5.75, .0, -.6, -.16, '#e98a6f', 8); if (!S.is('mend')) H.mend.L[0].m.visible = false;
  /* what she writes, and what is done about it */
  const at = (m, x, y, z) => { const q = new T.Group(); q.position.set(2.35, 0, -1.55); q.rotation.y = -.06; m.position.set(x, y, z); q.add(m); g.add(q); return m; };
  H.name = at(S.letters('LOVE', .72, .03, INK, { wonk: .16, seed: 7, mat: S.mat({ fin: 1, side: T.DoubleSide }) }), 0, 1.06, .05); H.name.visible = S.is('signed');
  H.cross = at(kept('cross4', 31, k => S.strike(k, 0, 0, 0, 2.1, .62, 3, INK, .05), { fin: 1 }), 0, 1.32, .12); H.cross.visible = S.is('signed');
  H.conker = S.prop('conker'); H.conker.position.set(.32, .8, -1.0); H.conker.scale.setScalar(1.3); H.conker.visible = S.is('ow'); g.add(H.conker);
  H.raft = kept('raft', 5, raftKit, { fin: 1 }); H.raft.position.set(-10.2, -1.5, 1.2); H.raft.rotation.y = .5; g.add(H.raft);
  H.base = S.is('signed') ? 1 : S.is('mend') ? .5 : S.is('world') ? .2 : 0; const sky = S.sky('#f6f1e4', S.is('signed') ? '#a9d9dc' : '#f6f1e4', { lines: S.is('signed') ? .6 : 0, fin: 1 }); H.skyM = sky.material;
  return Object.assign(H, { sky, sun: [-.42, .8, .5], centre: [0, 1, -1], span: 13, near: 1, far: 120, soft: 3, draw: [], hole: [] });
};
sets.town4 = () => sets.town();
}
