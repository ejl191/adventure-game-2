'use strict';
/* How people move: walking, poses, gestures, looking about, faces. Then Quibble, and the cast who are not people. */
{
const S = window.UM, T = THREE, { clamp, damp, lerp, smooth } = S, PI = Math.PI, _v = new T.Vector3(), _w = new T.Vector3();
const INK = '#1b1a2c', RED = '#e5452f', BRASS = '#f3c84b';

/* forwards is negative x on arms and legs; positive z swings a left arm out */
const BASE = { armL: [.04, 0, .1], armR: [.04, 0, -.1], foreL: [-.28, 0, -.08], foreR: [-.28, 0, .08], legL: [0, .08, .04], legR: [0, -.08, -.04] };
const POSE = {
  idle: {},
  hips: { armL: [.12, 0, .62], foreL: [-.35, 0, -1.25], armR: [.12, 0, -.62], foreR: [-.35, 0, 1.25], legL: [0, .1, .07], legR: [0, -.1, -.07] },
  strap: { armL: [-.3, 0, .28], foreL: [-1.9, 0, -.75], armR: [.12, 0, -.62], foreR: [-.35, 0, 1.25], legL: [0, .1, .05], legR: [0, -.1, -.06] },
  map: { armL: [-.62, 0, .16], armR: [-.62, 0, -.16], foreL: [-1.0, 0, -.22], foreR: [-1.0, 0, .22], head: [.16, 0, 0] },
  read: { armR: [-.62, 0, -.1], foreR: [-1.25, 0, .3], head: [.2, -.1, 0] },
  point: { armL: [-1.45, .1, .25], foreL: [-.12, 0, 0], armR: [.18, 0, -.42], foreR: [-1.25, 0, .5], legL: [-.1, 0, .07], legR: [.12, 0, -.05], shinR: [.1, 0, 0] },
  give: { armR: [-1.05, 0, -.04], foreR: [-.42, 0, .1], spine: [.06, 0, 0] },
  reach: { armR: [-1.3, 0, .02], foreR: [-.3, 0, 0], armL: [-1.1, 0, -.02], foreL: [-.5, 0, 0], spine: [.12, 0, 0] },
  up: { armR: [-2.45, 0, -.1], foreR: [-.25, 0, 0], armL: [-2.3, 0, .1], foreL: [-.4, 0, 0], head: [-.25, 0, 0] },
  pull: { armR: [-1.35, 0, .04], foreR: [-.15, 0, 0], armL: [-1.35, 0, -.04], foreL: [-.15, 0, 0], spine: [-.2, 0, 0], legL: [-.35, 0, .08], legR: [.3, 0, -.08], shinL: [.2, 0, 0], drop: -.03 },
  mitts: { armL: [-.55, 0, .3], foreL: [-1.05, 0, -.25], armR: [-.55, 0, -.3], foreR: [-1.05, 0, .25], head: [.1, 0, 0] },
  twist: { armL: [-.7, 0, .15], foreL: [-1.0, 0, -.5], armR: [-.7, 0, -.15], foreR: [-1.0, 0, .5], head: [.24, 0, 0] },
  cheer: { armL: [-2.5, 0, .5], foreL: [-.3, 0, 0], armR: [-2.5, 0, -.5], foreR: [-.3, 0, 0], head: [-.15, 0, 0] },
  counter: { armL: [-.62, 0, .32], foreL: [-.75, 0, -.5], armR: [-.62, 0, -.32], foreR: [-.75, 0, .5], spine: [.1, 0, 0] },
  fold: { armL: [-.6, 0, .12], foreL: [-1.45, 0, -1.1], armR: [-.52, 0, -.12], foreR: [-1.5, 0, 1.1] },
  wind: { armR: [1.1, 0, -.5], foreR: [-1.2, 0, 0], armL: [-1.2, 0, .3], spine: [-.1, -.5, 0], legL: [-.4, 0, .05], legR: [.25, 0, -.05] },
  rub: { armR: [-1.7, 0, -.05], foreR: [-.35, 0, 0], armL: [.1, 0, .12], spine: [.04, .1, 0] },
  sit: { legL: [-1.5, .08, .06], legR: [-1.5, -.08, -.06], shinL: [1.42, 0, 0], shinR: [1.42, 0, 0], armL: [-.5, 0, .12], armR: [-.5, 0, -.12], foreL: [-.75, 0, -.2], foreR: [-.75, 0, .2] },
  doze: { legL: [-1.5, .1, .1], legR: [-1.5, -.1, -.1], shinL: [1.35, 0, 0], shinR: [1.35, 0, 0], armL: [-.35, 0, .12], armR: [-.35, 0, -.12], foreL: [-.6, 0, -.2], foreR: [-.6, 0, .2], head: [.42, .1, .2], spine: [.12, 0, .05] },
  nod: { armL: [.02, 0, .12], armR: [.02, 0, -.12], head: [.42, 0, .14], spine: [.08, 0, .03] },
  talk1: { armR: [-.5, 0, -.3], foreR: [-1.25, 0, -.35] }, talk2: { armL: [-.5, 0, .35], foreL: [-1.2, 0, .3], armR: [-.4, 0, -.35], foreR: [-1.2, 0, -.3] }, talk3: { armL: [-.7, 0, .1], foreL: [-1.45, 0, -.4] }, talk4: { spine: [.05, .06, 0] }
};

S.Person = class {
  constructor(look, o = {}) {
    const h = S.body(look); this.b = h.B; this.names = h.names.filter(n => !/^(eye|brow|mouth|gape|sc|bag)/.test(n)); this.mesh = h.m; this.legK = h.leg; this.key = o.key || look; this.g = new T.Group(); this.g.add(h.o); this.sc = o.scale || 1; this.g.scale.setScalar(this.sc);
    this.pos = this.g.position; this.ry = 0; this.cur = {}; for (const n of this.names) this.cur[n] = [0, 0, 0]; this.drop = 0; this.pose = this.rest = o.pose || 'idle'; this.face = this.mood = o.mood || 'easy'; this.fc = [...S.MOODS[this.face]];
    this.ph = 0; this.v = 0; this.path = null; this.talking = false; this.mo = 0; this.t = S.rng(look.length * 7 + 3)() * 9; this.bl = 2; this.look = null; this.lk = [0, 0]; this.gt = 0; this.gest = null; this.props = {}; this.snap = true;
  }
  place(x, z, ry, y) { this.pos.x = x; this.pos.z = z; this.pos.y = y === undefined ? S.floorAt(x, z) : y; if (ry !== undefined) this.ry = this.g.rotation.y = ry; this.path = null; return this; }
  eye(out = new T.Vector3()) { this.b.eyeL.updateWorldMatrix(true, false); this.b.eyeR.updateWorldMatrix(true, false); return out.setFromMatrixPosition(this.b.eyeL.matrixWorld).add(_w.setFromMatrixPosition(this.b.eyeR.matrixWorld)).multiplyScalar(.5); }
  /* something in the hand, or in both hands */
  hold(name, mesh, at = [0, -.06, .05], bone = 'handR') { this.let(name); mesh.position.set(...at); this.b[bone].add(mesh); this.props[name] = mesh; return mesh; }
  let(name) { const p = this.props[name]; if (p) { p.parent.remove(p); delete this.props[name]; } }
  turn(a) { this.ry = a; } faceTo(x, z, cheat = 0) { let a = Math.atan2(x - this.pos.x, z - this.pos.z); if (cheat) a += S.wrap(-a) * cheat; this.ry = a; }
  update(dt) {
    this.t += dt; const t = this.t, N = this.names, tg = {}, B = this.b; let sp = 0;
    if (this.path) {
      const p = this.path[0], dx = p[0] - this.pos.x, dz = p[1] - this.pos.z, l = Math.hypot(dx, dz); sp = this.run ? 4 : 2.25; if (this.path.length === 1) sp *= clamp(l / .35, .35, 1); const st = sp * dt; if (l > .02) this.ry = Math.atan2(dx, dz);
      if (l <= st + .01) { this.pos.x = p[0]; this.pos.z = p[1]; this.path.shift(); if (!this.path.length) { this.path = null; const f = this.done; this.done = null; f && f(true); } } else { this.pos.x += dx / l * st; this.pos.z += dz / l * st; }
      this.pos.y = damp(this.pos.y, S.floorAt(this.pos.x, this.pos.z), 16, dt);
    }
    this.v = damp(this.v, sp, 10, dt); this.g.rotation.y = S.dampAngle(this.g.rotation.y, this.ry, this.path ? 11 : 7, dt);
    const w = clamp(this.v / 1.7), r = clamp((this.v - 2.5) / 1.4); this.ph += dt * this.v * (3.9 - r * .8) / (this.sc * this.legK);
    if (this.talking) { this.gt -= dt; if (this.gt <= 0) { this.gt = 1.1 + Math.random() * 1.6; this.gest = Math.random() < .3 ? null : 'talk' + (1 + Math.floor(Math.random() * 4)); } } else this.gest = null;
    const po = POSE[this.v > .4 ? 'idle' : this.pose] || {}, busy = !!(po.armR || po.armL), ge = this.gest && (!busy || this.gest === 'talk4') ? POSE[this.gest] : null;
    for (const n of N) { const q = (ge && ge[n]) || po[n] || BASE[n] || [0, 0, 0]; tg[n] = [q[0], q[1], q[2]]; }
    let drop = po.drop || 0;
    if (w > .01) { const s = Math.sin(this.ph), c = Math.cos(this.ph), A = (.52 + r * .22) * w, add = (n, i, v) => { tg[n][i] += v; };
      add('legL', 0, -s * A); add('legR', 0, s * A); add('shinL', 0, w * (.14 + (.6 + r * .5) * Math.max(0, c))); add('shinR', 0, w * (.14 + (.6 + r * .5) * Math.max(0, -c))); add('footL', 0, -s * .2 * w); add('footR', 0, s * .2 * w);
      add('armR', 0, -s * .5 * w * (1 + r * .5)); add('armL', 0, s * .5 * w * (1 + r * .5)); add('foreR', 0, -.12 * w - r * .9); add('foreL', 0, -.12 * w - r * .9); add('hips', 1, s * .07 * w); add('spine', 1, -s * .14 * w); add('spine', 0, .05 * w + r * .14); drop += (Math.abs(c) - .6) * .03 * w; add('hips', 2, c * .03 * w);
      if (this.onStep) { const q = Math.floor(this.ph / PI + .5); if (q !== this.stepN) { if (this.stepN !== undefined && w > .4) this.onStep(this); this.stepN = q; } } }
    const st = S.still ? 0 : 1, br = Math.sin(t * 1.7) * st; tg.chest[0] += br * .014; tg.spine[2] += Math.sin(t * .37) * .014 * (1 - w) * st; tg.armL[2] += br * .012; tg.armR[2] -= br * .012; tg.head[0] += Math.sin(t * .6) * .022 * st; tg.head[2] += Math.sin(t * .5) * .02 * st;
    if (this.pose === 'twist' && w < .2) { const a = t * 5.2; tg.foreL[0] += Math.sin(a) * .28; tg.foreR[0] += Math.sin(a + 2.6) * .28; tg.foreL[2] += Math.cos(a) * .26; tg.foreR[2] -= Math.cos(a + .6) * .26; }
    if (this.pose === 'rub') { tg.armR[2] += Math.sin(t * 4.4) * .34; tg.spine[1] += Math.sin(t * 4.4) * .07; } if (this.pose === 'cheer') { tg.armL[0] += Math.sin(t * 9) * .15; tg.armR[0] += Math.sin(t * 9 + 1) * .15; drop += Math.abs(Math.sin(t * 7)) * .05; }
    if (this.talking) { tg.head[0] += Math.sin(t * 5.1) * .035 + Math.sin(t * 2.3) * .03; tg.head[1] += Math.sin(t * 1.9) * .05; }
    /* looking at somebody, or at a point */
    let ly = 0, lx = 0; if (this.look) { const L = this.look.eye ? this.look.eye(_v) : _v.set(...this.look), dx = L.x - this.pos.x, dz = L.z - this.pos.z, e = 1.62 * this.sc * (.6 + this.legK * .4), dy = L.y - (this.pos.y + e), a = S.wrap(Math.atan2(dx, dz) - this.g.rotation.y); if (Math.abs(a) < 2.2) { ly = clamp(a, -1.1, 1.1); if (S.busy) { const w = S.wrap(this.g.rotation.y); ly = clamp(w + ly, -1, 1) - w; ly = clamp(ly, -1.1, 1.1); } lx = clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -.6, .7); } }
    this.lk[0] = damp(this.lk[0], ly, 5, dt); this.lk[1] = damp(this.lk[1], lx, 5, dt); tg.head[1] += this.lk[0] * .62; tg.neck[1] += this.lk[0] * .3; tg.head[0] += this.lk[1] * .75;
    const K = this.snap ? 1e3 : 9; for (const n of N) { const c = this.cur[n], q = tg[n], k = /^(leg|shin|foot)/.test(n) ? K * 2 : K; for (let i = 0; i < 3; i++) c[i] = damp(c[i], q[i], k, dt); B[n].rotation.set(...c); }
    this.drop = damp(this.drop, drop, K, dt); B.hips.position.y = B.hips.userData.rest.y + this.drop * this.legK - .003 * (1 + br); this.snap = false;
    if (B.sc1) { const f = st * (1 + w * 1.6); B.sc1.rotation.set(0, Math.sin(t * (1.9 + w * 3)) * .14 * f, Math.sin(t * 1.4) * .1 * f + w * .1 - (this.fy = damp(this.fy || 0, this.fly || 0, 8, dt)) * .75); B.sc2.rotation.set(0, Math.sin(t * (1.9 + w * 3) - 1) * .24 * f, Math.sin(t * 1.4 - .9) * .18 * f); }
    if (B.bag) B.bag.rotation.x = Math.sin(this.ph) * .12 * w;
    /* face */
    this.bl -= dt; let lid = 1; if (this.bl < .16) { lid = Math.max(.06, Math.abs(this.bl - .08) / .08); if (this.bl <= 0) this.bl = 1.6 + Math.random() * 3.6; } if (this.shut) lid = .06;
    const f = S.MOODS[this.face] || S.MOODS.easy, c = this.fc; for (let i = 0; i < 6; i++) c[i] = damp(c[i], f[i], 11, dt);
    this.mo = damp(this.mo, this.talking ? Math.max(0, .3 + Math.sin(t * 17) * .5 + Math.sin(t * 11.3) * .45) : this.face === 'amazed' ? .55 : 0, 22, dt); const R = b => b.userData.rest;
    for (const [s, L] of [[1, 'L'], [-1, 'R']]) { B['brow' + L].position.y = R(B['brow' + L]).y + c[0]; B['brow' + L].rotation.z = -s * c[1]; B['eye' + L].scale.y = Math.max(.06, c[2] * lid); }
    B.head.rotation.z += c[5]; const o = clamp(this.mo * 1.25); B.gape.scale.setScalar(Math.max(.001, smooth(.12, .7, o))); B.gape.scale.y *= .55 + o * .6; B.mouth.scale.set(c[3] * (1 - o), c[4] * (1 - o) || .001, 1); if (o > .3) B.mouth.scale.setScalar(.001);
  }
};

