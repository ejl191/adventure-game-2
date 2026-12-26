'use strict';
/* Scenes, walking, cameras, touching things, and the little script language the story is written in. */
{
const S = window.UM, T = THREE, $ = id => document.getElementById(id);
S.scenes = {}; S.scene = (id, d) => { S.scenes[id] = d; }; S.busy = 0; S.cur = null;
S.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const R = S.R = { q: 2, w: 852, h: 393, cam: new T.PerspectiveCamera(34, 2, 1, 110), init(canvas) { this.ink = new S.Ink(canvas, { shadow: 2048 }); this.fade = this.ink.pm.uniforms.uFade; }, resize(w, h) { this.w = w; this.h = h; const d = window.devicePixelRatio || 1; this.ink.size(w, h, Math.max(.75, [Math.min(d, 1), Math.min(d, 1.4), Math.min(d, 2)][this.q])); } };
S.floorAt = (x, z) => S.cur && S.cur.H ? S.cur.H.floor(x, z) : 0;

/* ---------- walking: a grid over the floor and A* ---------- */
const CELL = .2;
const makeNav = d => {
  const get = v => typeof v === 'function' ? v() : v, walk = get(d.walk), block = get(d.block) || [], xs = walk.flatMap(r => [r[0], r[2]]), zs = walk.flatMap(r => [r[1], r[3]]), x0 = Math.min(...xs), z0 = Math.min(...zs), W = Math.ceil((Math.max(...xs) - x0) / CELL) + 1, D = Math.ceil((Math.max(...zs) - z0) / CELL) + 1, ok = new Uint8Array(W * D);
  const P = i => [x0 + (i % W) * CELL, z0 + Math.floor(i / W) * CELL]; for (let i = 0; i < W * D; i++) { const [x, z] = P(i); ok[i] = walk.some(r => x >= r[0] - .01 && x <= r[2] + .01 && z >= r[1] - .01 && z <= r[3] + .01) && !block.some(b => Math.hypot(x - b[0], z - b[1]) < b[2]) ? 1 : 0; }
  const near = (x, z) => { let b = -1, m = 1e9; for (let i = 0; i < W * D; i++) if (ok[i]) { const p = P(i), q = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (q < m) { m = q; b = i; } } return b; };
  const clear = (a, b) => { const n = Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / .08); for (let i = 0; i <= n; i++) { const x = S.lerp(a[0], b[0], i / n), z = S.lerp(a[1], b[1], i / n), q = Math.round((x - x0) / CELL) + Math.round((z - z0) / CELL) * W; if (!ok[q]) return false; } return true; };
  return { back: z0, near: (x, z) => P(near(x, z)), path(a, b) {
    const s = near(...a), e = near(...b), g = new Float32Array(W * D).fill(1e9), from = new Int32Array(W * D).fill(-1), open = [s], ep = P(e); g[s] = 0; const h = i => { const p = P(i); return Math.hypot(p[0] - ep[0], p[1] - ep[1]); }, f = new Float32Array(W * D).fill(1e9); f[s] = h(s);
    while (open.length) { let k = 0; for (let i = 1; i < open.length; i++) if (f[open[i]] < f[open[k]]) k = i; const c = open.splice(k, 1)[0]; if (c === e) break; const cx = c % W, cz = Math.floor(c / W); for (let dx = -1; dx < 2; dx++) for (let dz = -1; dz < 2; dz++) { if (!dx && !dz) continue; const x = cx + dx, z = cz + dz; if (x < 0 || z < 0 || x >= W || z >= D) continue; const n = x + z * W; if (!ok[n] || (dx && dz && (!ok[cx + dx + cz * W] || !ok[cx + (cz + dz) * W]))) continue; const q = g[c] + Math.hypot(dx, dz) * CELL; if (q < g[n] - 1e-4) { g[n] = q; f[n] = q + h(n); from[n] = c; if (!open.includes(n)) open.push(n); } } }
    if (e !== s && from[e] < 0) return null; const p = []; for (let i = e; i >= 0; i = from[i]) p.unshift(P(i)); const out = []; let i = 0; while (i < p.length - 1) { let j = p.length - 1; while (j > i + 1 && !clear(p[i], p[j])) j--; out.push(p[j]); i = j; } return out.length ? out : [p[0]]; } };
};
/* when a way opens or closes */
S.renav = () => { S.cur.nav = makeNav(S.cur.def); };
/* walk somebody; resolves true on arrival, false if they were sent elsewhere */
S.walk = (who, x, z, run) => { const c = S.cur, p = typeof who === 'string' ? c.ppl[who] : who; if (p.go) return p.go(x, z); if (p.done) { const f = p.done; p.done = null; f(false); } if (Math.hypot(p.pos.x - x, p.pos.z - z) < .06) { p.path = null; return Promise.resolve(true); } const q = p.free ? [[x, z]] : c.nav.path([p.pos.x, p.pos.z], [x, z]); if (!q) return Promise.resolve(false); p.path = q; p.run = !!run; return new Promise(r => { p.done = r; }); };

