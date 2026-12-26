'use strict';
/* Characters. Each is one skinned mesh modelled in code and posed by turning its bones. */
{
const S = window.UM, T = THREE, { smooth, lerp, clamp } = S;

class Skin extends S.Kit {
  constructor(seed, bones) { super(seed); this.bones = bones; this.names = Object.keys(bones); this.ix = {}; this.names.forEach((n, i) => this.ix[n] = i); this.SI = []; this.SW = []; this.w = () => [[this.names[0], 1]]; }
  raw(...a) {
    const s = this.P.length; super.raw(...a);
    for (let i = s; i < this.P.length; i += 3) { const w = this.w(this.P[i], this.P[i + 1], this.P[i + 2]).filter(q => q[1] > .001).sort((p, q) => q[1] - p[1]).slice(0, 4), t = w.reduce((x, q) => x + q[1], 0); for (let k = 0; k < 4; k++) { const q = w[k]; this.SI.push(q ? this.ix[q[0]] : 0); this.SW.push(q ? q[1] / t : 0); } }
    return this;
  }
  on(b, fn) { const o = this.w; this.w = typeof b === 'string' ? () => [[b, 1]] : b; fn(this); this.w = o; return this; }
  bake() { const g = this.mesh().geometry; g.setAttribute('skinIndex', new T.Uint16BufferAttribute(this.SI, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(this.SW, 4)); return { g, names: this.names, bones: this.bones }; }
}
/* each body is modelled once and then reused */
const BAKED = new Map();
const instance = (key, make, fin = 1) => {
  let c = BAKED.get(key); if (!c) { const d = S.detail; S.detail = .76; c = make().bake(); S.detail = d; BAKED.set(key, c); }
  const B = {}, list = c.names.map(n => { const [p, x, y, z] = c.bones[n], b = B[n] = new T.Bone(); b.name = n; const q = p ? c.bones[p] : [0, 0, 0, 0]; b.position.set(x - q[1], y - q[2], z - q[3]); if (p) B[p].add(b); b.userData.rest = b.position.clone(); return b; });
  const m = new T.SkinnedMesh(c.g, S.mat({ fin, rest: 1, side: T.DoubleSide })); m.add(...list.filter(b => !b.parent)); m.updateMatrixWorld(true); m.bind(new T.Skeleton(list)); m.frustumCulled = false; m.userData.cast = true;
  const o = new T.Group(); o.add(m); return { o, m, B, names: c.names };
};

/* ---------- people. Everybody shares one skeleton and one set of moods ---------- */
const HB = { hips: [null, 0, .62, 0], spine: ['hips', 0, .74, 0], chest: ['spine', 0, .86, 0], neck: ['chest', 0, 1.0, 0], head: ['neck', 0, 1.05, 0],
  armL: ['chest', .115, .965, 0], foreL: ['armL', .165, .79, 0], handL: ['foreL', .185, .625, .01], armR: ['chest', -.115, .965, 0], foreR: ['armR', -.165, .79, 0], handR: ['foreR', -.185, .625, .01],
  legL: ['hips', .062, .6, 0], shinL: ['legL', .066, .34, 0], footL: ['shinL', .068, .09, 0], legR: ['hips', -.062, .6, 0], shinR: ['legR', -.066, .34, 0], footR: ['shinR', -.068, .09, 0],
  eyeL: ['head', .068, 1.235, .165], eyeR: ['head', -.068, 1.235, .165], browL: ['head', .07, 1.31, .165], browR: ['head', -.07, 1.31, .165], mouth: ['head', 0, 1.135, .17], gape: ['head', 0, 1.128, .158], bag: ['hips', .19, .66, -.02], sc1: ['chest', -.03, 1.0, -.1], sc2: ['sc1', -.2, .97, -.2] };
const HY = 1.225, RED = '#e5452f', TEAL = '#1f6d7a', CREAM = '#fbf3dc', BOOT = '#6b3f3a', MUST = '#eeb23c', BRASS = '#f3c84b', INK = '#1b1a2c', NAVY = '#33507a';
const torso = (x, y) => y < .7 ? [['hips', 1]] : y < .82 ? [['hips', 1 - smooth(.7, .8, y)], ['spine', smooth(.7, .8, y)]] : [['spine', 1 - smooth(.82, .92, y)], ['chest', smooth(.82, .92, y)]];
const skirt = (x, y) => { if (y > .64) return torso(x, y); const a = smooth(.64, .3, y) * .62, l = smooth(-.12, .12, x); return [['hips', 1 - a], ['legL', a * l], ['legR', a * (1 - l)]]; };
const arm = s => (x, y) => { const e = smooth(.84, .74, y), w = smooth(.655, .615, y), c = smooth(.93, .99, y) * .5; return [['chest', c], ['arm' + s, (1 - e) * (1 - c)], ['fore' + s, e * (1 - w)], ['hand' + s, w]]; };
const leg = s => (x, y) => { const k = smooth(.39, .29, y), f = smooth(.13, .07, y), h = smooth(.56, .62, y) * .5; return [['hips', h], ['leg' + s, (1 - k) * (1 - h)], ['shin' + s, k * (1 - f)], ['foot' + s, f]]; };
/* everyone is modelled at one size, then stretched: legs, body and head each have their own scale */
const stretch = (leg, body, wide, head) => p => { const [x, y, z] = p, a = .6 * leg, b = a + .43 * body; if (y > 1.03) return [x * head, b + (y - 1.03) * head, z * head]; const w = lerp(wide, 1, smooth(.5, .2, y)) * lerp(1, head, smooth(.98, 1.03, y)); return [x * w, y < .6 ? y * leg : a + (y - .6) * body, z * w]; };
const LOOKS = {
  coat: { kind: 'coat', kit: 1, skin: '#a9683f', nose: '#8a5233', hair: '#231f38', cheek: '#c4664a', sleeve: '#3d4794', cuff: '#e9dcc0', boot: '#4a3040', bootTop: '#6d4a56', legs: 'trousers', leg: '#d9b27a', main: '#3d4794', dark: '#2c2e70', stretch: stretch(1.34, 1.12, .95, .86) },
  frank: { kind: 'stout', skin: '#eab891', nose: '#c98c68', hair: '#f4efe6', cheek: '#e8836c', sleeve: RED, cuff: BRASS, boot: '#3a2f45', bootTop: '#5a4a66', legs: 'stockings', a: '#6d6a94', b: '#8c89b0', stretch: stretch(.8, .94, 1.42, 1.04) },
  pip: { kind: 'cape', skin: '#f2c9a4', nose: '#d99a72', hair: '#d0672f', cheek: '#f0957a', sleeve: '#fbf3dc', cuff: '#3f8f8b', boot: '#c8453a', bootTop: '#e58a6a', legs: 'breeches', a: '#3f8f8b', b: '#fbf3dc', main: '#f3b92f', dark: '#c98a1c', band: '#d99a22', breech: '#5d8a5f', breechTop: '#7da97a', stretch: stretch(.74, .8, .9, 1.0) },
  crumb: { kind: 'baker', skin: '#f0c19c', nose: '#d58d6c', hair: '#7a4128', cheek: '#ee9478', sleeve: '#cfe0e6', cuff: '#a9c7d2', boot: '#5a3d36', bootTop: '#7a5548', legs: 'trousers', leg: '#6b5a86', stretch: stretch(.96, 1.12, 1.5, 1.08) },
  ottoline: { kind: 'coat', skin: '#a9683f', nose: '#8a5233', hair: '#f1ebe0', cheek: '#c4664a', sleeve: '#6b5590', cuff: '#e9dcc0', boot: '#4a3040', bootTop: '#6d4a56', legs: 'trousers', leg: '#8d93bb', main: '#6b5590', dark: '#4c3a6d', scarf: '#2f8f88', scarf2: '#246f6c', band: '#e9a24c', brow: '#f1ebe0', stretch: stretch(1.24, 1.04, 1.06, .9) },
  draft: { kind: 'coat', skin: '#ffffff', nose: '#ffffff', hair: '#ffffff', cheek: '#ffffff', sleeve: '#ffffff', cuff: '#ffffff', boot: '#ffffff', bootTop: '#ffffff', legs: 'trousers', leg: '#ffffff', main: '#ffffff', dark: '#ffffff', hat: 1, plain: 1, stretch: stretch(1.62, 1.24, .92, .84) }
};
/* a ribbon of cloth along a path */
const ribbon = (k, pts, w, col, o = {}) => { const c = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n = o.n || 16, P = [], N = [], I = [], q = new T.Vector3(), t = new T.Vector3(), up = new T.Vector3(0, 1, .25).normalize(), m = new T.Vector3(); for (let i = 0; i <= n; i++) { c.getPointAt(i / n, q); c.getTangentAt(i / n, t); m.crossVectors(t, up).normalize(); const h = w * (.75 + .35 * i / n) / 2; P.push(q.x + up.x * h, q.y + up.y * h, q.z + up.z * h, q.x - up.x * h, q.y - up.y * h, q.z - up.z * h); N.push(m.x, m.y, m.z, m.x, m.y, m.z); if (i < n) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } k.raw(P, N, I, col, new T.Matrix4(), o); };

const body = look => {
  const L0 = LOOKS[look], kind = L0.kind, k = new Skin(3, JSON.parse(JSON.stringify(HB))), { skin: SKIN, hair: HAIR } = L0, FACE = S.nextLine(), HID = S.nextLine();
  /* legs and boots */
  for (const [s, L] of [[1, 'L'], [-1, 'R']]) {
    const x = s * .067;
    k.on(leg(L), () => {
      if (L0.legs === 'trousers') { k.loft([[.27, .066, .07, x], [.42, .066, .07, s * .068], [.56, .078, .09, s * .06], [.66, .08, .1, s * .04]], L0.leg, { seg: 20, capA: true }); k.loft([[.255, .073, .077, x], [.3, .072, .076, x]], L0.plain ? L0.leg : kind === 'baker' ? '#7d6b99' : '#efd3a2', { seg: 20, capA: true, capB: true }); }
      else k.one(() => { for (let i = 0; i < 6; i++) { const y = .2 + i * .045; k.loft([[y, .036 + i * .0022, .038 + i * .0022, x], [y + .046, .038 + i * .0022, .04 + i * .0022, x]], i % 2 ? L0.b : L0.a, { seg: 14 }); } });
      k.loft([[.07, .05, .056, x, 0], [.13, .05, .054, x, -.004], [.2, .056, .06, x, -.004], [.235, .062, .066, x, -.004]], L0.boot, { seg: 18 });
      k.loft([[.222, .066, .07, x, -.004], [.25, .067, .071, x, -.004]], L0.bootTop, { seg: 18, capB: true, capA: true });
      if (L0.legs === 'breeches') { k.loft([[.44, .066, .07, s * .068], [.5, .078, .085, s * .068], [.6, .084, .098, s * .055], [.66, .08, .1, s * .04]], L0.breech, { seg: 18, capA: true }); k.loft([[.425, .07, .074, s * .068], [.452, .071, .075, s * .068]], L0.breechTop, { seg: 18, capA: true, capB: true }); }
    });
    k.on('foot' + L, () => { k.ball(x, .062, .055, .066, L0.boot, { s: [.86, .72, 1.42] }); k.loft([[0, .058, .102, x, .045], [.026, .06, .105, x, .045]], '#2c2030', { capA: true, capB: true, seg: 22 }); for (let i = 0; i < 3; i++) k.tube([[x - .026, .1 + i * .024, .062 - i * .011], [x, .112 + i * .024, .066 - i * .009], [x + .026, .1 + i * .024, .062 - i * .011]], .005, CREAM, { rs: 5 }); });
    k.on(arm(L), () => { const f = kind === 'coat' ? 1.14 : kind === 'baker' ? 1.2 : 1; k.lock([[s * .108, .965, 0], [s * .16, .8, 0], [s * .182, .665, .004]], .048 * f, .038 * f, L0.sleeve, { seg: 14, rs: 12 }); k.loft([[.642, .044 * f, .044 * f, s * .183, .004], [.685, .047 * f, .047 * f, s * .181, .003]], L0.cuff, { capA: true, capB: true, seg: 16 }); });
    if (kind === 'baker') { k.on('hand' + L, () => { k.one(() => { k.ball(s * .19, .565, .012, .066, RED, { s: [.68, 1.25, 1] }); k.lock([[s * .182, .6, .05], [s * .172, .565, .09]], .028, .024, RED); }); k.loft([[.615, .054, .058, s * .187, .008], [.652, .057, .06, s * .186, .006]], '#fbf3dc', { capA: true, capB: true, seg: 16 }); }); continue; }
    k.on('hand' + L, () => k.one(() => { k.ball(s * .187, .607, .01, .04, SKIN, { s: [.72, 1, .92] }); k.lock([[s * .178, .622, .034], [s * .17, .592, .056]], .015, .012, SKIN); for (let i = 0; i < 3; i++) k.lock([[s * .192, .585, .03 - i * .02], [s * .186, .55, .034 - i * .02]], .015, .0125, SKIN); }));
  }
  /* clothes */
  if (kind === 'cape') {
    k.on(torso, () => { k.loft([[.575, .112, .1], [.62, .124, .108], [.675, .122, .106]], L0.breech, { capA: true }); k.loft([[.67, .118, .102], [.7, .12, .104], [.78, .108, .095], [.88, .118, .098], [.96, .115, .09], [1.0, .066, .062], [1.03, .056, .056]], CREAM, { capA: true }); k.loft([[.655, .13, .113], [.695, .129, .112]], BOOT, { capA: true, capB: true }); k.box(0, .65, .113, .05, .05, .012, BRASS, { j: .002 }); });
    k.on((x, y) => { const q = smooth(.08, .2, Math.abs(x)) * smooth(.97, .84, y) * .45; return [['chest', 1 - q], [x > 0 ? 'armL' : 'armR', q]]; }, () => {
      k.loft([[1.015, .07, .07, 0, 0], [.985, .125, .1, 0, 0], [.955, .184, .132, 0, -.002], [.91, .21, .155, 0, -.006], [.85, .226, .178, 0, -.011], [.77, .25, .205, 0, -.018]], L0.main, { fold: .055, folds: 8, seg: 56 });
      k.loft([[.94, .16, .11, 0, 0], [.86, .2, .152, 0, -.01], [.774, .236, .19, 0, -.018]], L0.dark, { fold: .055, folds: 8, seg: 56 });
      k.loft([[.99, .105, .098, 0, .002], [1.02, .078, .078, 0, .002], [1.055, .085, .085, 0, 0]], L0.dark, { seg: 26 }); k.ball(0, .985, .102, .021, BRASS, { s: [1, 1, .6] }); });
  } else if (kind === 'coat') {
    const C = L0.main, D = L0.dark, W = L0.plain, SC = W ? C : L0.scarf || RED;
    k.on(torso, () => k.loft([[.6, .1, .09], [.8, .1, .09], [.96, .1, .085], [1.03, .056, .056]], W ? C : CREAM, { capA: true }));
    k.on(skirt, () => {
      k.loft([[1.0, .078, .075, 0, -.004], [.975, .118, .098, 0, -.002], [.9, .138, .118], [.79, .13, .114], [.695, .128, .113], [.6, .156, .138, 0, -.004], [.46, .188, .168, 0, -.012], [.33, .214, .194, 0, -.02]], C, { fold: .05, folds: 7, seg: 60 });
      k.loft([[.6, .14, .122, 0, -.004], [.46, .176, .154, 0, -.012], [.336, .202, .18, 0, -.02]], D, { fold: .05, folds: 7, seg: 60 });
      k.loft([[.672, .137, .122], [.712, .136, .121]], W ? C : '#7a4a3f', { capA: true, capB: true, seg: 34 }); k.box(0, .668, .118, .054, .048, .014, W ? C : BRASS, { j: .002 });
      /* front edge, buttons and pockets */
      k.tube([[.034, .96, .102], [.036, .8, .117], [.036, .7, .118], [.05, .56, .148], [.062, .345, .184]], .0055, D, { rs: 5, seg: 20 });
      for (const [y, z] of [[.9, .118], [.83, .119], [.76, .116]]) k.ball(-.006, y, z, .0145, W ? C : BRASS, { s: [1, 1, .55], seg: 14, hs: 10 });
      for (const s of [-1, 1]) k.box(s * .118, .565, .106, .082, .038, .02, C, { ry: s * .72, j: .003 });
    });
    /* a turned-up collar, open in front, and the scarf */
    k.on('chest', () => { for (const s of [-1, 1]) k.shape(s * .012, .95, .096, [[0, 0], [s * .1, .06], [s * .108, .108], [s * .035, .07]], .016, C, { ry: s * .42, rx: -.12 });
      k.loft([[.985, .1, .092, 0, -.012], [1.055, .114, .108, 0, -.018]], C, { seg: 30 });
      k.ring(0, 1.012, 0, .073, .032, SC, { rx: Math.PI / 2 + .12, seg: 34, ts: 12 }); k.ring(.004, 1.047, .004, .066, .028, SC, { rx: Math.PI / 2 - .16, ry: .1, seg: 34, ts: 12 }); k.ball(-.05, 1.0, .062, .032, SC, { s: [1, 1.1, .9] }); });
    if (!W) k.on((x, y, z) => { const a = smooth(-.02, -.12, x), b = smooth(-.16, -.36, x); return [['chest', 1 - a], ['sc1', a * (1 - b)], ['sc2', b]]; }, () => {
      const P = [[-.03, 1.02, -.07], [-.12, 1.035, -.15], [-.24, .985, -.2], [-.36, 1.0, -.25], [-.5, .93, -.27]]; ribbon(k, P, .085, SC, { n: 22 }); for (let i = 0; i < 4; i++) k.tube([[-.5, .97 - i * .027, -.268 - i * .004], [-.53, .955 - i * .03, -.276]], .0055, SC, { rs: 5, seg: 3 });
      ribbon(k, [[-.02, 1.0, -.075], [-.09, .95, -.15], [-.17, .87, -.18], [-.24, .8, -.23]], .07, L0.scarf2 || '#c8352c', { n: 14 }); });
  } else if (kind === 'baker') {
    const C = L0.sleeve, A = '#fffaf0', R = [[.42, .168, .162, 0, .006], [.55, .165, .165, 0, .012], [.68, .166, .178, 0, .022], [.78, .166, .182, 0, .026], [.86, .152, .152, 0, .014]];
    k.on((x, y) => y > .56 ? torso(x, y) : [['hips', 1]], () => {
      k.loft([[.55, .148, .14, 0, .006], [.66, .16, .162, 0, .018], [.76, .162, .172, 0, .024], [.86, .148, .144, 0, .012], [.95, .118, .096], [1.0, .078, .07], [1.03, .058, .056]], C, { capA: true, seg: 34 });
      k.panel(R, -1.12, 1.12, A); k.tube(R.map(([y, a, b, , z]) => [Math.sin(-1.12) * a, y, Math.cos(-1.12) * b + z]), .006, '#e6d9bf', { rs: 5 }); k.tube(R.map(([y, a, b, , z]) => [Math.sin(1.12) * a, y, Math.cos(1.12) * b + z]), .006, '#e6d9bf', { rs: 5 });
      k.loft([[.6, .169, .172, 0, .018], [.632, .17, .176, 0, .02]], '#e6d9bf', { seg: 34 }); for (const s of [-1, 1]) k.tube([[s * .1, .86, .118], [s * .092, .95, .082], [s * .06, 1.0, .02]], .013, A, { rs: 6 });
      k.box(.03, .47, .172, .12, .1, .014, A, { j: .003 });
    });
    k.on('chest', () => { k.ring(0, 1.012, 0, .07, .026, RED, { rx: Math.PI / 2 + .1, seg: 30, ts: 10 }); k.lock([[.01, .99, .085], [.035, .94, .115], [.04, .9, .13]], .02, .008, RED); k.lock([[-.01, .99, .085], [-.04, .95, .115], [-.055, .92, .125]], .02, .008, RED); k.ball(0, .992, .086, .022, '#c8352c'); });
  } else {
    const C = RED, D = '#a92c33';
    k.on(torso, () => { k.loft([[.6, .118, .108, 0, .004], [.68, .13, .124, 0, .01], [.78, .132, .132, 0, .012], [.88, .13, .12, 0, .008], [.96, .112, .09], [1.0, .074, .068], [1.03, .058, .056]], C, { capA: true, seg: 34 });
      k.tube([[0, .985, .078], [0, .88, .13], [0, .78, .146], [0, .64, .125]], .005, D, { rs: 5 }); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.ball(s * .036, .925 - i * .07, .116 + Math.sin((i + .6) * .8) * .022, .013, BRASS, { s: [1, 1, .6], seg: 12, hs: 9 });
      k.loft([[1.0, .085, .08], [1.045, .07, .07]], '#fffdf4', { seg: 26 }); k.loft([[.645, .137, .132, 0, .012], [.68, .138, .134, 0, .012]], '#4a3040', { capA: true, capB: true, seg: 34 }); k.box(0, .64, .143, .05, .046, .012, BRASS, { j: .002 }); });
    k.on(skirt, () => { k.loft([[.665, .128, .122, 0, .008], [.58, .152, .146, 0, .006], [.44, .176, .168], [.33, .186, .178]], '#3b4a80', { fold: .045, folds: 13, seg: 78 }); k.loft([[.6, .1, .1], [.336, .17, .165]], '#28335c', { seg: 30 }); });
  }
  /* head: a soft wedge, pointed at the chin. What is drawn on the face shares its line number, so it is not outlined twice */
  const plain = (fn, c = INK) => { const q = new S.Kit(1); fn(q); k.geo(q.mesh().geometry, 0, 0, 0, c, { fx: 1 }); };
  k.on('neck', () => k.cyl(0, .98, 0, .045, .045, .1, L0.nose, { seg: 14 }));
  k.on('head', () => k.one(() => {
    const st = kind === 'stout' || kind === 'baker', g = new T.SphereGeometry(1, 40, 30), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const t = smooth(.25, -1, y), c = Math.exp(-((y + (st ? .42 : .28)) ** 2) * 7); x *= .165 * (1 - (st ? .16 : .36) * t + (st ? .14 : .07) * c); z *= .165 * (1 - .2 * t); if (z > 0) z += .018 * t; p.setXYZ(i, x, HY + y * (kind === 'coat' ? .2 : .19), z); }
    g.computeVertexNormals(); k.geo(g, 0, 0, 0, SKIN);
    for (const s of [-1, 1]) k.ball(s * .162, HY - .012, -.005, .036, SKIN, { s: [.45, 1.1, .8] });
    const n = new T.ConeGeometry(.021, .066, 14, 3), big = kind === 'baker' ? 1.75 : st ? 1.45 : kind === 'coat' ? 1.12 : 1; n.translate(0, .02, 0); k.geo(n, 0, HY - .034, .163, SKIN, { rx: .52, s: [big, 1, 1.25 * big] }); k.ball(0, HY - .033, .176, .0195 * big, st ? (kind === 'baker' ? '#e58a6c' : '#e39a78') : SKIN, { s: [1.1, .8, 1], seg: 14, hs: 10 });
    if (!st && !L0.plain) { const r = S.rng(4); for (let i = 0; i < 14; i++) { const s = i % 2 ? 1 : -1, x = s * (.05 + r() * .055), y = HY - .036 - r() * .026; k.ball(x, y, .1705 - x * x * 5.4 - (HY - y) * .05, .0034, L0.nose, { fx: 1, seg: 6, hs: 5 }); } }
    for (const s of [-1, 1]) k.ball(s * .096, HY - .058, .121, st ? .031 : .024, L0.cheek, { s: [1, .66, .25], ry: s * .6 });
    if (st) for (const s of [-1, 1]) { plain(q => q.lock([[s * .036, HY - .052, .168], [s * .062, HY - .078, .158], [s * .064, HY - .1, .15]], .0022, .0012, INK, { rs: 5 }), '#a86a4c'); for (const d of [0, 1]) plain(q => q.lock([[s * .106, HY + .004 - d * .013, .124], [s * .126, HY + .01 - d * .02, .106]], .002, .001, INK, { rs: 5 }), '#a86a4c'); }
  }, FACE));
  const bc = L0.brow ? L0.brow : kind === 'stout' ? '#fffdf4' : kind === 'baker' ? HAIR : INK, lid = kind === 'coat' ? 1.2 : 1;
  for (const [s, L] of [[1, 'L'], [-1, 'R']]) {
    k.on('eye' + L, () => k.one(() => { const r = kind === 'stout' ? .9 : 1; k.ball(s * .066, 1.232, .1455, .031 * r, '#fffdf4', { s: [.92, 1.2, .42], ry: s * .34, fx: 1 }); k.ball(s * .063 + .004, 1.229, .154, .0232 * r, kind === 'stout' ? '#24435c' : '#3a2320', { s: [.84, 1.16, .4], ry: s * .28, fx: 1 }); k.ball(s * .063 + .011, 1.243, .1645, .0068, '#ffffff', { fx: 1, seg: 8, hs: 6 }); }));
    k.on('head', () => k.one(() => { plain(q => q.lock([[s * .032, 1.252, .158], [s * .062, 1.271, .159], [s * .1, 1.254, .139]], .0045 * lid, .0098 * lid, INK, { rs: 6 })); if (kind !== 'stout') plain(q => q.lock([[s * .098, 1.256, .14], [s * .116, 1.268, .124]], .008, .002, INK, { rs: 6 })); }, FACE));
    k.on('brow' + L, () => { const f = kind === 'stout' || kind === 'baker' ? 1.7 : kind === 'coat' ? 1.35 : 1; k.one(() => plain(q => q.lock([[s * .034, 1.31, .16], [s * .07, 1.322, .155], [s * .108, 1.304, .131]], .0095 * f, .005 * f, INK, { rs: 7 }), bc), kind === 'stout' || kind === 'baker' ? 0 : FACE); });
  }
  k.on('gape', () => k.one(() => { k.ball(0, 1.124, kind === 'coat' ? .1565 : .157, .03, '#4a1f2c', { s: [1.05, .86, .32], fx: 1, seg: 16, hs: 12 }); k.ball(0, 1.112, .1635, .017, RED, { s: [1, .6, .3], fx: 1, seg: 12, hs: 8 }); }, FACE));
  if (kind === 'baker') k.on('head', () => k.one(() => { for (const s of [-1, 1]) k.lock([[s * .004, 1.158, .174], [s * .05, 1.15, .172], [s * .098, 1.142, .14], [s * .124, 1.172, .112]], .025, .005, HAIR, { bulge: .42, seg: 16 }); }));
  k.on('mouth', () => k.one(() => plain(q => q.lock([[-.034, 1.139, .1545], [.002, 1.128, .165], [.038, 1.142, .153]], .0036, .0044, INK, { rs: 6, bulge: .5 })), FACE));
  /* round glasses, or half-moons on a chain */
  if ((kind === 'coat' && !L0.hat) || kind === 'stout') k.on('head', () => k.one(() => { const h = kind === 'stout', C = h ? '#8a6a2c' : INK; for (const s of [-1, 1]) { k.ring(s * .067, h ? 1.212 : 1.231, h ? .1735 : .1665, h ? .044 : .052, .0052, C, { fx: 1, ry: s * .3, seg: 34, ts: 6, s: [1, h ? .72 : 1, 1] }); k.tube([[s * .115, 1.236, .145], [s * .156, 1.242, .08], [s * .168, 1.236, .0]], .0045, C, { fx: 1, rs: 5 }); } k.tube([[-.017, 1.238, .18], [0, 1.246, .186], [.017, 1.238, .18]], .0052, C, { fx: 1, rs: 5 }); }, FACE));
  /* hair and hats */
  const puff = (n, a0, y0, y1, rad, q0, q1, seed, tw = 0) => { const r = S.rng(seed); for (let i = 0; i < n; i++) { const a = lerp(a0, Math.PI * 2 - a0, (i * .618) % 1), y = lerp(y0, y1, r()), R = Math.sqrt(Math.max(.35, 1 - y * y * .55)), w = 1 + tw * smooth(.2, -.6, y); k.ball(Math.sin(a) * rad * R * w, HY + .005 + y * .19, Math.cos(a) * rad * .88 * R * w - .035, q0 + r() * q1, HAIR, { seg: 14, hs: 10 }); } };
  k.on('head', () => {
    if (L0.hat) {
      k.one(() => { k.ball(0, HY + .034, -.03, .178, HAIR, { s: [1, .99, .94], seg: 30, hs: 20 }); k.ball(0, HY - .08, -.15, .075, HAIR); }, HID);
      k.at(0, HY + .1, -.02, 0, () => { k.loft([[0, .42, .4], [.012, .425, .405], [.03, .2, .19]], '#ffffff', { capA: true, seg: 46 }); k.loft([[.02, .19, .182], [.16, .165, .158], [.2, .12, .115], [.205, .02, .02]], '#ffffff', { capB: true, seg: 34 }); k.loft([[.03, .194, .186], [.07, .189, .18]], '#ffffff', { seg: 34 }); }, 1, -.1);
    } else if (kind === 'baker') {
      k.one(() => { for (let i = 0; i < 13; i++) { const a = lerp(1.25, Math.PI * 2 - 1.25, i / 12); k.ball(Math.sin(a) * .158, HY - .01 + (i % 2) * .02, Math.cos(a) * .145 - .02, .046, HAIR, { seg: 12, hs: 9 }); } for (const s of [-1, 1]) k.lock([[s * .162, HY + .03, .05], [s * .165, HY - .04, .05], [s * .155, HY - .09, .05]], .022, .01, HAIR); }, HID);
      k.at(0, HY + .1, -.02, 0, () => { k.loft([[0, .158, .15], [.075, .162, .154]], '#fffaf0', { seg: 38 }); k.one(() => { k.ball(0, .13, 0, .185, '#fffaf0', { s: [1.08, .62, 1.02], seg: 30, hs: 18 }); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; k.ball(Math.sin(a) * .13, .135 + (i % 2) * .02, Math.cos(a) * .12, .082, '#fffaf0', { seg: 14, hs: 10 }); } k.ball(.09, .13, .06, .1, '#fffaf0', { seg: 14, hs: 10 }); }); }, 1, -.1, -.08);
    } else if (kind === 'coat') {
      k.one(() => { k.ball(0, HY + .034, -.03, .178, HAIR, { s: [1.0, .99, .94], seg: 30, hs: 20 }); for (const s of [-1, 1]) k.lock([[s * .15, HY + .07, .06], [s * .162, HY + .0, .045], [s * .158, HY - .06, .035]], .022, .006, HAIR); }, HID);
      k.one(() => { const r = S.rng(12); for (let i = 0; i < 52; i++) { const y = 1 - (i + .5) / 52 * 1.55, R = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.4; k.ball(.035 + Math.sin(a) * R * .15, HY + .27 + y * .125, -.025 + Math.cos(a) * R * .14, .05 + r() * .026, HAIR, { seg: 14, hs: 10 }); } for (let i = 0; i < 6; i++) { const t = i / 5; k.ball(lerp(-.115, .14, t), HY + .155 + Math.sin(t * 3) * .012 - (i === 5 ? .03 : 0), .105 - Math.abs(t - .5) * .09, .037 + (i % 2) * .008, HAIR, { seg: 12, hs: 9 }); } }, HID);
      k.at(-.166, HY + .03, .03, 0, () => k.one(() => { k.cyl(0, -.09, 0, .0105, .0105, .19, MUST, { seg: 8 }); k.cyl(0, .1, 0, .0105, .001, .03, '#f1d9b0', { seg: 8 }); k.cyl(0, -.115, 0, .012, .012, .026, RED, { seg: 8 }); }), 1, 1.1, .1);
      k.loft([[HY + .118, .171, .163, .003, -.022], [HY + .155, .165, .158, .006, -.026]], L0.band || RED, { seg: 40 });
    } else if (kind === 'stout') {
      k.one(() => { k.ball(0, HY + .03, -.04, .182, HAIR, { s: [1.02, .98, .92], seg: 30, hs: 20 }); for (let i = 0; i < 16; i++) { const a = lerp(1.05, Math.PI * 2 - 1.05, i / 15); k.lock([[Math.sin(a) * .12, HY + .15, Math.cos(a) * .11 - .03], [Math.sin(a) * .178, HY + .04, Math.cos(a) * .16 - .03], [Math.sin(a) * .15, HY - .07, Math.cos(a) * .14 - .05]], .03, .02, HAIR, { bulge: .3 }); } }, HID);
      for (let i = 0; i < 5; i++) { const t = i / 4; k.lock([[lerp(-.03, .05, t), HY + .165, .1], [lerp(-.09, .1, t), HY + .135, .135 - Math.abs(t - .5) * .04], [lerp(-.15, .155, t), HY + .062, .1 - Math.abs(t - .5) * .03]], .026, .008, HAIR, { bulge: .35 }); }
      k.one(() => { k.ball(0, HY + .04, -.23, .082, HAIR); }); k.lock([[.09, HY + .02, -.24], [-.09, HY + .07, -.25]], .007, .003, RED);
      for (const [x, z, a] of [[-.05, -.28, .5], [.06, -.29, -.4]]) k.lock([[x, HY + .1, -.24], [x * 1.6, HY + .15, z], [x * 2.4 + a * .02, HY + .15, z - .03]], .009, .002, HAIR);
      k.at(.03, HY + .152, -.03, 0, () => { k.loft([[0, .118, .115], [.075, .124, .12]], '#3b4a80', { capB: .004, seg: 34 }); k.loft([[0, .121, .118], [.02, .122, .119]], BRASS, { seg: 34 }); k.one(() => { k.ball(0, .046, .119, .024, BRASS, { s: [1, 1, .35] }); k.shape(0, .033, .125, [[-.011, 0], [0, .025], [.011, 0], [0, .007]], .005, INK, { fx: 1 }); }); k.ball(0, .082, 0, .014, BRASS); }, 1.05, -.14, -.12);
    } else {
      k.one(() => { k.ball(0, HY + .035, -.035, .183, HAIR, { s: [1.03, .98, .92] }); puff(74, 1.12, -1.0, .4, .188, .05, .03, 27, .16); }, HID);
      k.one(() => { for (let i = 0; i < 6; i++) { const t = i / 5; k.ball(lerp(-.125, .13, t), HY + .098 - Math.abs(t - .45) * .03, .122 - Math.abs(t - .5) * .1, .034 + (i % 2) * .007, HAIR, { seg: 12, hs: 9 }); } });
      k.loft([[HY + .098, .176, .172, 0, -.012], [HY + .148, .18, .176, 0, -.016]], L0.band, { seg: 40 });
      k.loft([[HY + .146, .182, .178, 0, -.016], [HY + .165, .205, .2, .003, -.024], [HY + .192, .216, .21, .008, -.032], [HY + .22, .203, .196, .014, -.042], [HY + .24, .16, .154, .018, -.05], [HY + .25, .09, .088, .02, -.052]], L0.main, { capB: .003, seg: 44 });
      k.ball(.02, HY + .256, -.052, .017, L0.band); k.ball(0, HY + .1, .138, .13, L0.dark, { s: [1, .1, .74], rx: .24, seg: 30 });
      k.one(() => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.ball(s * (.168 + i * .012), HY - .07 - i * .052, -.02 + (i % 2) * .016, .034 - i * .003, HAIR, { seg: 12, hs: 9 }); }, HID); for (const s of [-1, 1]) k.lock([[s * .2, HY - .262, -.01], [s * .235, HY - .285, .01]], .016, .006, '#3f8f8b');
    }
  });
  /* satchel, strap and the map case across her back */
  const fz = kind === 'stout' ? .148 : kind === 'coat' ? .13 : .125, bx = kind === 'coat' ? .035 : 0;
  if (L0.kit) { k.on(torso, () => k.tube([[-.1, .975, .07], [-.03, .87, fz], [.08, .75, fz], [.16 + bx * .5, .68, .07]], .013, '#7a4a3f', { rs: 6 }));
  k.on('bag', () => k.at(bx, 0, 0, 0, () => { k.box(.205, .5, -.01, .085, .2, .25, MUST, { j: .006 }); k.box(.212, .585, -.01, .09, .125, .262, '#d99a2d', { j: .006 }); k.box(.262, .578, -.01, .012, .045, .045, BRASS, { j: .002 }); k.box(.257, .64, .055, .01, .05, .06, CREAM, { j: .002, rx: .1 }); k.box(.26, .645, -.075, .01, .04, .05, '#6fa7a0', { j: .002, rx: -.15 }); }));
  k.on('chest', () => k.at(0, .88, kind === 'coat' ? -.175 : -.215, 0, () => { k.cyl(0, -.32, 0, .05, .05, .64, '#3f8f8b', { seg: 18 }); k.cyl(0, .3, 0, .056, .056, .045, BRASS); k.cyl(0, -.345, 0, .056, .056, .045, BRASS); k.cyl(0, .02, 0, .053, .053, .02, BOOT); }, 1, 0, .85)); }
  /* proportions */
  if (L0.stretch) { const f = L0.stretch; for (let i = 0; i < k.P.length; i += 3) { const q = f([k.P[i], k.P[i + 1], k.P[i + 2]]); k.P[i] = q[0]; k.P[i + 1] = q[1]; k.P[i + 2] = q[2]; } for (const n in k.bones) { const b = k.bones[n], q = f(b.slice(1)); k.bones[n] = [b[0], ...q]; } }
  return k;
};
S.body = look => { const h = instance(look, () => body(look), LOOKS[look].plain ? .22 : 1); h.leg = h.B.hips.userData.rest.y / .62; return h; };