/* ---------- Quibble. He does not walk: he goes to ink, runs along the ground and stands up again ---------- */
S.qsize = () => S.val('qs') || (S.is('drawn') ? 1.2 : 1.36);
const splat = () => { const k = new S.Kit(9), r = S.rng(21), p = []; for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2, R = .3 * (1 + .16 * Math.sin(a * 3 + 1) + .1 * Math.sin(a * 5) + (r() - .5) * .08); p.push([Math.cos(a) * R, Math.sin(a) * R * .8]); } k.shape(0, .012, 0, p, .022, INK, { rx: -PI / 2, fx: 1, seg: 1 }); for (const s of [-1, 1]) { k.ball(s * .075, .05, .06, .05, '#fffdf4', { fx: 1, s: [.9, 1, .9] }); k.ball(s * .07, .062, .1, .02, INK, { fx: 1 }); } return k.mesh(S.mat({ fin: 1 })); };
S.Quibble = class {
  constructor(o = {}) {
    const h = S.quibble(); this.b = h.B; this.mesh = h.m; this.key = 'quibble'; this.g = new T.Group(); this.cat = h.o; this.puddle = splat(); this.g.add(this.cat, this.puddle); this.pos = this.g.position; this.ry = 0; this.m = o.melted ? 1 : 0; this.t = 3; this.bl = 2; this.lk = [0, 0]; this.mo = 0; this.lid = 0; this.face = this.mood = 'easy'; this.look = null; this.to = null; this.sc = S.qsize(); this.hopT = 0; this.shape();
  }
  place(x, z, ry, y) { this.pos.set(x, y === undefined ? S.floorAt(x, z) : y, z); if (ry !== undefined) this.ry = this.g.rotation.y = ry; this.to = null; return this; }
  faceTo(x, z, cheat = 0) { let a = Math.atan2(x - this.pos.x, z - this.pos.z); if (cheat) a += S.wrap(-a) * cheat; this.ry = a; } turn(a) { this.ry = a; }
  eye(out = new T.Vector3()) { this.b.eyeL.updateWorldMatrix(true, false); return out.setFromMatrixPosition(this.b.eyeL.matrixWorld).setX(this.pos.x); }
  go(x, z) { if (Math.hypot(this.pos.x - x, this.pos.z - z) < .1) return Promise.resolve(true); this.to = [x, z]; if (this.done) this.done(false); return new Promise(r => { this.done = r; }); }
  shape() { const m = this.m, s = this.sc, up = 1 - smooth(.15, .75, m); this.cat.visible = up > .03; this.cat.scale.set(s * (1 + (1 - up) * .5), s * Math.max(.03, up), s * (1 + (1 - up) * .5)); const q = smooth(.25, .8, m); this.puddle.visible = q > .02; this.puddle.scale.setScalar(Math.max(.02, q) * s); }
  update(dt) {
    this.t += dt; const t = this.t, B = this.b, st = S.still ? 0 : 1; this.sc = damp(this.sc, S.qsize() * (this.big || 1), 1.2, dt);
    const m0 = this.m; if (this.to || this.melt) this.m = Math.min(1, this.m + dt * 3.6); else this.m = Math.max(0, this.m - dt * 3); if (m0 === 0 && this.m > 0) S.A.play('melt'); if (m0 > .5 && this.m <= .5) S.A.play('unmelt');
    if (this.to && this.m > .7) { const dx = this.to[0] - this.pos.x, dz = this.to[1] - this.pos.z, l = Math.hypot(dx, dz), v = (l > 4 ? 6.5 : 4.2) * dt; this.ry = Math.atan2(dx, dz); this.g.rotation.y = S.dampAngle(this.g.rotation.y, this.ry, 14, dt); if (l <= v) { this.pos.x = this.to[0]; this.pos.z = this.to[1]; this.to = null; if (this.after !== undefined) this.ry = this.after; const f = this.done; this.done = null; if (f) S.wait(.25).then(() => f(true)); } else { this.pos.x += dx / l * v; this.pos.z += dz / l * v; } this.pos.y = S.floorAt(this.pos.x, this.pos.z); }
    this.shape(); this.g.rotation.y = S.dampAngle(this.g.rotation.y, this.ry, 7, dt);
    let ly = 0, lx = 0; if (this.look) { const L = this.look.eye ? this.look.eye(_v) : _v.set(...this.look), dx = L.x - this.pos.x, dz = L.z - this.pos.z, a = S.wrap(Math.atan2(dx, dz) - this.g.rotation.y); if (Math.abs(a) < 2.4) { ly = clamp(a, -1.2, 1.2); if (S.busy) { const w = S.wrap(this.g.rotation.y); ly = clamp(clamp(w + ly, -.72, .72) - w, -1.2, 1.2); } lx = clamp(-Math.atan2(L.y - this.pos.y - .6 * this.sc, Math.hypot(dx, dz)), -.5, .4); } }
    this.lk[0] = damp(this.lk[0], ly, 5, dt); this.lk[1] = damp(this.lk[1], lx, 5, dt);
    B.head.rotation.set(this.lk[1] + Math.sin(t * .7) * .03 * st + (this.talking ? Math.sin(t * 5) * .05 : 0), this.lk[0] + Math.sin(t * .47) * .1 * st, Math.sin(t * .8) * .06 * st);
    B.t1.rotation.y = Math.sin(t * 1.3) * .1 * st; B.t2.rotation.z = Math.sin(t * 1.3 + .7) * .13 * st; B.t3.rotation.z = Math.sin(t * 1.3 + 1.4) * .22 * st + (this.draws ? Math.sin(t * 14) * .3 : 0); if (this.draws) B.t2.rotation.x = Math.sin(t * 9) * .2; else B.t2.rotation.x = 0; const br = Math.sin(t * 2.1) * st; B.body.scale.set(1 - br * .012, 1 + br * .016, 1 - br * .012);
    this.bl -= dt; let e = 1; if (this.bl < .24) { e = Math.max(.07, Math.abs(this.bl - .12) / .12); if (this.bl <= 0) this.bl = 2 + Math.random() * 4; }
    const F = { easy: [0, 0, 1], pleased: [-.004, .1, .86], worried: [.012, -.35, 1.05], cross: [-.012, .42, .86], amazed: [.036, 0, 1.2] }[this.face] || [0, 0, 1]; this.fc = (this.fc || [...F]).map((q, i) => damp(q, F[i], 11, dt));
    for (const [s, L] of [[1, 'L'], [-1, 'R']]) { B['eye' + L].scale.setScalar(this.fc[2]); B['eye' + L].scale.y *= e; const l = B['lid' + L]; l.position.y = l.userData.rest.y + this.fc[0]; l.rotation.z = s * this.fc[1]; }
    this.mo = damp(this.mo, this.talking ? Math.max(0, .35 + Math.sin(t * 16) * .6) : 0, 22, dt); B.gape.scale.setScalar(Math.max(.001, clamp(this.mo * 1.3)));
  }
};