/* ---------- camera ---------- */
const cam = S.cam = { p: new T.Vector3(0, 2, 9), t: new T.Vector3(0, 1.5, 0), f: 36, shot: null, k: 0, shake: 0 };
const _a = new T.Vector3(), _b = new T.Vector3();
const goalOf = sh => { let dx = 0; if (sh.track) { const [lo, hi, k] = sh.track; dx = S.clamp(S.cur.hero.pos.x * (k || 1), lo, hi); } _a.set(sh.p[0] + dx, sh.p[1], sh.p[2]); _b.set(sh.t[0] + dx, sh.t[1], sh.t[2]); return sh; };
/* ease 0 is a cut; otherwise the speed of the move */
S.shot = (sh, ease = 0) => { if (typeof sh === 'string') sh = S.cur.def.shots[sh]; cam.shot = sh; cam.k = ease; if (!ease) { goalOf(sh); cam.p.copy(_a); cam.t.copy(_b); cam.f = sh.f; } };
const camTick = (dt, t) => { if (!cam.shot) return; const s = goalOf(cam.shot), k = cam.k || (s.track ? 3.2 : 30); for (const q of 'xyz') { cam.p[q] = S.damp(cam.p[q], _a[q], k, dt); cam.t[q] = S.damp(cam.t[q], _b[q], k, dt); } cam.f = S.damp(cam.f, s.f, k, dt); cam.shake = S.damp(cam.shake, 0, 2.2, dt);
  const C = R.cam, d = cam.p.distanceTo(cam.t) * .0028 * (S.still ? 0 : 1), H = S.cur.H; C.position.copy(cam.p); C.position.x += Math.sin(t * .31) * d + Math.sin(t * 41) * cam.shake; C.position.y += Math.sin(t * .43 + 1) * d * .6 + Math.sin(t * 53) * cam.shake; C.up.set(0, 1, 0); C.lookAt(cam.t); const as = R.w / R.h; let f = cam.f * Math.PI / 180; if (as < 1.9) f = 2 * Math.atan(Math.tan(f / 2) * Math.min(1.35, 1.9 / as)); C.fov = f * 180 / Math.PI; C.aspect = as; C.near = Math.min(H.near, .6); C.far = H.far; C.updateProjectionMatrix(); C.updateMatrixWorld(); };
S.one = (p, o = {}) => { const e = p.eye(new T.Vector3()), q = o.other && o.other.eye(new T.Vector3()), s = q ? Math.sign(q.x - e.x) || 1 : 0, d = o.d || 2.7; return { p: [e.x + s * .75, e.y + .06, e.z + d], t: [e.x + s * .3, e.y - .27, e.z], f: o.f || 29 }; };
S.two = (a, b, o = {}) => { const e = a.eye(new T.Vector3()), q = b.eye(new T.Vector3()), sep = Math.hypot(e.x - q.x, (e.z - q.z) * .5), dv = Math.abs(e.y - q.y), z = Math.max(e.z, q.z), y = (e.y + q.y) / 2; return { p: [(e.x + q.x) / 2, y + .16, z + Math.max(3.1, sep * 1.35 + 1.8, dv * 2.1 + 2.7)], t: [(e.x + q.x) / 2, y - .42 + dv * .12, z], f: o.f || 33 }; };
const near = who => { const c = S.cur, d = c.def.close && c.def.close[who]; return d && (typeof d === 'function' ? d(c) : d); };
S.convCam = who => { const c = S.cur, v = c.conv, p = c.ppl[who]; if (!p || v.last === who) return; v.last = who; v.n++; if (who === 'quibble' && v.who !== who && !p.to) { const o = c.ppl[v.who]; p.faceTo(o.pos.x, o.pos.z, .62); p.look = o; } const n = near(who); if (n) return S.shot(n); const o = (v.who === who ? c.hero : c.ppl[v.who]) || c.hero; if (v.n % 6 === 1 && !near(v.who)) S.shot(S.two(c.hero, c.ppl[v.who])); else S.shot(S.one(p, { other: o, d: who === 'quibble' ? 2.3 : 0 })); };

