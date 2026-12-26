'use strict';
/* The Unfinished Map: shared helpers, the clock, game state and saving. Everything hangs off one object, UM. */
window.UM = {};
{
const S = window.UM;
THREE.ColorManagement.enabled = false;   /* flat printed colours: hex values go to the screen as they are */
S.clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
S.lerp = (a, b, t) => a + (b - a) * t;
S.smooth = (a, b, x) => { x = S.clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
S.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
S.wrap = a => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };
S.dampAngle = (a, b, k, dt) => a + S.wrap(b - a) * (1 - Math.exp(-k * dt));
S.rng = seed => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* ---------- clock: everything timed runs off S.time, so the game can be sped up for testing ---------- */
S.time = 0; S.speed = 1;
const tickers = new Set();
S.onTick = fn => { tickers.add(fn); return () => tickers.delete(fn); };
S.tick = dt => { S.time += dt; for (const f of [...tickers]) f(dt); };
S.tween = (dur, fn) => new Promise(res => {
  let t = 0;
  const off = S.onTick(dt => { t += dt; const k = dur <= 0 ? 1 : S.clamp(t / dur); fn(k * k * (3 - 2 * k), k); if (k >= 1) { off(); res(); } });
});
S.wait = sec => S.tween(sec, () => {});
S.until = test => new Promise(res => { const off = S.onTick(() => { if (test()) { off(); res(); } }); });

/* older phones */
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function (...c) { this.textContent = ''; this.append(...c); };

/* ---------- state ---------- */
const KEY = 'unfinished-map.save.ch', SET = 'unfinished-map.settings.v1';
S.LAST = 4; S.NUM = ['', 'one', 'two', 'three', 'four'];
S.CHAPTERS = { 1: 'Chapter one: Number four, Folding Lane', 2: 'Chapter two: Here be', 3: 'Chapter three: The first draft', 4: 'Chapter four: Signed' };
/* how each chapter begins, whatever was done in the one before: scene, what has happened, what is in the satchel, and where the map button goes */
const all = (...f) => Object.fromEntries(f.map(k => [k, 1])), ONE = all('quibble', 'map', 'insheet', 'wood', 'gotpole', 'isdone', 'B', 'inridge', 'need3', 'k_chimney', 'k_door', 'k_sign', 'drawn', 'E', 'done1', 'late', 'opened', 'tubetried', 'metcrumb', 'metpip', 'metsome', 'metsun', 'metlegend');
const START = {
  1: { scene: 'town', flags: {}, inv: ['letter'] },
  2: { scene: 'town2', flags: { ...ONE, qs: 1.16 }, inv: ['pencil'], sheet: 'shore' },
  3: { scene: 'town3', flags: { ...ONE, qs: 1.1 }, inv: ['pencil', 'L'], sheet: 'rough' },
  4: { scene: 'post4', flags: { ...ONE, ...all('metdraft', 'self', 'snug'), qs: .84 }, inv: ['pencil', 'L', 'M', 'T', 'H'], sheet: 'edge' }
};
S.fresh = (ch = 1) => { const q = START[ch], s = { v: 1, ch, scene: q.scene, flags: { ...q.flags }, inv: [...q.inv], asked: {}, stamp: 0 }; if (q.sheet) { s.place = q.scene; s.sheet = q.sheet; } return s; };
S.state = S.fresh();
S.is = f => !!S.state.flags[f];
S.val = f => S.state.flags[f];
S.set = (f, v = 1) => { S.state.flags[f] = v; };
/* the next of a few lines, going round */
S.cyc = (k, L) => { const n = S.val(k) || 0; S.set(k, n + 1); return L[n % L.length]; };

/* what to do next, for each chapter: S.goals[n] gives { id, text, hints } ; and what has been found out, for the menu */
S.goals = {}; S.G = (id, text, ...hints) => ({ id, text, hints }); S.FACTS = {}; S.facts = () => { const f = S.FACTS[S.state.ch || 1]; return f ? f() : []; };

S.settings = { music: .8, sound: .9, text: 1, quality: 'auto' };
try { Object.assign(S.settings, JSON.parse(localStorage.getItem(SET) || '{}')); } catch (e) { /* private mode */ }
/* chapters that have been finished on this phone, and so which can be begun */
S.finished = ch => { const s = S.readSave(ch); return !!(s && s.flags.done) || !!(S.settings.done || {})[ch]; };
S.finish = ch => { S.set('done'); S.settings.done = Object.assign({}, S.settings.done, { [ch]: 1 }); S.saveSettings(); };
S.saveSettings = () => { try { localStorage.setItem(SET, JSON.stringify(S.settings)); } catch (e) { /* private mode */ } };

const valid = d => d && d.v === 1 && typeof d.scene === 'string' && d.flags && Array.isArray(d.inv) && d.asked;
const chapters = () => Array.from({ length: S.LAST }, (_, i) => i + 1);
/* the save of one chapter, or with no argument the one played last */
S.readSave = ch => {
  if (!ch) return chapters().map(S.readSave).reduce((a, b) => (b && (!a || b.stamp > a.stamp) ? b : a), null);
  let best = null;
  try { const d = JSON.parse(localStorage.getItem(KEY + ch) || 'null'); if (valid(d)) best = d; } catch (e) { /* none */ }
  const c = cloud.data[ch]; if (valid(c) && (!best || c.stamp > best.stamp)) best = c;
  if (!best) return null;
  best = JSON.parse(JSON.stringify(best)); best.ch = ch; return best;
};
S.save = () => {
  if (S.noSave) return;
  S.state.stamp = Date.now();
  const s = JSON.stringify(S.state), ch = S.state.ch || 1;
  try { localStorage.setItem(KEY + ch, s); } catch (e) { /* the second copy may still work */ }
  cloud.push(ch, s);
};

/* A second copy of the save goes to the page's own private store when claude.ai offers one,
   because a phone may clear a page's local storage. The game never waits for it. */
const cloud = { ref: null, data: {}, want: {}, busy: false, last: '',
  async push(ch, s) {
    if (ch) this.want['ch' + ch] = s;
    if (!this.ref || this.busy) return;
    this.busy = true;
    for (;;) {
      const d = { ...this.want }, w = JSON.stringify(d); if (w === '{}' || w === this.last) break;
      try { await this.ref.set(d); this.last = w; } catch (e) { break; }
      await new Promise(r => setTimeout(r, 1500));
    }
    this.busy = false;
  } };
S.cloudReady = (async () => {
  try {
    if (!window.claude || !window.claude.use) return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.doc('data/users/' + id + '/unfinished-map'), snap = await ref.get();
    if (snap.exists) { const D = snap.data(); for (const k in D) try { const d = JSON.parse(D[k]); if (/^ch\d$/.test(k) && valid(d)) { cloud.data[k.slice(2)] = d; if (!cloud.want[k]) cloud.want[k] = D[k]; } } catch (e) { /* a broken copy */ } }
    else if (snap.metadata && snap.metadata.fromCache) return;   /* no real answer: leave the stored copy alone */
    cloud.ref = ref; if (S.state.stamp) cloud.push();
    if (S.onCloud) S.onCloud();
  } catch (e) { /* local save only */ }
})();
}