/* ---------- things that talk: built from a few pieces, each turned about its own middle ---------- */
const piece = (fn, mat, o = {}) => { const k = new S.Kit(o.seed || 7); fn(k); return k.mesh(mat); };
const at = (g, m, x, y, z) => { m.position.set(x, y, z); g.add(m); return m; };
S.Thing = class {
  constructor(key) { this.key = key; this.g = new T.Group(); this.pos = this.g.position; this.ry = 0; this.t = 1; this.bl = 2; this.mo = 0; this.face = this.mood = 'easy'; this.fc = [0, 0, 1]; this.fixed = true; this.pose = this.rest = 'idle'; this.lk = 0; }
  place(x, z, ry, y) { this.pos.set(x, y === undefined ? S.floorAt(x, z) : y, z); if (ry !== undefined) this.ry = this.g.rotation.y = ry; return this; }
  faceTo() {} turn(a) { this.ry = a; } eye(out = new T.Vector3()) { this.at.updateWorldMatrix(true, false); return out.setFromMatrixPosition(this.at.matrixWorld); }
  update(dt) {
    this.t += dt; const t = this.t; this.bl -= dt; let e = 1; if (this.bl < .2) { e = Math.max(.08, Math.abs(this.bl - .1) / .1); if (this.bl <= 0) this.bl = 2 + Math.random() * 4; }
    const F = { easy: [0, 0, 1], pleased: [.03, .12, .92], worried: [.03, .4, 1.05], cross: [-.03, -.42, .85], amazed: [.08, .1, 1.25] }[this.face] || [0, 0, 1]; for (let i = 0; i < 3; i++) this.fc[i] = damp(this.fc[i], F[i], 10, dt);
    if (this.eyes) for (const q of this.eyes) q.scale.set(this.fc[2], this.fc[2] * e, 1); if (this.brows) this.brows.forEach((b, i) => { b.position.y = b.userData.y + this.fc[0] * this.k; b.rotation.z = (i ? 1 : -1) * this.fc[1]; });
    this.mo = damp(this.mo, this.talking ? Math.max(.05, .35 + Math.sin(t * 15) * .4 + Math.sin(t * 9.7) * .35) : 0, 20, dt); if (this.gape) this.gape.scale.set(1 - this.mo * .15, Math.max(.05, this.mo), 1);
    this.move(t, dt);
  }
};

