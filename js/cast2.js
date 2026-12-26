'use strict';
/* The cast of chapter two: the Goat, the boat it turns into, the Snail and the Moon. */
{
const S = window.UM, T = THREE, PI = Math.PI, { clamp, damp } = S, INK = '#1b1a2c', RED = '#e5452f', BRASS = '#f3c84b', CREAM = '#fbf3dc', _v = new T.Vector3();
const M1 = () => S.mat({ fin: 1, rest: 1, side: T.DoubleSide });
const piece = S.piece = (fn, mat, seed = 7) => { const k = new S.Kit(seed); fn(k); return k.mesh(mat || M1()); };
const at = S.put3 = (g, m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
/* two eyes, two brows and a mouth on a head, all of which can move */
const face = S.faceOn = (p, h, o) => {
  const { x, y, z, r, by = .2, bw = .1, pr = .42, white = '#fffdf4', slot } = o; p.k = o.k || .5; p.at = h;
  p.eyes = [1, -1].map(s => at(h, piece(k => { k.ball(0, 0, 0, r, white, { fx: 1, s: [.92, 1.1, .5] }); if (slot) k.box(0, -r * .24, r * .42, r * 1.1, r * .48, r * .2, INK, { fx: 1, j: 0 }); else { k.ball(s * -.12 * r, -.05 * r, r * .42, r * pr, INK, { fx: 1, s: [.9, 1.15, .4] }); k.ball(s * -.12 * r + r * .16, r * .2, r * .62, r * .13, '#fff', { fx: 1, seg: 8, hs: 6 }); } }), s * x, y, z));
  p.brows = [1, -1].map(s => { const m = at(h, piece(k => k.lock([[-bw, 0, 0], [0, bw * .3, .01], [bw, 0, 0]], bw * .24, bw * .2, o.brow || INK, { fx: 1 })), s * x * 1.05, y + by, z + (o.bz || 0)); m.userData.y = y + by; return m; });
  if (o.mouth) { const [mx, my, mz, mr] = o.mouth; p.gape = at(h, piece(k => { k.ball(0, 0, 0, mr, '#5a2330', { fx: 1, s: [1.1, .8, .4] }); k.ball(0, -mr * .35, mr * .2, mr * .55, RED, { fx: 1, s: [1, .6, .3] }); }), mx, my, mz); }
};
const lookAt = (p, g, dt, lim = .9, sp = 4) => { let a = 0; if (p.look && p.look.eye) { p.look.eye(_v); a = clamp(S.wrap(Math.atan2(_v.x - p.pos.x, _v.z - p.pos.z) - g.rotation.y), -lim, lim); } return p.lk = damp(p.lk, a, sp, dt); };
S.lookOf = lookAt;

/* ---------- the Goat, which stands about on two legs like somebody outside a pub ---------- */
const WOOL = '#f7ecd6', WOOL2 = '#e3cfae', HORN = '#b98a62';
const goatHead = (p, head) => {
  at(head, piece(k => { k.one(() => { k.ball(0, .06, 0, .19, WOOL, { s: [.92, 1, .95] }); k.lock([[0, .03, .08], [0, -.05, .24], [0, -.09, .33]], .15, .105, WOOL, { rs: 14 }); });
    k.ball(0, -.055, .425, .045, '#5a4a52', { s: [1.5, .8, .6] }); for (const s of [-1, 1]) { k.lock([[s * .08, .2, -.02], [s * .13, .42, -.1], [s * .2, .5, -.28], [s * .27, .42, -.4]], .062, .014, HORN, { seg: 18 }); for (let i = 0; i < 4; i++) k.ring(s * (.09 + i * .02), .26 + i * .062, -.045 - i * .022, .056 - i * .005, .009, '#8a6244', { rx: PI / 2 - .3, seg: 14, ts: 5 }); k.lock([[s * .16, .08, -.02], [s * .29, .05, .0], [s * .37, -.04, .03]], .045, .02, WOOL2); }
    k.one(() => { for (const [x, l] of [[-.035, .16], [0, .24], [.035, .17]]) k.lock([[x, -.16, .27], [x * 1.3, -.16 - l * .6, .29], [x * .5, -.16 - l, .25]], .032, .006, '#fffaf0'); }); k.one(() => { for (let i = 0; i < 5; i++) k.ball(-.08 + i * .04, .24 + (i % 2) * .02, .07, .045, '#fffaf0', { seg: 10, hs: 8 }); }); }), 0, 0, 0);
  S.faceOn(p, head, { x: .125, y: .11, z: .13, r: .062, by: .085, bw: .055, bz: .02, slot: 1, white: '#f2d36b', brow: '#b99a74', k: .35 });
  p.jaw = at(head, piece(k => k.lock([[0, 0, 0], [0, -.03, .13], [0, -.035, .2]], .085, .06, WOOL2)), 0, -.12, .14); p.gape = null;
};
S.goat = () => {
  const p = new S.Thing('goat'), g = p.g, b = new T.Group(); g.add(b); p.bod = b; g.scale.setScalar(1.22);
  at(b, piece(k => {
    k.loft([[.52, .15, .14], [.6, .2, .18], [.78, .215, .2, 0, .02], [.98, .185, .17], [1.1, .12, .11], [1.18, .09, .085, 0, .02]], WOOL, { capA: true, capB: true, fold: .05, folds: 9 });
    k.lock([[-.1, .58, 0], [-.12, .34, .04], [-.1, .1, -.02]], .085, .042, WOOL); k.lock([[.1, .58, 0], [.02, .34, .1], [-.12, .1, .14]], .085, .042, WOOL); for (const [x, z] of [[-.1, -.01], [-.13, .15]]) k.box(x, 0, z, .1, .1, .12, '#4a3f48', { j: .006, taper: .8 });
    k.ring(0, 1.08, .01, .115, .035, RED, { rx: PI / 2 + .15, seg: 24, ts: 10 }); k.lock([[.03, 1.06, .12], [.07, .98, .18], [.06, .92, .19]], .03, .01, RED); k.lock([[-.02, .72, -.2], [0, .84, -.3], [.02, .9, -.27]], .045, .02, '#fffaf0'); }), 0, 0, 0);
  /* one hoof on the letter, one on the hip */
  p.arm = at(b, piece(k => { k.lock([[0, 0, 0], [.22, -.02, .03], [.42, .08, .02]], .062, .04, WOOL); k.box(.46, .05, .02, .1, .1, .1, '#4a3f48', { j: .006 }); }), .17, 1.0, 0);
  p.arm2 = at(b, piece(k => { k.lock([[0, 0, 0], [-.2, -.14, .04], [-.04, -.3, .12]], .062, .04, WOOL); k.box(0, -.34, .12, .1, .09, .1, '#4a3f48', { j: .006 }); }), -.17, 1.0, 0);
  const head = p.head = new T.Group(); head.position.set(0, 1.3, .05); b.add(head); goatHead(p, head);
  p.move = (t, dt) => { const s = S.still ? 0 : 1, l = p.lean = damp(p.lean === undefined ? (p.eats ? 0 : 1) : p.lean, p.eats ? 0 : 1, 5, dt); b.rotation.z = -.13 * l; b.rotation.x = (1 - l) * .1; p.arm.rotation.z = (1 - l) * -.5; p.arm.rotation.x = (1 - l) * -.9; p.arm2.rotation.x = (1 - l) * -.7; head.rotation.set((p.eats ? .16 : .02) + Math.sin(t * .7) * .03 * s, S.lookOf(p, g, dt) * .8, .1 * l + Math.sin(t * .5) * .03 * s); const c = p.talking ? Math.max(0, Math.sin(t * 14)) * .3 : Math.max(0, Math.sin(t * (p.eats ? 7 : 2.6))) * .16; p.jaw.rotation.x = c; p.jaw.position.x = Math.sin(t * (p.eats ? 7 : 2.6)) * .022; };
  return p;
};
/* GOAT with a B for its G. It has kept the horns and the expression */
S.goatBoat = () => {
  const p = new S.Thing('goat'), g = p.g, b = new T.Group(), W = '#c98a5c', W2 = '#a8644a'; g.add(b); p.bod = b;
  at(b, piece(k => {
    const half = new T.SphereGeometry(1, 34, 12, 0, PI * 2, PI / 2, PI / 2); k.geo(half, 0, .62, 0, W, { s: [2.05, .78, .86] }); k.cyl(0, .4, 0, 1, 1, .03, '#8a5a48', { s: [1.86, 1, .74], seg: 34 });
    k.ring(0, .62, 0, 1, .045, '#fffaf0', { rx: PI / 2, seg: 50, ts: 8, s: [2.05, .86, 1.4] }); for (const q of [-.75, .55]) k.box(q, .5, 0, .28, .06, 1.4, W2);
    k.cyl(.0, .4, 0, .06, .045, 3.5, '#8a5a48'); k.ball(0, 3.95, 0, .08, BRASS); k.tube([[-1.1, 1.05, .02], [0, 1.08, .02], [1.2, 1.05, .02]], .035, '#8a5a48');
    for (const d of [.2, .4]) { const q = Math.sqrt(1 - (d / .78) ** 2) * 1.004; k.ring(0, .62 - d, 0, 1, .011, W2, { rx: PI / 2, seg: 40, ts: 5, s: [2.05 * q, .86 * q, 1.4] }); } }), 0, 0, 0);
  const head = p.head = new T.Group(); head.position.set(2.02, 1.18, 0); head.rotation.y = .75; head.scale.setScalar(1.35); b.add(head); at(b, piece(k => { k.lock([[1.7, .5, 0], [1.98, .8, 0], [2.0, 1.12, 0]], .26, .17, WOOL); k.ring(1.99, .92, 0, .2, .05, RED, { rx: PI / 2, ry: 0, seg: 24, ts: 9 }); k.lock([[-1.95, .62, 0], [-2.2, .86, 0], [-2.22, 1.1, 0]], .08, .03, '#fffaf0'); }), 0, 0, 0); goatHead(p, head);
  p.sail = new T.Group(); b.add(p.sail); at(p.sail, piece(sailKit), 0, 0, 0); p.sail.visible = S.is('sailed');
  p.move = (t, dt) => { const s = S.still ? 0 : 1; b.position.y = Math.sin(t * 1.1) * .06 * s; b.rotation.z = Math.sin(t * .9) * .035 * s; b.rotation.x = Math.sin(t * .7) * .03 * s; head.rotation.set(Math.sin(t * .6) * .04 * s, .75 + S.lookOf(p, g, dt, .6) * .5, Math.sin(t * .8) * .04 * s); p.jaw.rotation.x = p.talking ? Math.max(0, Math.sin(t * 14)) * .3 : 0; p.sail.rotation.y = Math.sin(t * .5) * .06 * s - .1; };
  return p;
};
/* the Snail's shell, let out */
const sailKit = S.sailKit = k => { const s = new T.Shape(); s.moveTo(.08, 1.12); s.quadraticCurveTo(1.0, .98, 1.5, 1.22); s.quadraticCurveTo(1.25, 2.6, .08, 3.62); s.quadraticCurveTo(.3, 2.3, .08, 1.12); k.shape(0, 0, .02, s, .04, '#f0b04a'); k.shape(-.02, 0, .02, [[-.06, 1.12], [-1.0, 1.16], [-.06, 3.0]], .04, '#f3d9a4'); const P = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * PI * 5, r = .05 + i / 40 * .44; P.push([.62 + Math.cos(a) * r, 1.95 + Math.sin(a) * r, .085]); } k.tube(P, .035, '#a8644a', { fx: 1, seg: 90, rs: 6 }); for (const q of [-1, 1]) { k.lock([[.3 + q * .06, 3.2, .08], [.36 + q * .13, 3.55, .1], [.38 + q * .17, 3.72, .1]], .03, .02, '#c9b48a'); k.ball(.38 + q * .17, 3.78, .12, .075, '#fffdf4', { fx: 1 }); k.ball(.4 + q * .17, 3.77, .18, .034, INK, { fx: 1 }); } };

/* ---------- the Snail, on a rock, going somewhere ---------- */
S.snail = () => {
  const p = new S.Thing('snail'), g = p.g, SK = '#d9c08e'; g.scale.setScalar(1.12);
  at(g, piece(k => { k.one(() => { k.lock([[-.72, .05, 0], [-.3, .1, 0], [.3, .12, 0], [.5, .22, .02], [.62, .42, .06]], .1, .13, SK, { seg: 26, rs: 14 }); k.ball(0, .05, .02, .3, SK, { s: [1.7, .26, .8] }); });
    k.at(-.12, .56, 0, 0, () => { k.ball(0, 0, 0, .47, '#f0b04a', { s: [1, 1, .62], seg: 30, hs: 20 }); const P = []; for (let i = 0; i <= 44; i++) { const a = i / 44 * PI * 5 + 1.2, r = .03 + i / 44 * .41, q = Math.sqrt(Math.max(0, 1 - (r / .49) ** 2)) * .3; P.push([Math.cos(a) * r, Math.sin(a) * r, q + .015]); } k.tube(P, .024, '#a8644a', { fx: 1, seg: 100, rs: 6 }); }, 1, 0, .12); }), 0, 0, 0);
  const h = p.head = new T.Group(); h.position.set(.66, .52, .08); g.add(h); at(h, piece(k => { k.ball(0, 0, 0, .165, SK, { s: [1, .9, .95] }); for (const s of [-1, 1]) { k.lock([[s * .06, .1, .02], [s * .1, .27, .03], [s * .12, .4, .03]], .034, .024, SK); k.ball(s * .09, -.02, .13, .03, '#e8a07c', { s: [1, .7, .4] }); } }), 0, 0, 0);
  S.faceOn(p, h, { x: .125, y: .44, z: .05, r: .082, by: .12, bw: .06, brow: '#8a6244', mouth: [0, -.05, .14, .05], k: .35 });
  p.move = (t, dt) => { const s = S.still ? 0 : 1; h.rotation.set(Math.sin(t * .4) * .06 * s, .35 + S.lookOf(p, g, dt, .7, 1.2) * .7, Math.sin(t * .33) * .08 * s); g.scale.x = 1.12 * (1 + Math.sin(t * .8) * .02 * s); };
  return p;
};

/* ---------- the Moon, resting ---------- */
const crescent = (R, open = .56) => { const s = new T.Shape(), a = 1.02; s.absarc(0, 0, R, a, PI * 2 - a, false); const x = R * Math.cos(a), y = R * Math.sin(a), cx = x + R * open * .55, r = Math.hypot(cx - x, y), b = Math.atan2(y, x - cx); s.absarc(cx, 0, r, PI * 2 - b, b, true); return s; };
S.moon = (o = {}) => {
  const p = new S.Thing('moon'), g = p.g, R = .92, b = p.bod = new T.Group(); g.add(b); b.position.y = R + .1;
  const make = (c, c2, fx) => piece(k => { const s = crescent(R); k.one(() => { k.shape(0, 0, -.13, s, .26, c, { fx, seg: 30 }); /* a long nose, in the hollow */ k.lock([[-.3, .06, 0], [-.02, .0, .02], [.1, -.06, .02]], .11, .05, c, { fx }); }); for (const [x, y, r] of [[-.66, -.42, .1], [-.74, .38, .07], [-.4, .7, .08], [-.36, -.76, .06]]) k.ring(x, y, .135, r, .014, c2, { fx: 1, seg: 20, ts: 5 }); });
  p.dull = at(b, make('#cfccd6', '#a7a3b6', 0), 0, 0, 0); p.bright = at(b, make('#fff0b8', '#e8c56e', 3), 0, 0, 0);
  S.faceOn(p, b, { x: .13, y: .24, z: .16, r: .095, by: .17, bw: .1, brow: '#7a7590', mouth: [-.4, -.28, .15, .1], k: .6 }); p.eyes[0].position.x = -.27; p.eyes[1].position.x = -.58; p.brows[0].position.x = -.27; p.brows[1].position.x = -.59; p.at = p.eyes[0];
  /* dark glasses, for the glare, and a scarf, for the voice */
  p.specs = at(b, piece(k => { for (const x of [-.27, -.58]) k.ball(x, .23, .24, .135, '#2c2b40', { fx: 2, s: [1.05, .85, .3] }); k.tube([[-.42, .27, .26], [-.37, .27, .26]], .02, INK, { fx: 1 }); k.tube([[-.7, .27, .24], [-.86, .3, .12]], .018, INK, { fx: 1 }); }), 0, 0, 0);
  p.scarf = at(b, piece(k => { k.lock([[-.62, -.5, .17], [-.42, -.6, .2], [-.18, -.62, .17]], .09, .09, '#7a5ab0'); k.lock([[-.3, -.62, .2], [-.24, -.86, .24], [-.3, -1.05, .22]], .075, .05, '#7a5ab0'); k.lock([[-.58, -.54, -.1], [-.4, -.66, -.17], [-.18, -.64, -.1]], .09, .09, '#7a5ab0'); }), 0, 0, 0);
  p.up = !!o.up; p.lit = o.up || S.is('glow'); p.move = (t, dt) => { const s = S.still ? 0 : 1; p.bright.visible = !!p.lit; p.dull.visible = !p.lit; p.specs.visible = !p.up && !p.lit; b.rotation.z = (p.up ? .1 : -.34) + Math.sin(t * .5) * .035 * s + (p.talking ? Math.sin(t * 3.2) * .03 : 0); b.position.y = R + .1 + Math.sin(t * .8) * .03 * s; };
  return p;
};
}