/* ---------- Quibble, who is ink. His tail is the pen ---------- */
const nib = (k, len = .16, w = .05) => k.one(() => {
  const f = new T.Shape(); f.moveTo(-w * .62, len * .16); f.lineTo(-w * .7, -len * .12); f.bezierCurveTo(-w * 1.25, -len * .42, -w * .5, -len * .62, 0, -len); f.bezierCurveTo(w * .5, -len * .62, w * 1.25, -len * .42, w * .7, -len * .12); f.lineTo(w * .62, len * .16); f.lineTo(-w * .62, len * .16);
  k.cyl(0, len * .02, 0, w * .66, w * .7, len * .26, '#c98f2f', { seg: 18, s: [1, 1, .8] });
  for (const z of [-1, 1]) { k.shape(0, 0, z > 0 ? w * .2 : -w * .34, f, w * .14, BRASS); k.box(0, -len * .94, z * w * .355, w * .1, len * .5, w * .03, INK, { fx: 1, j: 0 }); k.cyl(0, -len * .4, z * w * .355, w * .17, w * .17, w * .04, INK, { fx: 1, rx: Math.PI / 2, mid: true, seg: 14 }); }
});
const eye = (k, x, y, z, r, o = {}) => { k.ball(x, y, z, r, '#fffdf4', { s: [o.w || .9, o.h || 1.15, .5], ry: o.ry || 0, fx: 1 }); };
const pupil = (k, x, y, z, r, ry = 0) => k.ball(x, y, z, r, INK, { s: [.9, 1.2, .5], ry, fx: 1 });