/* ---------- how much of a place is drawn: 0 to 1 ---------- */
const spots = () => { const U = S.U, c = S.cur, H = c.H, a = c.amt; S.nightfall(H); const put = (L, n) => L.forEach((v, i) => { const q = n[i]; v.set(...(q || [0, 0, 0, -99])); }); U.uBase.value = H.base; U.uSoft.value = H.soft; put(U.uDraw.value, (H.draw || []).map(q => [q[0], q[1], q[2], Math.max(.01, S.lerp(q[3], q[4], a))])); put(U.uHole.value, [...H.hole.map(q => a > .995 && q[4] < 0 ? null : [q[0], q[1], q[2], S.lerp(q[3], q[4], a)]), ...(c.bites || [])]); };
S.amt = (to, sec) => { const c = S.cur, a = c.amt; return S.tween(sec, (_, k) => { c.amt = S.lerp(a, to, k * k * (3 - 2 * k)); }); };

/* ---------- scenes ---------- */
let fades = 0; S.fade = (to, sec = .7) => { const f = R.fade, a = f.value, me = ++fades; return S.tween(sec, k => { if (me === fades) f.value = S.lerp(a, to, k); }); };   /* the latest one wins */
S.goto = async (id, o = {}) => {
  S.busy++; S.ui.hud(false); S.ui.hold(null); if (R.fade.value < 1) await S.fade(1, o.cut ? .01 : .75); cam.shake = 0;
  if (S.cur) { for (const k in S.cur.ppl) S.cur.ppl[k].done = null; if (S.cur.hero) S.cur.hero.path = null; $('marks').replaceChildren(); }
  const def = S.scenes[id], H = S.sets[def.set](), scene = new T.Scene(), c = S.cur = { id, def, H, scene, ppl: {}, hot: [], conv: null, amt: 1 }; scene.add(H.sky, H.g); c.amt = def.amt ? def.amt() : 1; c.nav = makeNav(def); if (id !== 'title') { S.state.scene = id; if (def.inside) S.state.sheet = id; else S.state.place = id; }
  c.put = (key, p, q = {}) => { p.key = key; if (q.scale) p.g.scale.setScalar(p.sc = q.scale); if (q.pose) p.pose = p.rest = q.pose; if (q.mood) p.face = p.mood = q.mood; p.place(q.x || 0, q.z || 0, q.ry || 0, q.y); scene.add(p.g); c.ppl[key] = p; return p; };
  c.add = (key, look, q = {}) => c.put(key, new S.Person(look), q);
  const h = c.hero = c.add('hattie', 'coat', { scale: 1.12 }); if (S.isPale()) S.pale(h); h.onStep = () => S.A.play(def.step || 'step'); let sp = def.spots[o.spot || (o.resume && def.spots.resume ? 'resume' : 'start')] || def.spots.start; const was = o.cross && S.state.at && S.state.at[id]; if (was) { const n = c.nav.near(was[0], was[1]); sp = [n[0], n[1], .2]; } h.place(sp[0], sp[1], sp[2] || 0);
  if (S.is('quibble') && !def.alone) { const q = c.put('quibble', new S.Quibble()), n = c.nav.near(sp[0] - 1.2, sp[1] + .3); q.place(n[0], n[1], .2); }
  c.hot = (def.hotspots || []).map(q => Object.assign({}, q)); if (def.quibble) c.hot.push({ id: 'quibble', name: 'Quibble', who: 'quibble', dy: .35, r: .34, when: () => !!S.cur.ppl.quibble, stand: null, talk: def.quibble, look: null, items: { any: () => S.cyc('qitem', ['“I’ve got a tail. I don’t need a *thing*.”', '“What would I do with that? Be specific.”']) } }); def.setup(c, o); for (const k of c.hot) { const e = document.createElement('i'); if (k.exit) e.className = 'exit'; $('marks').append(e); k.el = e; }
  S.shot(o.shot || 'main'); S.A.music(typeof def.music === 'function' ? def.music() : def.music); S.A.ambience((typeof def.amb === 'function' ? def.amb() : def.amb) || {});
  await S.wait(.05); if (!o.keep) S.fade(0, o.cut ? .01 : 1); if (def.enter) await def.enter(c, o); if (S.cur === c) { c.conv = null; c.camLock = false; if (!o.stay) S.shot('main', c.calm ? 1.6 : 0); } S.busy--; if (!S.busy && !S.inTitle) { S.ui.hud(true); S.save(); }
};
/* run a scripted moment with the player's hands off */
S.run = async fn => { S.busy++; S.ui.hud(false); try { await fn(S.cur); } catch (e) { console.error(e); } S.busy--; const c = S.cur; if (!S.busy && !S.inTitle) { if (c.conv || c.moved || cam.shot !== c.def.shots.main) { c.conv = null; c.moved = false; S.shot('main', c.calm ? 1.6 : 0); c.calm = false; } c.camLock = false; for (const k in c.ppl) { const p = c.ppl[k]; p.look = null; p.face = p.mood; if (p.rest && p !== c.hero) p.pose = p.rest; } c.hero.pose = 'idle'; S.ui.hud(true); S.save(); } };

