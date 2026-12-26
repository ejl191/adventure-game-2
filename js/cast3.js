'use strict';
/* The cast of chapters three and four who are not people: a sow, a lake, and everybody at once. And Hattie, when she has been rubbed out. */
{
const S = window.UM, T = THREE, PI = Math.PI, { damp, clamp } = S, piece = S.piece, at = S.put3, INK = '#1b1a2c', _v = new T.Vector3();

/* Hattie with her colour gone: ink lines and the paper showing through. to = 1 brings it back */
S.isPale = () => S.state.ch === 3 && !S.is('self');
S.pale = h => { h.mesh.material = h.paleM = S.mat({ fin: .58, rest: 1, own: true, side: T.DoubleSide }); };
S.colourIn = (h, sec) => { const u = h.paleM && h.paleM.uniforms.uFin; return u ? S.tween(sec, k => { u.value = .58 + .42 * k; }) : S.wait(sec); };

/* ---------- the Sow, who has been crossed out for eleven years and does not see what the fuss is about ---------- */
S.sow = () => {
  const p = new S.Thing('sow'), g = p.g, b = new T.Group(), P = '#f0a9a0', P2 = '#e08f88', P3 = '#f7c4b8'; g.add(b); p.bod = b; g.scale.setScalar(1.25);
  at(b, piece(k => {
    k.one(() => { k.ball(.12, .62, 0, .5, P, { s: [1.55, .92, .96], seg: 30, hs: 20 }); k.ball(-.42, .68, .06, .4, P, { s: [1.1, .95, 1] }); });
    k.ball(.1, .44, .1, .4, P3, { s: [1.5, .7, .92] }); for (const [x, z] of [[-.42, .24], [-.42, -.2], [.62, .24], [.62, -.2]]) { k.lock([[x, .42, z], [x, .2, z], [x, .06, z]], .13, .095, P2); k.cyl(x, 0, z, .1, .095, .08, '#7a4a45', { seg: 10 }); }
    k.tube([[.88, .72, 0], [1.0, .8, .03], [1.02, .7, .08], [.95, .72, .1], [1.0, .86, .08], [1.1, .92, .04]], .026, P2, { seg: 24, rs: 6 });
    /* crossed out, with one good stroke and a short one */
    k.tube([[-.95, 1.12, .2], [-.5, .98, .4], [0, .72, .52], [.45, .5, .52], [.85, .34, .4], [1.05, .2, .3]], .034, INK, { fx: 1, seg: 26 }); k.tube([[.05, 1.13, .16], [.15, .9, .43], [.02, .6, .52], [-.12, .36, .46]], .026, INK, { fx: 1, seg: 18 });
  }), 0, 0, 0);
  const h = at(b, new T.Group(), -.86, .8, .22); h.rotation.y = -.42; p.head = h;
  at(h, piece(k => { k.one(() => { k.ball(0, 0, 0, .31, P, { s: [1.05, .98, .95] }); k.lock([[0, -.06, .16], [0, -.08, .34]], .16, .14, P); }); k.cyl(0, -.08, .37, .15, .145, .05, P2, { rx: PI / 2, mid: true, seg: 22, s: [1.12, 1, .9] }); for (const s of [-1, 1]) { k.ball(s * .055, -.075, .4, .028, '#9a4a4a', { fx: 1, s: [.8, 1.3, .5] }); k.shape(s * .15, .2, .06, [[0, 0], [s * .2, -.02], [s * .26, -.24], [s * .1, -.14]], .04, P2, { rx: .35, ry: s * .3 }); } }), 0, 0, 0);
  S.faceOn(p, h, { x: .13, y: .08, z: .245, r: .058, by: .1, bw: .06, bz: .02, pr: .5, k: .4, brow: '#a85a58', mouth: [0, -.24, .3, .06] });
  p.low = 1; p.move = (t, dt) => { const s = S.still ? 0 : 1, a = S.lookOf(p, h, dt, .5, 3); g.rotation.y = S.dampAngle(g.rotation.y, p.ry, 5, dt); h.rotation.y = -.42 + a * .7; h.rotation.z = Math.sin(t * .8) * .03 * s; p.lw = damp(p.lw === undefined ? p.low : p.lw, p.low, 4, dt); b.position.y = -.33 * p.lw + (p.trot ? Math.abs(Math.sin(t * 9)) * .07 : 0); b.rotation.z = p.trot ? Math.sin(t * 9) * .035 : 0; b.scale.y = 1 + Math.sin(t * 1.5) * .012 * s; };
  return p;
};

/* ---------- the Lake, which is smug, and then is not ---------- */
S.lake = () => {
  const p = new S.Thing('lake'), g = p.g, b = new T.Group(), W = '#8fcfd0', E = '#5fb0b8'; g.add(b); b.rotation.x = -1.08; b.position.y = .66;
  const R = S.rng(6), a0 = R() * 6, out = (r, sq) => Array.from({ length: 48 }, (_, i) => { const t = i / 48 * PI * 2, q = r * (1 + .08 * Math.sin(t * 2 + a0) + .05 * Math.sin(t * 3 + 1)); return [Math.cos(t) * q, Math.sin(t) * q * sq]; });
  at(b, piece(k => { k.shape(0, 0, -.1, out(2.25, .66), .1, '#e9dcc0', { seg: 1 }); k.shape(0, 0, 0, out(2.08, .64), .05, E, { seg: 1, fx: 1 }); k.shape(0, 0, .05, out(1.88, .62), .02, W, { seg: 1, fx: 1 }); }), 0, 0, 0);
  const ice = p.ice = at(b, piece(k => { for (const [x, y, l] of [[-1.25, .5, .5], [-1.1, .34, .3], [1.1, -.42, .5], [1.3, -.3, .28], [.5, .92, .3]]) k.box(x, y, .075, l, .05, .012, '#fffdf4', { rz: .7, fx: 1, j: 0 }); }), 0, 0, 0);
  S.faceOn(p, b, { x: .48, y: .22, z: .08, r: .27, by: .36, bw: .24, bz: .05, pr: .5, k: 1.1, mouth: [0, -.5, .08, .16] });
  /* heavy eyelids */
  p.lids = [1, -1].map(s => at(b, piece(k => k.one(() => k.ball(0, 0, 0, .3, E, { fx: 1, s: [1, .62, .56] }))), s * .48, .36, .1));
  p.smile = at(b, piece(k => k.tube([[-.42, .06, 0], [-.2, -.05, .02], [.1, -.06, .02], [.36, .07, 0], [.42, .15, 0]], .032, INK, { fx: 1, seg: 18 })), 0, -.42, .09);
  p.steam = [0, 1, 2, 3].map(i => at(g, piece(k => k.tube([[0, 0, 0], [.12, .18, 0], [-.08, .4, 0], [.1, .62, 0], [0, .85, 0]], .045, '#fffdf4', { fx: 1, seg: 18 }), S.mat({ fin: 1, rest: 1, side: T.DoubleSide })), -1.4 + i * .9, .5, -.7 - (i % 2) * .5));
  p.move = (t, dt) => { const s = S.still ? 0 : 1, w = p.warm = damp(p.warm === undefined ? (p.snug ? 1 : 0) : p.warm, p.snug ? 1 : 0, 2, dt); ice.visible = w < .5; p.lids.forEach(l => { l.position.y = .36 + w * .16; l.scale.y = 1 - w * .45; }); p.brows[1].position.y += (1 - w) * .12; p.steam.forEach((q, i) => { const u = (t * .32 + i * .27) % 1; q.visible = w > .1; q.position.y = .9 + u * .9; q.scale.set(1, w * Math.sin(u * PI), 1); }); b.position.y = .66 + Math.sin(t * 1.1) * .015 * s; p.smile.scale.x = 1 - p.mo * .4; };
  return p;
};
}