/* Something, in the sea. It is only an outline until it is sure of itself */
S.something = () => {
  const p = new S.Thing('something'), M = p.mat = S.mat({ fin: S.is('isdone') ? 1 : .56, rest: 1, own: true, side: T.DoubleSide }), C = '#6f86b8', Y = '#f2c765', g = p.g; p.k = .5; p.sz = 1.15; g.scale.setScalar(p.sz);
  const neck = p.neck = new T.Group(); g.add(neck);
  neck.add(piece(k => { k.lock([[0, -.9, 0], [.02, .4, 0], [.1, 1.25, .1], [.0, 1.75, .3]], .36, .27, C, { seg: 26, rs: 16 }); for (let i = 0; i < 6; i++) k.shape(-.03, -.1 + i * .33, -.36 + Math.max(0, i - 3) * .09, [[0, 0], [-.3, .16], [0, .3]], .06, Y, { ry: PI / 2 }); }, M));
  const head = p.head = new T.Group(); head.position.set(0, 1.78, .34); neck.add(head); p.at = head;
  head.add(piece(k => { k.one(() => { k.ball(0, .06, .08, .4, C, { s: [.98, .82, 1.02] }); k.ball(0, -.06, .5, .27, C, { s: [1.15, .74, 1.1] }); }); for (const s of [-1, 1]) { k.ball(s * .1, .05, .755, .03, INK, { fx: 1 }); k.lock([[s * .22, .32, -.08], [s * .3, .55, -.14], [s * .27, .74, -.1]], .055, .02, Y); k.ball(s * .27, .76, -.1, .06, RED); k.ball(s * .3, -.04, .34, .08, '#ef9f8a', { s: [.5, .7, 1] }); } }, M));
  p.eyes = [1, -1].map(s => at(head, piece(k => { k.ball(0, 0, 0, .13, '#fffdf4', { fx: 1, s: [.9, 1.15, .6] }); k.ball(s * -.02, -.01, .07, .055, INK, { fx: 1, s: [.9, 1.2, .5] }); k.ball(s * -.02 + .02, .03, .1, .018, '#ffffff', { fx: 1 }); }, S.mat({ fin: 1 })), s * .17, .27, .38));
  p.brows = [1, -1].map(s => { const m = at(head, piece(k => k.lock([[-.09, 0, 0], [0, .03, .01], [.09, 0, 0]], .024, .024, INK, { fx: 1 }), S.mat({ fin: 1 })), s * .18, .47, .4); m.userData.y = .47; return m; });
  p.gape = at(head, piece(k => { k.ball(0, 0, 0, .15, '#5a2330', { fx: 1, s: [1.1, .8, .35] }); k.ball(0, -.05, .03, .08, RED, { fx: 1, s: [1, .6, .3] }); }, S.mat({ fin: 1 })), 0, -.15, .7);
  p.humps = [[1.5, .62, -.2], [2.9, .48, -.45]].map(([x, r, z]) => at(g, piece(k => { k.ring(0, -.12, 0, r, r * .42, C, { seg: 34, ts: 14, arc: PI }); k.shape(-.13, r * 1.42 - .2, -.03, [[0, 0], [.14, .32], [.28, 0]], .06, Y); }, M), x, 0, z));
  p.tail = at(g, piece(k => { k.lock([[0, -.3, 0], [.1, .4, 0], [.4, .8, 0]], .15, .05, C); k.shape(.4, .7, -.03, [[0, 0], [-.16, .4], [.1, .28], [.42, .36], [.16, 0]], .06, Y); }, M), 4.0, 0, -.6);
  p.move = (t, dt) => { const s = S.still ? 0 : 1; p.shy = damp(p.shy === undefined ? 1 : p.shy, S.is('isdone') ? 0 : 1, 1.4, dt); neck.position.y = Math.sin(t * .9) * .07 * s - p.shy * .38; neck.rotation.z = Math.sin(t * .6) * .03 * s; neck.rotation.x = p.shy * .05; let a = 0; if (p.look && p.look.eye) { p.look.eye(_v); a = clamp(S.wrap(Math.atan2(_v.x - p.pos.x, _v.z - p.pos.z) - g.rotation.y), -1, 1); } p.lk = damp(p.lk, a, 3, dt); head.rotation.set(.12 + p.shy * .12 + (p.talking ? Math.sin(t * 5) * .04 : 0), p.lk * .8, Math.sin(t * .7) * .06 * s); p.humps.forEach((h, i) => { h.position.y = Math.sin(t * .9 - 1 - i * .9) * .12 * s - .02; }); p.tail.position.y = Math.sin(t * .9 - 3) * .1 * s; p.tail.rotation.z = Math.sin(t * 1.4) * .12 * s; };
  return p;
};