/* ---------- conversation ---------- */
S.meet = (who, o = {}) => { const c = S.cur, h = c.hero, p = c.ppl[who]; c.conv = { who, n: 0, last: null }; if (!o.still) { h.faceTo(p.pos.x, p.pos.z, .4); if (!p.fixed) p.faceTo(h.pos.x, h.pos.z, who === 'quibble' ? .6 : .4); } h.look = p; p.look = h; };
/* topics: [{id, q, when, once, run}] ; run is a script string or a function */
S.topics = async (list, bye = 'I’d better get on.') => { for (;;) { const L = list.filter(t => (!t.when || t.when()) && !(t.once && S.state.asked[t.id])); if (!L.length) return; const o = L.map(t => ({ q: t.q, old: !!S.state.asked[t.id], id: t.id })); o.push({ q: bye, bye: true }); const c = S.cur; if (c.conv && !c.camLock) { c.conv.last = null; S.shot(near(c.conv.who) || S.two(c.hero, c.ppl[c.conv.who])); } const i = await S.choose(o); if (i >= L.length) return; S.state.asked[L[i].id] = 1; const r = L[i].run, v = typeof r === 'string' ? await S.play(r) : await r(S.cur); if (v === 'end') return; } };

/* the script language, one instruction a line:
   H: words           somebody speaks (letters below), H(pleased): sets a face too
   > words            a caption        ~1.5   wait       !bell   a sound
   =hattie reach      a pose           ^hattie -1 2      walk there          @main .8  go to a shot
   ?crumb hattie      look at somebody (or at nobody) */
const WHO = { H: 'hattie', Q: 'quibble', F: 'frank', C: 'crumb', P: 'pip', L: 'legend', S: 'something', U: 'sun', D: 'draft', O: 'ottoline', M: 'moon', G: 'goat', N: 'snail', K: 'lake', W: 'sow', E: 'everybody', B: 'owl', Y: 'barnaby', Z: 'sack' };
S.play = async txt => {
  for (let l of txt.split('\n')) { l = l.trim(); if (!l) continue; const c = S.cur; let m;
    if ((m = /^([A-Z])(?:\((\w+)\))?: (.*)$/.exec(l))) await S.say(WHO[m[1]], m[3], m[2]); else if (l[0] === '>') await S.caption(l.slice(1).trim()); else if (l[0] === '~') await S.wait(+l.slice(1)); else if (l[0] === '!') S.A.play(l.slice(1));
    else if (l[0] === '=') { const [w, p] = l.slice(1).split(' '); if (c.ppl[w]) c.ppl[w].pose = p; } else if (l[0] === '^') { const [w, x, z] = l.slice(1).split(' '); await S.walk(w, +x, +z); } else if (l[0] === '?') { const [w, x] = l.slice(1).split(' '); if (c.ppl[w]) c.ppl[w].look = c.ppl[x] || null; } else if (l[0] === '@') { const [n, e] = l.slice(1).split(' '); if (n === 'auto') { c.camLock = false; if (c.conv) c.conv.last = null; } else { S.shot(n, +e || 0); c.camLock = true; } c.moved = true; } else throw new Error('script? ' + l); }
};

