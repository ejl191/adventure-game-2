'use strict';
/* The art sample: shows the scenes, lets you turn them and draw them in. */
try {
const S = window.UM, T = THREE, $ = id => document.getElementById(id), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SETS = { town: S.town, map: S.map, hattie: S.portrait, quibble: S.creatures }, made = {};
const side = matchMedia('(orientation: landscape) and (max-height: 500px)'), canvas = $('view'), ink = new S.Ink(canvas), cam = new T.PerspectiveCamera(30, 1, .5, 100);
S.look = 'coat';
let cur, turn = 0, turnTo = 0, tilt = 0, tiltTo = 0, amount = .5, amountTo = .5, mood = null, quality = 1;
S.hold = location.search.includes('hold');   /* the picture-taking tools step the clock themselves */

const POSE = {
  stand: { armL: [-.3, 0, .28], foreL: [-1.9, 0, -.75], armR: [.12, 0, -.62], foreR: [-.35, 0, 1.25], legL: [0, .1, .05], legR: [0, -.1, -.06] },
  map: { armL: [-.62, 0, .16], armR: [-.62, 0, -.16], foreL: [-1.0, 0, -.22], foreR: [-1.0, 0, .22], head: [.12, .05, 0], legL: [0, 0, .05], legR: [.05, 0, -.05] },
  point: { armL: [-1.45, .1, .25], foreL: [-.12, 0, 0], armR: [.18, 0, -.42], foreR: [-1.25, 0, .5], head: [-.06, .12, 0], legL: [-.1, 0, .07], legR: [.12, 0, -.05], shinR: [.1, 0, 0] }
};
/* puts the chosen look into the scene on show */
const dress = () => {
  const c = cur, old = c.h, h = old.look === S.look ? old : S.hattie(S.look); if (h !== old) { h.o.position.copy(old.o.position); h.o.rotation.copy(old.o.rotation); h.o.scale.copy(old.o.scale); c.group.remove(old.o); old.m.geometry.dispose(); c.group.add(h.o); c.h = h; if (c.spin) c.spin = h.o; }
  h.blink = S.blinker(3); setPose(h, c.pose); if (c.pose === 'map' && !h.map) { h.map = S.heldMap(); h.o.add(h.map); h.o.updateMatrixWorld(true); const a = h.B.handL.getWorldPosition(new T.Vector3()), b = h.B.handR.getWorldPosition(new T.Vector3()); a.add(b).multiplyScalar(.5); h.o.worldToLocal(a); h.map.position.set(a.x, a.y - .035, a.z + .045); h.map.rotation.x = -.95; }
};
const setPose = (h, name) => { const p = POSE[name]; for (const b in h.B) { const q = p[b] || [0, 0, 0]; h.B[b].rotation.set(...q); } h.pose = p; };
const moveHattie = (h, name, dt, m) => {
  const t = S.time, B = h.B, p = h.pose, w = still ? 0 : 1, br = Math.sin(t * 1.7) * w, tl = S.face(h, m, dt, still ? 1 : h.blink(dt));
  B.sc1.rotation.set(0, Math.sin(t * 1.9) * .16 * w, Math.sin(t * 1.4) * .1 * w); B.sc2.rotation.set(0, Math.sin(t * 1.9 - 1) * .26 * w, Math.sin(t * 1.4 - .9) * .2 * w);
  B.chest.rotation.x = .012 * br; B.hips.position.y = B.hips.userData.rest.y - .003 * (1 + br); for (const s of ['L', 'R']) { const a = p['arm' + s] || [0, 0, 0]; B['arm' + s].rotation.x = a[0] + br * .015; B['arm' + s].rotation.z = a[2] + (s === 'L' ? 1 : -1) * br * .012; }
  const q = p.head || [0, 0, 0]; B.head.rotation.set(q[0] + Math.sin(t * .6) * .025 * w, q[1] + Math.sin(t * .43) * .09 * w, tl);
};
const moveQuibble = (q, i, dt) => {
  const t = S.time + i * 2.1, B = q.B, w = still ? 0 : 1, e = still ? 1 : q.blink(dt), br = Math.sin(t * 2.1) * w; B.eyeL.scale.y = B.eyeR.scale.y = e;
  const hd = B.head || B.top; hd.rotation.z = Math.sin(t * .8) * .07 * w; if (B.head) B.head.rotation.y = Math.sin(t * .55) * .28 * w; if (B.body) B.body.scale.set(1 - br * .012, 1 + br * .016, 1 - br * .012);
  if (B.t1) { B.t1.rotation.y = Math.sin(t * 1.3) * .1 * w; B.t2.rotation.z = Math.sin(t * 1.3 + .7) * .13 * w; B.t3.rotation.z = Math.sin(t * 1.3 + 1.4) * .22 * w; } if (B.wingL) { const f = Math.max(0, Math.sin(t * .9) - .8) * 1.6 * w; B.wingL.rotation.z = f; B.wingR.rotation.z = -f; } if (B.armL) { B.armL.rotation.z = br * .1; B.armR.rotation.z = -br * .1; }
};

S.wear = l => { S.look = l; if (cur && cur.h && cur.h.look !== l) dress(); for (const b of document.querySelectorAll('[data-look]')) b.setAttribute('aria-pressed', b.dataset.look === l); };
S.show = id => {
  if (!SETS[id]) id = 'town'; const had = made[id]; cur = had || (made[id] = SETS[id]());
  if (!had) { cur.scene = new T.Scene(); cur.scene.add(cur.sky, cur.group); if (cur.h) dress(); for (const q of [cur.q, ...(cur.Q || [])]) if (q) q.blink = S.blinker(7 + (cur.Q ? cur.Q.indexOf(q) : 0) * 5); }
  if (cur.h && cur.h.look !== S.look) dress();
  turn = turnTo = tilt = tiltTo = 0; mood = cur.mood; amount = amountTo = id === 'town' ? .5 : .5; $('amount').value = Math.round(amount * 100); moods();
  document.body.dataset.scene = id; for (const b of document.querySelectorAll('[data-go]')) b.setAttribute('aria-pressed', b.dataset.go === id); for (const n of document.querySelectorAll('[data-note]')) n.hidden = !n.dataset.note.split(' ').includes(id);
  fit();
};
const moods = () => { for (const b of document.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', b.dataset.mood === mood); };
function spots() {
  const U = S.U, c = cur, put = (L, a) => { L.forEach((v, i) => { const q = a[i]; if (q) v.set(...q); else v.set(0, 0, 0, 0); }); };
  U.uBase.value = c.base; U.uSoft.value = c.soft; const a = amount;
  if (c.id === 'map') put(U.uDraw.value, c.draw.map(q => [q[0], q[1], q[2], S.lerp(1.5, c.full, Math.pow(a, 1.35))])); else put(U.uDraw.value, []);
  U.uHole.value.forEach((v, i) => { const q = c.hole[i]; if (q && a < .995) v.set(q[0], q[1], q[2], S.lerp(q[3], q[4], a)); else v.set(0, 0, 0, -99); });
}
function fit() { const r = canvas.getBoundingClientRect(); if (!r.width) return; const d = Math.min(window.devicePixelRatio || 1, 2) * quality; ink.size(r.width, r.height, Math.max(1, d)); cam.aspect = r.width / r.height; }
function place() {
  const c = cur.cam, at = new T.Vector3(...c.at), d = new T.Vector3(...c.from).sub(at), a = cam.aspect; let k = side.matches ? 1.07 : 1, fov = c.fov;
  if (cur.id === 'town' || cur.id === 'map') { if (a < 1.6) fov = Math.min(56, 2 * Math.atan(Math.tan(c.fov * Math.PI / 360) * Math.min(1.45, 1.6 / a)) * 180 / Math.PI); }
  if (c.wide) { const half = Math.tan(fov * Math.PI / 360) * a * d.length(); k = Math.max(k, c.wide / 2 / half); }
  d.multiplyScalar(k); if (!cur.spin) d.applyAxisAngle(new T.Vector3(0, 1, 0), turn); else cur.spin.rotation.y = -turn; d.y += tilt * d.length();
  cam.fov = fov; cam.near = c.near; cam.far = c.far; cam.position.copy(at).add(d); cam.lookAt(at);
  if (side.matches) { const w = canvas.clientWidth, h = canvas.clientHeight; cam.setViewOffset(w, h, 0, cur.id === 'town' || cur.id === 'map' ? 44 : 18, w, h); } else cam.clearViewOffset();   /* keep feet clear of the buttons */ cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
let last = 0, slow = 0, n = 0;
function draw(dt) {
  S.tick(dt); turn = S.damp(turn, turnTo, 9, dt); tilt = S.damp(tilt, tiltTo, 9, dt); amount = S.damp(amount, amountTo, 3.2, dt);
  if (cur.h) moveHattie(cur.h, cur.pose, dt, mood); if (cur.q) moveQuibble(cur.q, 0, dt); (cur.Q || []).forEach((q, i) => moveQuibble(q, i, dt));
  spots(); place(); ink.frame(cur.scene, cam, cur);
}
S.draw = draw; S.info = () => ({ calls: ink.r.info.render.calls, tris: ink.r.info.render.triangles });
function loop(t) {
  requestAnimationFrame(loop); if (document.hidden) return; const dt = Math.min(.05, (t - last) / 1000 || .016), raw = t - last; last = t; draw(dt);
  if (!S.hold && raw < 400) { n++; if (raw > 30) slow++; if (n >= 90) { if (slow > 60 && quality > .55) { quality *= .8; fit(); } n = slow = 0; } }   /* a slower phone gets a slightly softer picture */
}

document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { S.show(b.dataset.go); try { history.replaceState(null, '', '#' + b.dataset.go); } catch (e) { /* framed */ } }));
document.querySelectorAll('[data-look]').forEach(b => b.addEventListener('click', () => S.wear(b.dataset.look)));
document.querySelectorAll('[data-mood]').forEach(b => b.addEventListener('click', () => { mood = b.dataset.mood; moods(); }));
$('amount').addEventListener('input', e => { amountTo = e.target.value / 100; });
let drag = null; canvas.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, turnTo, tiltTo]; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* gone */ } });
canvas.addEventListener('pointermove', e => { if (!drag) return; const s = cur.cam.swing, w = canvas.clientWidth; turnTo = drag[2] - (e.clientX - drag[0]) / w * (cur.spin ? 5 : 1.1); if (!cur.spin) turnTo = S.clamp(turnTo, -s, s); tiltTo = S.clamp(drag[3] + (e.clientY - drag[1]) / canvas.clientHeight * .4, -.06, .16); });
for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { drag = null; });
canvas.addEventListener('keydown', e => { const k = { ArrowLeft: -.12, ArrowRight: .12 }[e.key]; if (k) { turnTo += k; if (!cur.spin) turnTo = S.clamp(turnTo, -cur.cam.swing, cur.cam.swing); e.preventDefault(); } });
new ResizeObserver(fit).observe(canvas); addEventListener('hashchange', () => S.show(location.hash.slice(1)));
S.show(location.hash.slice(1) || 'town'); draw(.016); if (!S.hold) requestAnimationFrame(loop); $('wait').remove();
} catch (e) { const w = document.getElementById('wait'); if (w) w.textContent = 'This picture needs 3D graphics (WebGL 2), and this browser would not start them.'; throw e; }