/* the Sun, engraved, with opinions */
S.sun = () => {
  const p = new S.Thing('sun'), M = S.mat({ fin: 1 }), g = p.g, Y = '#f7c948'; p.k = 1.6;
  g.add(piece(k => { k.cyl(0, 0, 0, 2.3, 2.3, .3, Y, { rx: PI / 2, mid: true, seg: 44, fx: 1 }); for (const s of [-1, 1]) k.ball(s * 1.35, -.42, .12, .4, '#ef9f4a', { s: [1, .8, .3], fx: 1 }); k.tube([[-.05, .3, .2], [.24, -.38, .24], [-.1, -.46, .2]], .055, INK, { fx: 1 }); }, M));
  p.rays = piece(k => { for (let i = 0; i < 16; i++) k.at(0, 0, -.1, 0, () => { if (i % 2) k.shape(0, 0, 0, [[-.3, 2.5], [0, 3.9], [.3, 2.5]], .1, Y, { fx: 1 }); else k.tube([[0, 2.55, 0], [.18, 2.95, 0], [-.14, 3.3, 0], [.1, 3.7, 0]], .09, '#ef9f4a', { fx: 1 }); }, 1, 0, i * PI / 8); }, M); g.add(p.rays);
  p.eyes = [1, -1].map(s => at(g, piece(k => { k.ball(0, 0, 0, .33, '#fffdf4', { fx: 1, s: [1.1, .72, .3] }); k.ball(.05, -.02, .09, .15, INK, { fx: 1, s: [1, 1, .3] }); }, M), s * .78, .42, .18));
  p.brows = [1, -1].map(s => { const m = at(g, piece(k => k.lock([[-.42, -.04, 0], [0, .08, .02], [.42, -.04, 0]], .07, .07, INK, { fx: 1 }), M), s * .8, .92, .2); m.userData.y = .92; return m; });
  p.gape = at(g, piece(k => { k.ball(0, 0, 0, .5, '#7a2f2a', { fx: 1, s: [1.1, .75, .2] }); k.ball(0, -.14, .06, .3, RED, { fx: 1, s: [1, .5, .2] }); }, M), .02, -1.1, .2); g.add(piece(k => k.tube([[-.55, -.98, .2], [0, -1.12, .22], [.6, -.92, .2]], .055, INK, { fx: 1 }), M)); p.at = p.gape;
  p.move = t => { const s = S.still ? 0 : 1; p.rays.rotation.z = t * .05 * s; g.rotation.z = Math.sin(t * .4) * .04 * s; };
  return p;
};

