'use strict';
/* The paper and ink renderer.
   Every surface works out how finished its drawing is, from 0 to 1:
     0 blank paper   .15 pencil guide lines   .4 ink outlines   .6 hatching   .8 flat colour
   A scene sets that with "drawn" and "blank" spots, so the world can be drawn in or eaten away.
   Pass 1 draws the shadows, pass 2 the flat colours with hatching (plus which way each surface faces and its line
   number), and pass 3 finds the edges and inks them with a line that swells, thins and wobbles like a real pen. */
{
const S = window.UM, T = THREE, C = h => new T.Color(h);

/* ---------- soft tiling noise ---------- */
function makeNoise() {
  const N = 256, out = new Uint8Array(N * N * 4);
  const layer = (cells, seed) => { const r = S.rng(seed), g = Array.from({ length: cells * cells }, r), s = t => t * t * (3 - 2 * t); return (x, y) => { const u = x * cells, v = y * cells, i = Math.floor(u), j = Math.floor(v), a = s(u - i), b = s(v - j), q = (p, w) => g[((w + cells) % cells) * cells + (p + cells) % cells]; return S.lerp(S.lerp(q(i, j), q(i + 1, j), a), S.lerp(q(i, j + 1), q(i + 1, j + 1), a), b); }; };
  const fbm = (c, seed) => { const L = [layer(c, seed), layer(c * 2, seed + 1), layer(c * 4, seed + 2)]; return (x, y) => L[0](x, y) * .57 + L[1](x, y) * .29 + L[2](x, y) * .14; };
  const a = fbm(8, 11), b = fbm(16, 23), c = fbm(8, 37), d = layer(128, 41), e = layer(64, 43);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4, u = x / N, v = y / N; out[k] = a(u, v) * 255; out[k + 1] = b(u, v) * 255; out[k + 2] = c(u, v) * 255; out[k + 3] = (d(u, v) * .6 + e(u, v) * .4) * 255; }
  const t = new T.DataTexture(out, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

const SPOTS = 8, spots = () => Array.from({ length: SPOTS }, () => new T.Vector4(0, 0, 0, 0));
const U = S.U = {
  uNoise: { value: null }, uShadow: { value: null }, uShadowM: { value: new T.Matrix4() }, uSun: { value: new T.Vector3(.5, .8, .35).normalize() },
  uPaper: { value: C('#f6f1e4') }, uInk: { value: C('#1b1a2c') }, uShade: { value: C('#8f92c4') }, uTint: { value: C('#ffffff') }, uRim: { value: C('#7fa6c9') },
  uDraw: { value: spots() }, uHole: { value: spots() }, uBase: { value: 1 }, uSoft: { value: 4 },
  uPx: { value: .002 }, uTime: { value: 0 }, uDpr: { value: 1 }, uHatch: { value: 1 }
};

const FINISH = `
uniform sampler2D uNoise; uniform vec4 uDraw[${SPOTS}], uHole[${SPOTS}]; uniform float uBase, uSoft;
float finish(vec3 p){
  float n = texture2D(uNoise, p.xz * .045 + p.y * .03).r, m = texture2D(uNoise, p.xy * .16 + p.z * .09).g;
  float j = (n - .5) * 1.1 + (m - .5) * .5, f = uBase;
  for (int i = 0; i < ${SPOTS}; i++) if (uDraw[i].w > 0.) f = max(f, clamp((uDraw[i].w - distance(p, uDraw[i].xyz)) / uSoft + j, 0., 1.));
  for (int i = 0; i < ${SPOTS}; i++) if (uHole[i].w > -90.) f = min(f, clamp((distance(p, uHole[i].xyz) - uHole[i].w) / uSoft + j, 0., 1.));
  return f;
}`;

const VERT = `
#include <common>
#include <skinning_pars_vertex>
attribute vec3 aCol; attribute vec2 aFx;
varying vec3 vW, vN, vV, vR, vRN, vCol; varying vec2 vFx; varying float vZ;
uniform float uRest;
void main(){
  vec3 transformed = position, objectNormal = normal;
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 w = modelMatrix * vec4(transformed, 1.); vW = w.xyz;
  vN = mat3(modelMatrix) * objectNormal; vV = mat3(viewMatrix) * vN;
  vR = uRest > 0. ? position * uRest : w.xyz; vRN = uRest > 0. ? normal : vN;
  vCol = aCol; vFx = aFx;
  vec4 v = viewMatrix * w; vZ = -v.z; gl_Position = projectionMatrix * v;
}`;

const FRAG = `
layout(location = 0) out vec4 o_[2];
#define oCol o_[0]
#define oInfo o_[1]

varying vec3 vW, vN, vV, vR, vRN, vCol; varying vec2 vFx; varying float vZ;
uniform sampler2D uShadow; uniform mat4 uShadowM; uniform vec3 uSun, uPaper, uInk, uShade, uTint, uRim; uniform float uPx, uDpr, uFin, uHatch, uRest;
${FINISH}
float shadow(vec3 p, vec3 n){
  vec4 q = uShadowM * vec4(p + n * .035, 1.); vec3 c = q.xyz / q.w * .5 + .5;
  if (c.x < 0. || c.x > 1. || c.y < 0. || c.y > 1. || c.z > 1.) return 1.;
  c.xy += (texture2D(uNoise, p.xz * .5 + p.y * .4).ga - .5) * .0035;
  vec2 s = 1. / vec2(textureSize(uShadow, 0)); float r = 0.;
  for (int i = 0; i < 4; i++) { vec2 o = vec2(i & 1, i >> 1) - .5; r += step(c.z - .0012, texture2D(uShadow, c.xy + o * s).r); }
  return smoothstep(.3, .7, r * .25);
}
/* one family of pen strokes. u runs across them, a along them; w is how heavy, 0 to 1 */
float strokes(float u, float a, float w, float gap){
  float f = 1. / (max(vZ * uPx * uDpr * gap, 1e-5)), l = log2(f), fl = floor(l), k = l - fl, r = 0.;
  for (int i = 0; i < 2; i++) {
    float q = exp2(fl + float(i)), x = u * q + (texture2D(uNoise, vec2(a * q * .021, u * q * .013)).r - .5) * .9, id = floor(x);
    float br = texture2D(uNoise, vec2(a * q * .035 + id * .37, id * .173)).g;
    float hw = w * (i == 0 ? 1. : k) * (.55 + br * .75) * smoothstep(.27, .4, br);
    float d = abs(fract(x) - .5), g = max(fwidth(u * q), 1e-4), px = d / g / uDpr;
    r = max(r, (1. - smoothstep(hw * 1.15 - .45, hw * 1.15 + .45, px)) * smoothstep(0., .22, hw) * (1. - smoothstep(.35, .7, g)));
  }
  return r;
}
void main(){
  vec3 N = normalize(vN); float face = gl_FrontFacing ? 1. : -1.; N *= face;
  float f = uFin >= 0. ? uFin : uFin < -1.5 ? min(finish(vW), -uFin - 2.) : finish(vW), fx = floor(vFx.y * 255. + .5);
  float n1 = texture2D(uNoise, vR.xz * .21 + vR.y * .17).r, n2 = texture2D(uNoise, vR.xy * .9 + vR.z * .5).g;
  float ndl = dot(N, uSun) + (n2 - .5) * .14, e = max(fwidth(ndl), .006), lit = smoothstep(.06 - e, .06 + e, ndl) * shadow(vW, N);
  vec3 an = abs(normalize(vRN)), p = vR; vec2 h = an.y > max(an.x, an.z) * 1.05 ? p.xz : an.x > an.z ? p.zy : p.xy;
  float a1 = h.x * .74 + h.y * .67, a2 = h.x * -.67 + h.y * .74, deep = smoothstep(-.25, -.6, ndl) + (1. - smoothstep(-.35, -.2, N.y)) * .6;
  float lamp = fx > 2.5 ? 1. : fx > .5 && fx < 1.5 ? step(.9, vCol.r) * step(.78, vCol.g) * step(vCol.b, .66) : 0.;   /* lit windows are not darkened at night */
  vec3 base = vCol * mix(uTint, vec3(1.), max(lamp, uRest * .5)), col = base * (.965 + n1 * .07);
  float ink = 0.;
  if (fx < .5) {
    col = mix(col * uShade * 1.06, col, lit);
    ink = strokes(a1, a2, (1. - lit) * .54, 7.5);
    if (deep > .02) ink = max(ink, strokes(a2, a1, (1. - lit) * .55 * min(deep, 1.), 9.));
    ink = max(ink, strokes(a1, a2, lit * smoothstep(.34, .1, ndl) * .34, 10.));
    ink *= uHatch;
  } else if (fx > 1.5 && fx < 2.5) {
    vec3 V = normalize(cameraPosition - vW), H = normalize(V + uSun); float s = dot(N, H) + (n2 - .5) * .03, g = max(fwidth(s), .002), r = 1. - max(dot(N, V), 0.);
    float band = smoothstep(.52, .56, r) * (1. - smoothstep(.74, .78, r)) * smoothstep(.0, .12, -N.x * .7 + N.y * .5 - .12);
    col = mix(vCol, uRim, band * .85); col = mix(col, uPaper, smoothstep(.965 - g, .965 + g, s));
  }
  vec3 inked = mix(col, uInk, ink * .82), bare = mix(uPaper, uInk, ink * .8 * smoothstep(.46, .6, f));
  float wash = smoothstep(.715, .735, f), rim = wash * (1. - smoothstep(.735, .80, f));
  if (uFin > .9) { wash = 1.; rim = 0.; }
  vec3 o = mix(bare, inked * (1. - rim * .16), wash);
  oCol = vec4(o, 1.); oInfo = vec4((fx > .5 && fx < 1.5) || fx > 2.5 ? vec2(.5) : normalize(vV).xy * face * .5 + .5, vFx.x, f);
}`;

const base = { glslVersion: T.GLSL3, vertexShader: VERT, fragmentShader: FRAG };
const cache = new Map();
/* fin: fixes how finished the drawing is (-1 follows the scene). rest: hatching sticks to the thing as it moves */
S.mat = (o = {}) => {
  const q = Object.assign({ fin: -1, rest: 0, side: T.FrontSide }, o), key = JSON.stringify(q); if (cache.has(key) && !o.own) return cache.get(key);
  const m = new T.ShaderMaterial({ ...base, side: q.side, uniforms: { ...U, uFin: { value: q.fin }, uRest: { value: q.rest } } }); cache.set(key, m); return m;
};

/* ---------- the sky: flat colour with engraved lines that thicken upwards ---------- */
S.sky = (lo, hi, o = {}) => {
  const g = new T.SphereGeometry(90, 40, 24), m = new T.ShaderMaterial({ glslVersion: T.GLSL3, side: T.BackSide, depthWrite: false, uniforms: { ...U, lo: { value: C(lo) }, hi: { value: C(hi) }, uFin: { value: o.fin === undefined ? -1 : o.fin }, k: { value: o.lines === undefined ? 1 : o.lines }, far: { value: o.far || 34 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `layout(location = 0) out vec4 o_[2];
#define oCol o_[0]
#define oInfo o_[1]
 varying vec3 vD; uniform vec3 lo, hi, uPaper, uInk; uniform float uFin, k, uDpr, far; ${FINISH}
    void main(){ vec3 d = normalize(vD); float t = d.y, n = texture2D(uNoise, vec2(atan(d.x, d.z) * .5, t * .8)).r;
      float f = uFin >= 0. ? uFin : finish(cameraPosition + d * far);
      vec3 c = mix(lo, hi, smoothstep(.0, .5, floor((t + (n - .5) * .08) * 11.) / 11.));
      float u = (t + (n - .5) * .014) * 62., w = smoothstep(.02, .55, t) * .42 * smoothstep(.35, .5, texture2D(uNoise, vec2(atan(d.x, d.z) * 1.4 + floor(u) * .31, floor(u) * .17)).g + t * .2), g = fwidth(u);
      float l = (1. - smoothstep(w * .5, w * .5 + g, abs(fract(u) - .5))) * step(.01, w) * k;
      vec3 q = mix(c, hi * .72, l * .75); float wash = smoothstep(.715, .735, f); if (uFin >= 0.) wash = 1.;
      oCol = vec4(mix(mix(uPaper, uInk, l * .3 * smoothstep(.45, .6, f)), q, wash), 1.); oInfo = vec4(.5, .5, 0., f); }` });
  const q = new T.Mesh(g, m); q.renderOrder = -10; q.frustumCulled = false; q.userData.sky = true; q.onBeforeRender = (r, s, c) => { q.position.copy(c.position); q.updateMatrixWorld(); q.modelViewMatrix.multiplyMatrices(c.matrixWorldInverse, q.matrixWorld); }; return q;
};

/* how far night has fallen on a place, 0 to 1. Only places with H.night darken */
const DAY = C('#ffffff'), DARK = C('#6673b4'), NLO = C('#4a5a9c'), NHI = C('#1d2350');
const PAPER = C('#f6f1e4');
S.nightfall = H => { U.uPaper.value.lerp(H.paper ? C(H.paper) : PAPER, .2); const k = H.night || 0, u = H.sky.material.uniforms; U.uTint.value.copy(DAY).lerp(H.dark ? C(H.dark) : DARK, k); if (H.night === undefined) return; if (!H.lo) { H.lo = u.lo.value.clone(); H.hi = u.hi.value.clone(); } u.lo.value.copy(H.lo).lerp(NLO, k); u.hi.value.copy(H.hi).lerp(NHI, k); };

/* ---------- the pen pass ---------- */
const PEN = `
precision highp float; varying vec2 vUv;
uniform sampler2D tCol, tInfo, tDepth, uNoise; uniform vec2 uRes, uNF; uniform float uDpr, uTime, uLine, uFade; uniform vec3 uInk, uPaper;
float W(vec2 u){ float z = texture2D(tDepth, u).r * 2. - 1.; return (uNF.y + uNF.x - z * (uNF.y - uNF.x)) / (2. * uNF.x * uNF.y); }  /* one over distance: straight across any flat surface */
void main(){
  vec2 px = 1. / uRes, q = vUv * uRes / uDpr; float t = floor(uTime * 5.) * .137;
  vec2 wob = (vec2(texture2D(uNoise, q / 210. + t).r, texture2D(uNoise, q / 210. + .43 - t).b) - .5) * 3.2 * uDpr;
  vec2 u = vUv + wob * px; float press = texture2D(uNoise, q / 330. + .2).g;
  float w0 = W(u); vec4 i0 = texture2D(tInfo, u); float dist = 1. / max(w0, 1e-4), near = clamp(5. / dist, .55, 1.35);
  float R = uLine * uDpr * (.55 + press * .9) * near, ri = R * mix(.8, .5, smoothstep(6., 13., dist)), sil = 0., inn = 0., fm = i0.a, wm = w0;
  vec3 n0 = vec3(i0.xy * 2. - 1., 0.); n0.z = sqrt(max(0., 1. - dot(n0.xy, n0.xy)));
  for (int k = 0; k < 4; k++) {
    float a = float(k) * .7854; vec2 o = vec2(cos(a), sin(a)) * px;
    vec2 A = u + o * R * 1.45, B = u - o * R * 1.45; float wa = W(A), wb = W(B);
    sil += smoothstep(.03, .075, abs(wa + wb - 2. * w0) / max(w0, min(wa, wb))); wm = max(wm, max(wa, wb));
    vec4 ia = texture2D(tInfo, u + o * ri), ib = texture2D(tInfo, u - o * ri); fm = max(fm, max(ia.a, ib.a));
    inn += step(.002, abs(ia.b - i0.b)) + step(.002, abs(ib.b - i0.b));
    vec3 na = vec3(ia.xy * 2. - 1., 0.), nb = vec3(ib.xy * 2. - 1., 0.); na.z = sqrt(max(0., 1. - dot(na.xy, na.xy))); nb.z = sqrt(max(0., 1. - dot(nb.xy, nb.xy)));
    inn += (step(dot(na, n0), .62) + step(dot(nb, n0), .62)) * .8;
  }
  sil = smoothstep(.35, 1.5, sil); inn = smoothstep(.8, 3.4, inn) * .92; float e = max(sil, inn);
  vec2 reg = vec2(.9, -.6) * uDpr + wob * -.35; vec3 col = texture2D(tCol, vUv + reg * px).rgb;   /* the colour is printed a hair out of line with the ink */
  float d2 = 1. / max(wm, 1e-4), far = smoothstep(9., 46., d2);
  float ink = smoothstep(.27, .37, fm), pencil = smoothstep(.035, .12, fm) * (1. - ink);
  float dash = smoothstep(.36, .5, texture2D(uNoise, q / 60. + 7.3).g) * (.55 + .45 * texture2D(uNoise, q / 9.).a);
  float lum = dot(col, vec3(.3, .59, .11)); vec3 lc = mix(uInk, mix(uInk, col, .55), far);
  if (sil < .5) lc = mix(lc, vec3(.36, .42, .56), 1. - smoothstep(.12, .2, lum));
  col = mix(col, lc, e * ink * mix(1., .62, far)); col = mix(col, vec3(.45, .47, .56), e * pencil * dash * .6);
  if (uFade > 0.) { float g = texture2D(uNoise, q / 520.).r * .62 + texture2D(uNoise, q / 90.).g * .16 + (1. - length((vUv - .5) * vec2(1.3, 1.1))) * .34, k = uFade * 1.24 - .08; col = mix(col, uPaper, smoothstep(g - .012, g + .012, k)); col = mix(col, uInk, .55 * smoothstep(.03, .0, abs(g - k)) * step(uFade, .995)); }   /* the page is rubbed out from the edges in */
  float grain = texture2D(uNoise, q / 128.).a, fib = texture2D(uNoise, q / vec2(300., 46.)).g;
  col *= .975 + (grain - .5) * .075 + (fib - .5) * .05 + .02; gl_FragColor = vec4(col, 1.);
}`;

/* ---------- putting a frame together ---------- */
S.Ink = class {
  constructor(canvas, o = {}) {
    const r = this.r = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!o.keep }); r.autoClear = false; r.outputColorSpace = T.LinearSRGBColorSpace; r.info.autoReset = false;
    U.uNoise.value = makeNoise(); const n = o.shadow || 2048;
    this.sh = new T.WebGLRenderTarget(n, n, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); this.sh.depthTexture = new T.DepthTexture(n, n, T.UnsignedIntType); this.sh.depthTexture.minFilter = this.sh.depthTexture.magFilter = T.NearestFilter; U.uShadow.value = this.sh.depthTexture;
    this.lc = new T.OrthographicCamera(-1, 1, 1, -1, 1, 80); this.dm = new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide });
    this.rt = new T.WebGLMultipleRenderTargets(4, 4, 2, { minFilter: T.NearestFilter, magFilter: T.NearestFilter }); this.rt.texture[0].minFilter = this.rt.texture[0].magFilter = T.LinearFilter; this.rt.depthTexture = new T.DepthTexture(4, 4, T.UnsignedIntType);
    this.pm = new T.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: PEN,
      uniforms: { tCol: { value: this.rt.texture[0] }, tInfo: { value: this.rt.texture[1] }, tDepth: { value: this.rt.depthTexture }, uNoise: U.uNoise, uRes: { value: new T.Vector2() }, uNF: { value: new T.Vector2() }, uDpr: U.uDpr, uTime: U.uTime, uLine: { value: 1.25 }, uFade: { value: 0 }, uInk: U.uInk, uPaper: U.uPaper } });
    this.ps = new T.Scene(); const q = new T.Mesh(new T.PlaneGeometry(2, 2), this.pm); q.frustumCulled = false; this.ps.add(q); this.pc = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }
  size(w, h, dpr) { this.w = w; this.h = h; this.r.setPixelRatio(1); const W = Math.round(w * dpr), H = Math.round(h * dpr); this.r.setSize(W, H, false); this.rt.setSize(W, H); this.pm.uniforms.uRes.value.set(W, H); U.uDpr.value = dpr; }
  /* look: { sun, centre, span } says where the light comes from and what it must cover */
  frame(scene, cam, look) {
    const r = this.r, L = this.lc, s = look.sun, c = look.centre; r.info.reset();
    U.uTime.value = S.time; U.uSun.value.set(...s).normalize(); U.uPx.value = 2 * Math.tan(cam.fov * Math.PI / 360) / this.h; U.uPx.value /= U.uDpr.value; this.pm.uniforms.uNF.value.set(cam.near, cam.far);
    L.left = L.bottom = -look.span; L.right = L.top = look.span; L.position.set(...c).addScaledVector(U.uSun.value, 40); L.lookAt(...c); L.updateProjectionMatrix(); L.updateMatrixWorld(); U.uShadowM.value.multiplyMatrices(L.projectionMatrix, L.matrixWorldInverse);
    if (!(this.lazy && this.last === scene && (this.n = (this.n || 0) + 1) % 2)) {   /* on a slow phone the shadows are drawn every other frame */
      this.last = scene; const hid = []; scene.traverse(q => { if ((q.isMesh) && q.visible && !q.userData.cast) { q.visible = false; hid.push(q); } });
      scene.overrideMaterial = this.dm; r.setRenderTarget(this.sh); r.clear(); r.render(scene, L); scene.overrideMaterial = null; for (const q of hid) q.visible = true;
    }
    r.setRenderTarget(this.rt); r.setClearColor(0xffffff, 0); r.clear(); r.render(scene, cam);
    r.setRenderTarget(null); r.render(this.ps, this.pc);
  }
};
}
