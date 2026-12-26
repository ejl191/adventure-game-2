'use strict';
/* The modelling kit: small pieces are merged into one mesh. Every piece carries a flat colour, a line number
   (pieces with different numbers get an ink line between them) and a finish (0 matt, 1 unshaded, 2 wet ink). */
{
const S = window.UM, T = THREE;
const v3 = (x, y, z) => new T.Vector3(x, y, z);
const cols = new Map(), rgb = h => { let c = cols.get(h); if (!c) cols.set(h, c = new T.Color(h)); return c; };
const _m = new T.Matrix4(), _e = new T.Euler(), _q = new T.Quaternion(), _p = v3(), _n = v3(), _nm = new T.Matrix3(), ONE = v3(1, 1, 1);
let line = 0;
/* fewer triangles for small or distant things: multiplies how finely round shapes are cut */
S.detail = 1; const D = (n, lo) => Math.max(lo, Math.round(n * S.detail));
const nextLine = S.nextLine = () => { line = (line + 97) % 251; return (line + 2) / 255; };

S.Kit = class {
  constructor(seed = 1) { this.P = []; this.N = []; this.C = []; this.F = []; this.I = []; this.r = S.rng(seed); this.st = [new T.Matrix4()]; this.gid = 0; }
  get top() { return this.st[this.st.length - 1]; }
  /* run fn with everything it draws moved, turned and scaled */
  at(x, y, z, ry, fn, sc = 1, rx = 0, rz = 0) {
    const m = new T.Matrix4().compose(v3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz, 'YXZ')), typeof sc === 'number' ? v3(sc, sc, sc) : v3(...sc));
    this.st.push(this.top.clone().multiply(m)); fn(this); this.st.pop(); return this;
  }
  /* pieces drawn inside share one line number, so only their outer shape is outlined */
  one(fn, id) { const o = this.gid; this.gid = id || nextLine(); fn(this); this.gid = o; return this; }
  pick(a) { return a[Math.floor(this.r() * a.length)]; }
  rnd(a, b) { return a + this.r() * (b - a); }
  raw(pos, nor, idx, color, m, o = {}) {
    if (Array.isArray(color)) color = this.pick(color);
    const M = _m.multiplyMatrices(this.top, m); _nm.getNormalMatrix(M);
    const base = this.P.length / 3, v = 1 + (this.r() - .5) * 2 * (o.v || 0), c = rgb(color), id = this.gid || nextLine(), fx = (o.fx || 0) / 255, tc = o.top && rgb(o.top), flip = M.determinant() < 0;
    for (let i = 0; i < pos.length; i += 3) {
      _p.set(pos[i], pos[i + 1], pos[i + 2]).applyMatrix4(M); this.P.push(_p.x, _p.y, _p.z);
      _n.set(nor[i], nor[i + 1], nor[i + 2]).applyMatrix3(_nm).normalize(); this.N.push(_n.x, _n.y, _n.z);
      const q = tc && nor[i + 1] > .6 ? tc : c; this.C.push(q.r * v, q.g * v, q.b * v); this.F.push(id, fx);
    }
    for (let i = 0; i < idx.length; i += 3) this.I.push(base + idx[i], base + idx[i + (flip ? 2 : 1)], base + idx[i + (flip ? 1 : 2)]);
    return this;
  }
  geo(g, x, y, z, color, o = {}) {
    _e.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); const m = new T.Matrix4().compose(v3(x, y, z), _q.setFromEuler(_e), o.s ? v3(...o.s) : ONE);
    const p = g.attributes.position.array, idx = g.index ? g.index.array : Array.from({ length: p.length / 3 }, (_, i) => i);
    this.raw(p, g.attributes.normal.array, idx, color, m, o); g.dispose(); return this;
  }
  /* a box standing on y, a little out of true: j is how wonky, taper widens or narrows its top */
  box(x, y, z, w, h, d, color, o = {}) {
    const j = o.j === undefined ? Math.min(.025, Math.min(w, h, d) * .12) : o.j, V = {}, pos = [], nor = [], idx = [], tp = o.taper || 1, lx = o.lean || 0;
    for (const a of [-1, 1]) for (const b of [-1, 1]) for (const e of [-1, 1]) { const k = b > 0 ? tp : 1; V[[a, b, e]] = [a * w / 2 * k + (this.r() - .5) * j * 2 + (b > 0 ? lx : 0), b * h / 2 + (this.r() - .5) * j * 2, e * d / 2 * k + (this.r() - .5) * j * 2]; }
    for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) {
      const u = (ax + 1) % 3, w2 = (ax + 2) % 3, f = (a, b) => { const q = [0, 0, 0]; q[ax] = s; q[u] = a; q[w2] = b; return V[q]; }, q = [f(-1, -1), f(1, -1), f(1, 1), f(-1, 1)], b0 = pos.length / 3;
      _n.crossVectors(v3(...q[1]).sub(v3(...q[0])), v3(...q[3]).sub(v3(...q[0]))).normalize().multiplyScalar(s);
      for (const p of q) { pos.push(...p); nor.push(_n.x, _n.y, _n.z); } if (s > 0) idx.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3); else idx.push(b0, b0 + 2, b0 + 1, b0, b0 + 3, b0 + 2);
    }
    return this.raw(pos, nor, idx, color, new T.Matrix4().compose(v3(x, y + h / 2, z), new T.Quaternion().setFromEuler(new T.Euler(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), ONE), o);
  }
  cyl(x, y, z, r1, r2, h, color, o = {}) { return this.geo(new T.CylinderGeometry(r2, r1, h, o.seg > 7 || !o.seg ? D(o.seg || 18, 8) : o.seg, 1, !!o.open), x, y + (o.mid ? 0 : h / 2), z, color, o); }
  ball(x, y, z, r, color, o = {}) { return this.geo(new T.SphereGeometry(r, D(o.seg || 20, 6), D(o.hs || 14, 5)), x, y, z, color, o); }
  ring(x, y, z, r, t, color, o = {}) { return this.geo(new T.TorusGeometry(r, t, D(o.ts || 8, 5), D(o.seg || 28, 12), o.arc || Math.PI * 2), x, y, z, color, o); }
  tube(pts, r, color, o = {}) { const c = new T.CatmullRomCurve3(pts.map(p => v3(...p)), !!o.closed, 'catmullrom', .5); return this.geo(new T.TubeGeometry(c, D(o.seg || pts.length * 6, 3), r, D(o.rs || 7, 4), !!o.closed), 0, 0, 0, color, o); }
  /* a tube that tapers from r0 to r1, swelling by o.bulge in the middle */
  lock(pts, r0, r1, color, o = {}) {
    const c = new T.CatmullRomCurve3(pts.map(p => v3(...p))), n = D(o.seg || pts.length * 5, 5), rs = D(o.rs || 9, 5), g = new T.TubeGeometry(c, n, 1, rs), p = g.attributes.position, q = v3();
    for (let i = 0; i <= n; i++) { c.getPointAt(i / n, q); const t = i / n, r = (S.lerp(r0, r1, t)) * (1 + (o.bulge || 0) * Math.sin(t * Math.PI)); for (let j = 0; j <= rs; j++) { const k = i * (rs + 1) + j; p.setXYZ(k, q.x + (p.getX(k) - q.x) * r, q.y + (p.getY(k) - q.y) * r, q.z + (p.getZ(k) - q.z) * r); } }
    return this.one(() => { this.geo(g, 0, 0, 0, color, o); const e = pts[pts.length - 1], b = pts[0]; if (r1 > .003) this.ball(...e, r1, color, { ...o, seg: 10, hs: 8 }); if (r0 > .003) this.ball(...b, r0, color, { ...o, seg: 10, hs: 8 }); }, this.gid);
  }
  lathe(x, y, z, prof, color, o = {}) { return this.geo(new T.LatheGeometry(prof.map(p => new T.Vector2(p[0], p[1])), o.seg || 24), x, y, z, color, o); }
  /* a flat shape in the xy plane pushed out along z */
  shape(x, y, z, pts, depth, color, o = {}) { const s = pts instanceof T.Shape ? pts : new T.Shape(pts.map(p => new T.Vector2(p[0], p[1]))); return this.geo(new T.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: o.seg || 10 }), x, y, z, color, o); }
  arch(x, y, z, w, h, depth, color, o = {}) { const s = new T.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.lineTo(-r, 0); return this.shape(x, y, z, s, depth, color, o); }
  /* smooth skin through oval rings [y, rx, rz, cx, cz] */
  loft(rings, color, o = {}) {
    const n = D(o.seg || 26, 10), P = [], I = [], L = rings.length, up = rings[0][0] < rings[L - 1][0];
    rings.forEach(([y, rx, rz, cx = 0, cz = 0], q) => { const t = q / (L - 1); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, f = 1 + (o.fold || 0) * t * t * Math.sin(a * (o.folds || 7) + 1); P.push(cx + Math.sin(a) * rx * f, y, cz + Math.cos(a) * rz * f); } });
    for (let j = 0; j < L - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n, c = a + n, d = b + n; if (up) I.push(a, b, c, b, d, c); else I.push(a, c, b, b, c, d); }
    for (const [cap, j] of [[o.capA, 0], [o.capB, L - 1]]) if (cap) { const r = rings[j], k = P.length / 3; P.push(r[3] || 0, r[0] + (cap === true ? 0 : cap), r[4] || 0); for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; if ((j === 0) === up) I.push(k, b, a); else I.push(k, a, b); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); g.computeVertexNormals(); return this.geo(g, 0, 0, 0, color, o);
  }
  /* part of the way round a set of rings: an apron, a bib */
  panel(rings, a0, a1, color, o = {}) {
    const n = o.seg || 14, L = rings.length, P = [], N = [], I = [];
    rings.forEach(([y, rx, rz, cx = 0, cz = 0]) => { for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; P.push(cx + Math.sin(a) * rx, y, cz + Math.cos(a) * rz); N.push(Math.sin(a), 0, Math.cos(a)); } });
    for (let j = 0; j < L - 1; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; if (rings[0][0] < rings[L - 1][0]) I.push(a, b, c, b, d, c); else I.push(a, c, b, b, c, d); }
    return this.raw(P, N, I, color, new T.Matrix4(), o);
  }
  rope(a, b, sag, r, color, o) { const p = []; for (let i = 0; i <= 6; i++) { const t = i / 6; p.push([S.lerp(a[0], b[0], t), S.lerp(a[1], b[1], t) - Math.sin(t * Math.PI) * sag, S.lerp(a[2], b[2], t)]); } return this.tube(p, r, color, o); }
  /* solid capital letters standing on y, centred on x */
  word(x, y, z, text, size, depth, color, o = {}) {
    const L = [...text].map(c => S.GLYPHS[c] || [.3, '']), W = L.reduce((s, l) => s + l[0], 0) * size; let cx = -W / 2;
    return this.at(x, y, z, o.ry || 0, () => L.forEach(([adv, d], i) => {
      if (d) { const p = new T.ShapePath(); let c = p; for (const q of d.split(' ')) { const t = q[0], n = q.slice(1).split(',').map(v => v * size); if (t === 'M') p.moveTo(...n); else if (t === 'L') p.lineTo(...n); else if (t === 'C') p.bezierCurveTo(...n); else if (t === 'Q') p.quadraticCurveTo(...n); }
        const w = o.wonk || 0; this.at(cx, (this.r() - .3) * w * size * .3, 0, 0, () => this.one(() => p.toShapes(false).forEach(s => this.shape(0, 0, 0, s, depth, color, { seg: 5, ...o, ry: 0 }))), 1, 0, (this.r() - .5) * w); }
      cx += adv * size;
    }), 1, o.rx || 0);
  }
  mesh(mat) {
    const g = new T.BufferGeometry(), A = (n, a, s, B = Float32Array) => g.setAttribute(n, new T.BufferAttribute(new B(a), s));
    A('position', this.P, 3); A('normal', this.N, 3); A('aCol', this.C, 3); A('aFx', this.F, 2); g.setIndex(this.P.length / 3 > 65535 ? new T.BufferAttribute(new Uint32Array(this.I), 1) : new T.BufferAttribute(new Uint16Array(this.I), 1));
    const m = new T.Mesh(g, mat || S.mat()); m.userData.cast = true; return m;
  }
};
/* a word whose letters are separate things, so that they can be taken: [{ ch, m, x, w }], x from the middle of the word */
S.letters = (text, size, depth, color, o = {}) => {
  const r = S.rng(o.seed || 5), L = [...text].map(c => S.GLYPHS[c] || [.3, '']), W = L.reduce((s, l) => s + l[0], 0) * size, g = new T.Group(); let cx = -W / 2;
  g.L = L.map(([adv], i) => { const w = adv * size, k = new S.Kit(i + 3); k.word(0, 0, 0, text[i], size, depth, color, { v: 0 }); const m = k.mesh(o.mat || S.mat({ side: T.DoubleSide })), q = { ch: text[i], m, x: cx + w / 2, w, y: (r() - .35) * (o.wonk || 0) * size * .3, rz: (r() - .5) * (o.wonk || 0) }; m.position.set(q.x, q.y, 0); m.rotation.z = q.rz; g.add(m); cx += w; return q; });
  return g;
};
}