/* the Legend: the box in the corner of the map that explains the symbols, up on two legs */
S.legend = () => {
  const p = new S.Thing('legend'), M = S.mat({ fin: 1, rest: 1, side: T.DoubleSide }), g = p.g, PAPER = '#fff3d2', EDGE = '#c98f4a', BLUE = '#33507a'; p.k = .6;
  const legs = [1, -1].map(s => at(g, piece(k => { k.tube([[0, .52, 0], [s * .03, .28, .03], [0, .06, 0]], .035, INK, { fx: 1 }); k.ball(0, .05, .06, .08, '#7a4a3f', { s: [.85, .7, 1.5] }); }, M), s * .2, 0, 0));
  const b = p.bod = new T.Group(); b.position.y = .5; g.add(b);
  b.add(piece(k => {
    const s = new T.Shape(); s.moveTo(-.5, .06); s.quadraticCurveTo(-.58, .7, -.5, 1.34); s.quadraticCurveTo(-.3, 1.46, 0, 1.4); s.quadraticCurveTo(.3, 1.46, .5, 1.34); s.quadraticCurveTo(.58, .7, .5, .06); s.quadraticCurveTo(.25, -.04, 0, .03); s.quadraticCurveTo(-.25, -.04, -.5, .06);
    k.shape(0, 0, -.06, s, .12, EDGE); k.at(0, .09, 0, 0, () => k.shape(0, 0, .03, s, .045, PAPER), [.87, .88, 1]);
    for (const q of [-1, 1]) { k.cyl(q * .5, 0, 0, .085, .085, 1.42, EDGE, { seg: 14 }); k.ball(q * .5, 1.46, 0, .1, BRASS); k.ball(q * .5, -.02, 0, .1, BRASS); }
    /* symbols across his front */
    k.at(-.26, .46, .08, 0, () => { k.box(0, 0, 0, .13, .1, .02, RED, { fx: 1, j: 0 }); k.shape(0, .1, -.01, [[-.09, 0], [0, .08], [.09, 0]], .02, BLUE, { fx: 1 }); }); k.at(-.26, .28, .08, 0, () => { k.cyl(0, 0, 0, .055, .005, .13, '#4a8a7c', { fx: 1, seg: 8 }); }); k.at(-.26, .13, .08, 0, () => k.tube([[-.08, 0, 0], [-.04, .04, 0], [0, 0, 0], [.04, .04, 0], [.08, 0, 0]], .012, BLUE, { fx: 1 }));
    for (const y of [.5, .32, .16]) for (let i = 0; i < 2; i++) k.box(-.02 + (i ? -.03 : .04), y + .045 - i * .05, .085, i ? .22 : .34, .014, .012, INK, { fx: 1, j: 0 });
    /* a nose and a splendid moustache */
    k.ball(0, .92, .13, .07, '#e9a07a', { s: [1, .85, 1] }); k.one(() => { for (const q of [-1, 1]) k.lock([[q * .01, .85, .13], [q * .14, .82, .14], [q * .27, .84, .11], [q * .33, .92, .09]], .055, .012, '#fffdf4', { bulge: .45 }); });
    /* a tower for a hat, as on the symbol for "castle" */
    k.at(0, 1.4, 0, 0, () => { k.box(0, 0, 0, .42, .2, .16, '#8d93bb', { j: .004 }); for (const q of [-.16, 0, .16]) k.box(q, .2, 0, .09, .08, .16, '#8d93bb', { j: .003 }); k.box(0, .02, .085, .07, .11, .01, INK, { fx: 1, j: 0 }); k.cyl(.0, .28, 0, .012, .012, .26, INK, { seg: 8, fx: 1 }); k.shape(.01, .42, -.005, [[0, 0], [.2, .05], [0, .11]], .012, RED, { fx: 1 }); });
  }, M));
  p.eyes = [1, -1].map(s => at(b, piece(k => { k.ball(0, 0, 0, .068, '#fffdf4', { fx: 1, s: [.95, 1.1, .4] }); k.ball(s * -.01, -.005, .024, .03, INK, { fx: 1, s: [1, 1.1, .4] }); }, M), s * .13, 1.03, .09));
  p.brows = [1, -1].map(s => { const m = at(b, piece(k => k.lock([[-.075, 0, 0], [0, .03, .01], [.075, -.005, 0]], .026, .018, '#fffdf4'), M), s * .14, 1.17, .1); m.userData.y = 1.17; return m; });
  p.gape = at(b, piece(k => k.ball(0, 0, 0, .06, '#5a2330', { fx: 1, s: [1.2, .8, .3] }), M), 0, .755, .095); p.at = p.eyes[0];
  const arm = (s, stick) => { const a = new T.Group(); a.position.set(s * .53, .82, .02); b.add(a); a.add(piece(k => { k.tube([[0, 0, 0], [s * .16, -.16, .06], [s * .12, -.3, .2]], .032, INK, { fx: 1 }); k.ball(s * .12, -.31, .22, .062, '#fffdf4'); if (stick) k.at(s * .12, -.31, .24, 0, () => { k.cyl(0, -.3, 0, .018, .012, 1.15, '#8a5a48', { seg: 8 }); k.ball(0, .86, 0, .03, RED); }, 1, .2, -.1); }, M)); return a; };
  p.armL = arm(1, true); p.armR = arm(-1);
  p.move = (t, dt) => { const s = S.still ? 0 : 1; let a = 0; if (p.look && p.look.eye) { p.look.eye(_v); a = clamp(S.wrap(Math.atan2(_v.x - p.pos.x, _v.z - p.pos.z) - p.ry), -.45, .12); } p.lk = damp(p.lk, a, 4, dt); g.rotation.y = p.ry + p.lk; b.rotation.z = Math.sin(t * 1.1) * .03 * s; b.position.y = .5 + Math.abs(Math.sin(t * (p.talking ? 6 : 1.6))) * (p.talking ? .02 : .01) * s; p.armR.rotation.x = damp(p.armR.rotation.x, p.talking ? -.5 + Math.sin(t * 3) * .35 : 0, 8, dt); p.armL.rotation.x = damp(p.armL.rotation.x, p.talking ? Math.sin(t * 2.2) * .12 : 0, 8, dt); };
  return p;
};
}