/* ---------- touching things ---------- */
const _v = new T.Vector3();
S.project = p => { _v.set(p[0], p[1], p[2]).project(R.cam); return [(_v.x * .5 + .5) * S.view.w, (.5 - _v.y * .5) * S.view.h, _v.z]; };
S.hotAt = h => { if (h.who) { const p = S.cur.ppl[h.who]; return [p.pos.x, p.pos.y + (h.dy || 1.05), p.pos.z]; } return typeof h.at === 'function' ? h.at() : h.at; };
S.hotOn = h => !h.when || h.when();
S.tapWorld = (x, y) => {
  const c = S.cur; if (S.busy || !c || S.inTitle) return; if (S.ui.verbsOpen()) { S.ui.closeVerbs(); return; } if (S.ui.bagOpen) S.ui.bag(false);
  let best = null, bd = 1; for (const h of c.hot) { if (!S.hotOn(h)) continue; const p = S.hotAt(h), a = S.project(p); if (a[2] > 1) continue; const b = S.project([p[0], p[1] + (h.r || .45), p[2]]), r = Math.max(24, Math.abs(a[1] - b[1])), rx = r * (h.wide || 1), d = Math.hypot((x - a[0]) / Math.max(26, rx), (y - a[1]) / r); if (d < bd) { bd = d; best = h; } }
  if (best) { if (S.ui.held && !best.exit) return S.act(best, 'item', S.ui.held); const v = ['look', 'talk', 'use'].filter(q => best[q]); if (best.exit) return S.act(best, 'exit'); if (v.length === 1) return S.act(best, v[0]); const p = S.project(S.hotAt(best)); S.ui.verbs(best, p[0], p[1]); S.A.play('tap'); return; }
  /* the ground is folded, so feel for it in a few steps */
  _v.set(x / S.view.w * 2 - 1, 1 - y / S.view.h * 2, .5).unproject(R.cam).sub(R.cam.position).normalize(); const o = R.cam.position; let gx, gz, gy = S.floorAt(c.hero.pos.x, c.hero.pos.z); if (_v.y < -.01) for (let i = 0; i < 4; i++) { const k = (gy - o.y) / _v.y; gx = o.x + _v.x * k; gz = o.z + _v.z * k; if (gz < c.nav.back - 6) break; gy = S.floorAt(gx, gz); } if (gx === undefined || gz < c.nav.back - 6) { const k = (c.hero.pos.z - 1 - o.z) / _v.z; gx = o.x + _v.x * k; gz = -99; }
  const q = c.nav.near(gx, Math.max(gz, -30)), now = performance.now(), run = now - (S.lastTap || 0) < 420; S.lastTap = now; c.pal = null; S.walk(c.hero, q[0], q[1], run);
};
let noN = 0;
S.act = async (h, verb, item) => {
  const c = S.cur, hero = c.hero; if (S.busy) return; if (item) S.ui.hold(null); S.ui.bag(false); const at = S.hotAt(h);
  c.pal = (typeof h.pal === 'function' ? h.pal() : h.pal) || null; if (h.stand !== null) { const st = typeof h.stand === 'function' ? h.stand() : h.stand || c.nav.near(at[0], at[2] + .9), far = Math.hypot(hero.pos.x - st[0], hero.pos.z - st[1]); if (!await S.walk(hero, st[0], st[1], far > 6)) return; if (S.busy || S.cur !== c) return; if (st.length > 2) hero.turn(st[2]); else hero.faceTo(at[0], at[2], .25); }
  await S.run(async () => { let f; if (verb === 'item') { f = h.items && h.items[item]; if (f === undefined) f = h.items && h.items.any; if (f === undefined) { const n = S.NO[item] || ['That won’t help.']; f = n[noN++ % n.length]; } } else f = h[verb]; await S.wait(.18); await S.does(f, c); });
};
/* a line, a script, a list to go round, or a function that gives one of those. Lines in “quotes” are Quibble's */
S.does = async (f, c) => { for (let i = 0; i < 3 && f && typeof f !== 'string'; i++) { if (Array.isArray(f)) f = S.cyc('cyc' + f[0].slice(0, 14), f); if (typeof f === 'function') f = await f(c); } if (typeof f === 'string') { if (/^([A-Z](\(\w+\))?: |[>~!=^@?])/m.test(f.trim())) await S.play(f); else if (f[0] === '“' && c.ppl.quibble && /”$/.test(f)) await S.say('quibble', f.slice(1, -1)); else await S.say('hattie', f); } };