const quibble = () => {
  const B = { root: [null, 0, 0, 0], body: ['root', 0, .16, -.04], chest: ['body', 0, .33, 0], head: ['chest', 0, .5, .03], eyeL: ['head', .05, .555, .1], eyeR: ['head', -.05, .555, .1], t1: ['root', 0, .07, -.17], t2: ['t1', .22, .1, -.27], t3: ['t2', .32, .38, -.2], lidL: ['head', .057, .625, .113], lidR: ['head', -.057, .625, .113], gape: ['head', 0, .478, .235] }, k = new Skin(5, B), I = '#1d1b30';
  const BODY = S.nextLine(), w = (x, y) => y < .12 ? [['root', 1]] : y < .3 ? [['body', 1 - smooth(.18, .3, y)], ['chest', smooth(.18, .3, y)]] : [['chest', 1 - smooth(.4, .48, y)], ['head', smooth(.4, .48, y)]];
  k.one(() => {
    k.on(w, () => { k.loft([[.0, .11, .13, 0, -.05], [.06, .15, .17, 0, -.06], [.15, .14, .15, 0, -.05], [.26, .098, .1, 0, -.015], [.36, .078, .078, 0, .01], [.47, .078, .08, 0, .018], [.52, .08, .08, 0, .02]], I, { capA: true, capB: true, fx: 2, seg: 30 }); });
    k.on('head', () => { k.ball(0, .555, .035, .112, I, { s: [1, .88, .98], fx: 2, seg: 30, hs: 20 }); k.lock([[0, .535, .09], [0, .512, .165], [0, .5, .235]], .07, .024, I, { fx: 2, rs: 16 }); for (const s of [-1, 1]) k.lock([[s * .062, .62, .01], [s * .098, .7, -.01], [s * .112, .752, -.03]], .044, .004, I, { fx: 2 }); });
    for (const s of [-1, 1]) { k.on('chest', () => k.lock([[s * .06, .33, .05], [s * .078, .2, .1], [s * .06, .035, .115]], .034, .026, I, { fx: 2 })); k.on('root', () => { k.ball(s * .06, .022, .135, .034, I, { s: [.9, .6, 1.3], fx: 2 }); k.ball(s * .12, .03, .035, .045, I, { s: [.8, .6, 1.5], fx: 2 }); }); }
    k.on((x, y, z) => { const a = smooth(.02, .2, x), b = smooth(.16, .34, y) * smooth(.15, .25, x); return [['t1', 1 - a], ['t2', a * (1 - b)], ['t3', b]]; }, () => k.lock([[0, .07, -.15], [.12, .055, -.26], [.27, .1, -.27], [.345, .25, -.23], [.3, .4, -.19], [.315, .5, -.16]], .07, .024, I, { fx: 2, seg: 34, rs: 14 }));
  }, BODY);
  k.on('head', () => { k.ball(0, .508, .257, .017, '#e5452f', { s: [1.2, .85, .8] }); for (const s of [-1, 1]) for (let i = 0; i < 2; i++) k.lock([[s * .03, .5 + i * .012, .215], [s * .09, .492 + i * .03, .215], [s * .14, .47 + i * .05, .2]], .0032, .0016, '#fffdf4', { fx: 1, rs: 5 }); });
  for (const [s, L] of [[1, 'L'], [-1, 'R']]) { k.on('eye' + L, () => k.one(() => { eye(k, s * .055, .583, .112, .05, { ry: s * .36, h: 1 }); pupil(k, s * .046, .57, .1355, .021, s * .28); })); k.on('lid' + L, () => k.one(() => k.ball(s * .057, .625, .113, .056, I, { s: [1, .6, .66], ry: s * .36, rz: s * -.2, fx: 0 }), BODY)); }
  k.on('gape', () => k.one(() => { k.ball(0, .474, .222, .026, '#7a2a35', { s: [.9, .8, .8], fx: 1, seg: 12, hs: 9 }); }, BODY));
  k.on('t3', () => k.at(.318, .525, -.155, .15, () => nib(k, .2, .056), 1, Math.PI + .1, -.16));
  return k;
};
S.quibble = () => instance('quibble', quibble);
/* ---------- moods ---------- */
/* brow lift, brow angle, eye open, mouth width, mouth bend (negative turns it down), head tilt */
S.MOODS = { easy: [0, 0, 1, 1, 1, 0], pleased: [.012, .1, .9, 1.35, 1.9, .07], worried: [.016, .42, 1.06, .7, -1.0, -.05], cross: [-.016, -.46, .8, .85, -1.3, .02], amazed: [.036, .16, 1.24, .42, .5, 0] };
}