/* in and out of the map */
S.crossing = async () => { const c = S.cur; if (S.busy) return; await S.run(async () => { if (c.def.onCross && await c.def.onCross(c)) return; c.moved = false; c.hero.pose = 'map'; const m = S.heldMap(); c.hero.hold('map', m, [-.2, -.02, .14]); S.A.play('unfold'); await S.wait(.7); S.A.play('cross'); const to = c.def.inside ? S.state.place || 'town' : S.state.sheet || 'sheet'; (S.state.at = S.state.at || {})[c.id] = [c.hero.pos.x, c.hero.pos.z]; await S.goto(to, { resume: true, cross: true }); }); };

/* ---------- every frame ---------- */
S.view = { w: 852, h: 393, vw: 0, turned: false };
const marks = () => { const c = S.cur, show = S.time < (S.reveal || 0); for (const h of c.hot) { const e = h.el; if (!e) continue; const on = S.hotOn(h), at = on && S.hotAt(h), nr = on && !show && Math.hypot(at[0] - c.hero.pos.x, at[2] - c.hero.pos.z) < 2.1 && h.id !== 'quibble'; if (!on || !(show || nr)) { if (e.v) { e.v = 0; e.className = h.exit ? 'exit' : ''; } continue; } const p = S.project(at); e.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; if (e.v !== (show ? 2 : 1)) { e.v = show ? 2 : 1; e.className = (h.exit ? 'exit ' : '') + (show ? 'show' : 'near'); } } };
/* Quibble keeps up */
const follow = c => { const q = c.ppl.quibble, h = c.hero; if (!q || c.quibStay || q === h) return; const d = Math.hypot(q.pos.x - h.pos.x, q.pos.z - h.pos.z); if (c.pal && h.path) { if (Math.hypot(q.pos.x - c.pal[0], q.pos.z - c.pal[1]) > .3) { q.after = q.pos.x < h.pos.x ? .5 : -.5; q.to = c.nav.near(...c.pal); } } else if (h.path) { if (d > 2.6 || q.to) { const s = q.pos.x < h.pos.x ? -1 : 1, n = c.nav.near(h.path[h.path.length - 1][0] + s * 1.25, h.path[h.path.length - 1][1] + .25); q.after = -s * .5; q.to = n; } } else if (d < .75 && !q.to && !S.busy) { const n = c.nav.near(h.pos.x + (h.pos.x > q.pos.x ? -1.2 : 1.2), h.pos.z + .3); if (Math.hypot(n[0] - q.pos.x, n[1] - q.pos.z) > .3) q.to = n; } if (!S.busy) q.look = d < 5 ? h : null; };
S.onTick(dt => { const c = S.cur; if (!c) return; if (c.H.tick) c.H.tick(dt, S.time); follow(c); for (const k in c.ppl) c.ppl[k].update(dt); camTick(dt, S.time); });
S.frame = () => { const c = S.cur; if (!c) return; spots(); R.ink.lazy = R.q < 2; R.ink.frame(c.scene, R.cam, c.H); if (!S.busy && !S.inTitle) marks(); };
}
