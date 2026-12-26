'use strict';
/* All sound is made here: a small band, paper, pens, and a mutter for each voice. */
{
const S = window.UM, A = S.A = { on: false };
let ctx, master, mus, sfx, verb, noise;
const N = { C: 0, Db: 1, D: 2, Eb: 3, E: 4, F: 5, Gb: 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const hz = n => { const m = /^([A-G]b?)(\d)$/.exec(n); return 440 * 2 ** ((N[m[1]] + (+m[2] + 1) * 12 - 69) / 12); };
A.start = () => {
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { ctx = new AC(); } catch (e) { return; }
  A.on = true; const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.connect(ctx.destination); master = ctx.createGain(); master.gain.value = .9; master.connect(comp); mus = ctx.createGain(); sfx = ctx.createGain(); mus.connect(master); sfx.connect(master);
  const len = ctx.sampleRate * 2, ir = ctx.createBuffer(2, len, ctx.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.6; } verb = ctx.createConvolver(); verb.buffer = ir; const vg = ctx.createGain(); vg.gain.value = .4; verb.connect(vg); vg.connect(master);
  noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  A.levels(); ctx.resume().catch(() => {}); setInterval(schedule, 200); if (A.want) A.music(A.want); if (A.wantAmb) A.ambience(A.wantAmb);
  document.addEventListener('visibilitychange', () => { if (document.hidden) ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {}); });
};
A.levels = () => { if (!ctx) return; mus.gain.setTargetAtTime(S.settings.music * .55, ctx.currentTime, .1); sfx.gain.setTargetAtTime(S.settings.sound, ctx.currentTime, .1); };

/* ---------- instruments ---------- */
const env = (g, t, a, pk, d) => { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(pk, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); };
const osc = (type, f, t, d, out) => { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(out); o.start(t); o.stop(t + d); return o; };
const pluck = (f, t, v = .2, d = 1.2, out = mus) => { for (const [m, k, dd] of [[1, 1, 1], [2, .3, .5], [3, .12, .3]]) { if (f * m > 14000) continue; const g = ctx.createGain(); env(g, t, .005, v * k, d * dd); g.connect(out); g.connect(verb); osc(m === 1 ? 'triangle' : 'sine', f * m, t, d * dd + .1, g); } };
const chime = (f, t, v = .1, d = 2, out = mus) => { for (const [m, k, dd] of [[1, 1, 1], [3.98, .3, .4], [9.1, .08, .12]]) { if (f * m > 14000) continue; const g = ctx.createGain(); env(g, t, .002, v * k, d * dd); g.connect(out); g.connect(verb); osc('sine', f * m, t, d * dd + .1, g); } };
/* a clarinet with a cold */
const reed = (f, t, v, len, cut = 1700, out = mus) => { const lp = ctx.createBiquadFilter(), g = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = Math.min(cut, f * 5); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .04); g.gain.setValueAtTime(v, t + Math.max(.06, len - .06)); g.gain.linearRampToValueAtTime(0, t + len + .04); const a = osc('square', f, t, len + .1, lp), l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 5.2; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .006, t + len); l.connect(lg); lg.connect(a.frequency); l.start(t); l.stop(t + len + .1); lp.connect(g); g.connect(out); g.connect(verb); };
const pad = (f, t, v, len) => { const lp = ctx.createBiquadFilter(), g = ctx.createGain(); lp.type = 'lowpass'; lp.frequency.value = 620; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * .4); g.gain.linearRampToValueAtTime(0, t + len * 1.15); for (const c of [-6, 5]) osc('sawtooth', f, t, len * 1.2, lp).detune.value = c; lp.connect(g); g.connect(mus); g.connect(verb); };
const bell = (f, t, v = .2, d = 3, out = sfx) => { for (const [m, k, dd] of [[1, 1, 1], [2.76, .5, .6], [5.4, .25, .35], [.5, .3, 1.1]]) { const g = ctx.createGain(); env(g, t, .003, v * k, d * dd); g.connect(out); g.connect(verb); osc('sine', f * m, t, d * dd + .1, g); } };
const hiss = (t, dur, v, type, f, q = 1, f2) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; b.type = type; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur); b.Q.value = q; env(g, t, Math.min(.03, dur * .3), v, dur); s.connect(b); b.connect(g); g.connect(sfx); s.start(t, Math.random() * 3); s.stop(t + dur + .1); };
const slide = (f, f2, t, d, v, type = 'sine') => { const g = ctx.createGain(); env(g, t, .012, v, d); g.connect(sfx); g.connect(verb); osc(type, f, t, d + .1, g).frequency.exponentialRampToValueAtTime(f2, t + d); };

/* ---------- the score: a bass note and a chord for each bar, and a tune ---------- */
const TOWN = [[0, 'D5', 1], [1, 'B4', 1], [2, 'G4', 1], [3, 'D5', 2], [5, 'E5', 1], [6, 'C5', 1], [7, 'A4', 1], [8, 'Gb4', 1], [9, 'A4', 3], [12, 'B4', 1], [13, 'D5', 1], [14, 'G5', 1], [15, 'Gb5', 2], [17, 'E5', 1], [18, 'D5', 1], [19, 'C5', 1], [20, 'A4', 1], [21, 'G4', 3], [24, 'E5', 1], [25, 'E5', 1], [26, 'G5', 1], [27, 'D5', 2], [29, 'B4', 1], [30, 'C5', 1], [31, 'E5', 1], [32, 'D5', 1], [33, 'B4', 3], [36, 'E5', 1], [37, 'G5', 1], [38, 'E5', 1], [39, 'D5', 1], [40, 'B4', 1], [41, 'G4', 1], [42, 'A4', 1], [43, 'B4', 1], [44, 'A4', 1], [45, 'G4', 3]];
const TC = [['G2', 'B3', 'D4'], ['G2', 'B3', 'D4'], ['D2', 'A3', 'C4'], ['D2', 'Gb3', 'C4'], ['G2', 'B3', 'D4'], ['B2', 'B3', 'Gb4'], ['D2', 'A3', 'C4'], ['G2', 'B3', 'D4'], ['C3', 'C4', 'E4'], ['G2', 'B3', 'D4'], ['A2', 'C4', 'E4'], ['E2', 'B3', 'E4'], ['C3', 'C4', 'E4'], ['G2', 'B3', 'D4'], ['D2', 'A3', 'C4'], ['G2', 'B3', 'D4']];
const TR = {
  title: { bpm: 104, beats: 3, ch: TC, tune: TOWN, v: 'chime', oom: .7, every: 1 },
  town: { bpm: 138, beats: 3, ch: TC, tune: TOWN, v: 'reed', oom: 1, every: 2 },
  /* the same tune with bits missing */
  hush: { bpm: 112, beats: 3, ch: TC, tune: TOWN.filter((q, i) => i % 5 < 2 || i % 11 === 7), v: 'chime', oom: .55, every: 1 },
  post: { bpm: 116, beats: 4, ch: [['C3', 'E4', 'G4'], ['A2', 'E4', 'A4'], ['D3', 'D4', 'F4'], ['G2', 'D4', 'B4'], ['E3', 'E4', 'G4'], ['A2', 'C4', 'E4'], ['F2', 'C4', 'A4'], ['G2', 'B3', 'F4']], tune: [[0, 'G4', 1], [1, 'E4', .5], [1.5, 'G4', .5], [2, 'C5', 2], [4, 'B4', 1], [5, 'A4', 1], [6, 'E4', 2], [8, 'F4', 1], [9, 'D4', .5], [9.5, 'F4', .5], [10, 'A4', 2], [12, 'G4', 1], [13, 'B4', 1], [14, 'D5', 2], [16, 'E5', 1], [17, 'C5', .5], [17.5, 'G4', .5], [18, 'E4', 2], [20, 'A4', 1], [21, 'C5', 1], [22, 'E5', 2], [24, 'D5', 1], [25, 'C5', 1], [26, 'A4', 1], [27, 'F4', 1], [28, 'G4', 4]], v: 'pluck', oom: .7, every: 2, tick: 1 },
  sheet: { bpm: 84, beats: 4, ch: [['D3', 'A3', 'Gb4'], ['E3', 'B3', 'Ab4'], ['A2', 'E3', 'Db4'], ['D3', 'A3', 'Gb4'], ['B2', 'Gb3', 'D4'], ['E3', 'B3', 'Ab4'], ['G2', 'D3', 'B3'], ['A2', 'E3', 'Db4']], tune: [[0, 'A5', 1.5], [1.5, 'Gb5', .5], [2, 'D5', 2], [4, 'E5', 1], [5, 'Ab5', 1], [6, 'B5', 2], [8, 'A5', 1], [9, 'E5', 1], [10, 'Db5', 2], [12, 'D5', 1], [13, 'E5', 1], [14, 'Gb5', 2], [16, 'B5', 1.5], [17.5, 'A5', .5], [18, 'Gb5', 2], [20, 'Ab5', 1], [21, 'E5', 1], [22, 'B4', 2], [24, 'D5', 1], [25, 'G5', 1], [26, 'B5', 1], [27, 'A5', 1], [28, 'E5', 4]], v: 'chime', arp: 1, pads: 1, every: 2 },
  ridge: { bpm: 66, beats: 3, ch: [['E2', 'B2', 'G3'], ['C3', 'G3', 'E4'], ['A2', 'E3', 'C4'], ['B2', 'Gb3', 'Eb4'], ['E2', 'B2', 'G3'], ['G2', 'D3', 'B3'], ['A2', 'E3', 'C4'], ['B2', 'Gb3', 'D4']], tune: [[0, 'B4', 2], [2, 'E5', 1], [3, 'G5', 3], [6, 'Gb5', 1], [7, 'E5', 1], [8, 'C5', 1], [9, 'B4', 3], [12, 'E5', 2], [14, 'G5', 1], [15, 'B5', 2], [17, 'A5', 1], [18, 'G5', 1], [19, 'E5', 1], [20, 'C5', 1], [21, 'D5', 3]], v: 'chime', arp: .6, pads: 1, every: 2 },
  end: { bpm: 58, beats: 3, ch: [['E2', 'B2', 'G3'], ['C2', 'G2', 'E3'], ['A2', 'E3', 'C4'], ['B2', 'Gb3', 'Eb4']], tune: [[0, 'B4', 3], [3, 'C5', 3], [6, 'A4', 3], [9, 'Gb4', 3]], v: 'chime', pads: 1.4, every: 1 }
};
let cur = null, next = 0, bar = 0, pass = 0;
A.music = name => { A.want = name; if (!ctx || cur === name) return; cur = name; next = ctx.currentTime + 1; bar = 0; pass = 0; };
function schedule() {
  if (!ctx || !cur || ctx.state !== 'running') return; const Q = TR[cur]; if (!Q) return; if (next < ctx.currentTime - 1) next = ctx.currentTime + .1;
  while (next < ctx.currentTime + .8) {
    const b = 60 / Q.bpm, n = Q.ch.length, i = bar % n, c = Q.ch[i], L = b * Q.beats; if (i === 0) pass++;
    if (Q.oom) { pluck(hz(c[0]), next, .17 * Q.oom, .7); for (let e = 1; e < Q.beats; e++) if (Q.beats === 3 || e % 2) for (const q of c.slice(1)) pluck(hz(q), next + e * b, .055 * Q.oom, .3); else pluck(hz(c[0]) * 1.5, next + e * b, .1 * Q.oom, .5); }
    if (Q.pads) c.forEach((q, j) => pad(hz(q), next, .03 * Q.pads / (1 + j * .3), L)); if (Q.arp) for (let e = 0; e < Q.beats * 2; e++) if (Math.random() < .8) pluck(hz(c[[0, 1, 2, 1, 2, 1, 2, 1][e]]) * (e % 4 === 2 ? 2 : 1), next + e * b / 2 + Math.random() * .012, .045 * Q.arp, 1.2);
    if (pass % Q.every === 0 || Q.every === 1) for (const [bt, q, l] of Q.tune) if (bt >= i * Q.beats && bt < (i + 1) * Q.beats) { const t = next + (bt - i * Q.beats) * b, f = hz(q); if (Q.v === 'reed') reed(f, t, .045, l * b * .82); else if (Q.v === 'chime') chime(f, t, .085, 1.8); else pluck(f, t, .12, 1); }
    if (Q.tick) for (let e = 0; e < Q.beats; e++) chime(e % 2 ? 1500 : 1900, next + e * b, .01, .06);
    next += L; bar++;
  }
}

/* ---------- ambience ---------- */
let amb = [], birds = 0;
A.ambience = o => {
  A.wantAmb = o; if (!ctx) return; const t = ctx.currentTime; for (const a of amb) { a.g.gain.setTargetAtTime(0, t, .5); setTimeout(() => a.s.forEach(s => { try { s.stop(); } catch (e) { /* already stopped */ } }), 2500); } amb = [];
  const loop = (v, type, f, q) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; g.gain.setTargetAtTime(v, t, 1); s.connect(b); b.connect(g); g.connect(sfx); s.start(t, Math.random() * 3); const a = { g, s: [s] }; amb.push(a); return a; };
  if (o.air) loop(.012 * o.air, 'bandpass', 700, .5); if (o.fire) loop(.03, 'bandpass', 420, .8); if (o.sea) { const a = loop(.05 * o.sea, 'lowpass', 420, .6), l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = .16; lg.gain.value = .03 * o.sea; l.connect(lg); lg.connect(a.g.gain); l.start(); a.s.push(l); } birds = o.birds || 0;
};
S.onTick(dt => { if (birds && ctx && ctx.state === 'running' && Math.random() < dt * .22 * birds) { const t = ctx.currentTime, f = 2300 + Math.random() * 1500; for (let i = 0; i < 2 + Math.random() * 3; i++) slide(f, f * (1.1 + Math.random() * .3), t + i * .13, .08, .012); } });

/* ---------- a mutter for each voice ---------- */
const VO = { hattie: [330, 'triangle'], quibble: [220, 'square'], frank: [262, 'sawtooth'], crumb: [165, 'triangle'], pip: [494, 'triangle'], legend: [196, 'sawtooth'], something: [147, 'sine'], sun: [110, 'square'] };
let mut = null; A.voice = (who, text) => { const v = VO[who]; if (!v || !ctx || ctx.state !== 'running') return; const t = ctx.currentTime + .02, g = ctx.createGain(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = v[0] * 3.2; lp.connect(g); g.connect(sfx); g.gain.value = 1; const n = Math.min(9, 2 + Math.floor(text.length / 12)), r = S.rng(text.length * 31 + text.charCodeAt(0)); for (let i = 0; i < n; i++) { const f = v[0] * 2 ** (([0, 2, 4, 5, 7, -3][Math.floor(r() * 6)]) / 12), q = ctx.createGain(), at = t + i * .105; env(q, at, .012, v[1] === 'sine' ? .05 : v[1] === 'triangle' ? .034 : .014, .08); q.connect(lp); osc(v[1], f, at, .11, q); } mut = g; };
A.hush = () => { if (mut && ctx) { mut.gain.setTargetAtTime(0, ctx.currentTime, .02); mut = null; } };

/* ---------- effects ---------- */
const run = (ns, gap, v, d, f = pluck) => t => ns.forEach((n, i) => f(hz(n), t + i * gap, v, d, sfx));
const FX = {
  step: t => { hiss(t, .06, .05, 'bandpass', 420 + Math.random() * 260, 1.4); hiss(t + .015, .03, .02, 'highpass', 3000); }, soft: t => hiss(t, .09, .045, 'bandpass', 1500 + Math.random() * 600, 1.2), tap: t => pluck(740, t, .05, .16, sfx), open: t => { hiss(t, .12, .07, 'bandpass', 2200, 1.2, 3600); pluck(520, t, .04, .2, sfx); }, close: t => { hiss(t, .12, .07, 'bandpass', 3400, 1.2, 1800); pluck(390, t, .04, .2, sfx); },
  get: run(['G4', 'D5', 'G5'], .08, .12, .8), solve: run(['G4', 'B4', 'D5', 'G5', 'B5'], .09, .12, 1.4), no: t => { reed(196, t, .05, .12, 1200, sfx); reed(175, t + .16, .05, .24, 1200, sfx); },
  toll: t => { bell(196, t, .34, 5); bell(98, t, .2, 6); }, ding: t => bell(1040, t, .1, 1.8), knock: t => [0, .17].forEach(d => { hiss(t + d, .07, .4, 'lowpass', 500); pluck(150, t + d, .16, .14, sfx); }), pop: t => slide(300, 900, t, .07, .16),
  melt: t => slide(420, 120, t, .28, .1), unmelt: t => slide(130, 460, t, .2, .1), pen: t => [0, .1, .2, .3].forEach(d => hiss(t + d + Math.random() * .03, .08, .07, 'bandpass', 3600 + Math.random() * 900, 3, 4800)), scratch: t => hiss(t, .07, .05, 'bandpass', 3400 + Math.random() * 1400, 3), crossout: t => { [0, .13].forEach(d => hiss(t + d, .11, .16, 'bandpass', 2600, 2.4, 4200)); }, rub: t => [0, .22, .44, .66].forEach((d, i) => hiss(t + d, .17, .1, 'bandpass', i % 2 ? 900 : 1300, 1.6)),
  unfold: t => [0, .14, .3].forEach(d => hiss(t + d, .12, .13, 'bandpass', 2400 + Math.random() * 1200, 1, 4200)), cross: t => { hiss(t, 1.2, .12, 'bandpass', 500, 1.2, 3800); ['D4', 'A4', 'E5', 'Gb5', 'A5'].forEach((n, i) => chime(hz(n), t + i * .1, .09, 1.6, sfx)); }, water: t => { hiss(t, 1.1, .16, 'bandpass', 1300, 1, 600); [.2, .45, .7].forEach(d => slide(500, 900, t + d, .06, .05)); },
  pull: t => { slide(140, 260, t, .22, .1, 'triangle'); hiss(t + .2, .1, .2, 'lowpass', 700); }, thud: t => { hiss(t, .16, .5, 'lowpass', 260); pluck(82, t, .3, .3, sfx); }, rustle: t => [0, .1, .2, .34, .5, .66].forEach(d => hiss(t + d, .2, .1, 'bandpass', 1500 + Math.random() * 1600, .8)), fall: t => { hiss(t, 1.4, .3, 'lowpass', 900, .8, 160); [.3, .5, .62, .85, 1].forEach(d => pluck(70 + Math.random() * 50, t + d, .22, .2, sfx)); }, turn: t => { hiss(t, 2.4, .4, 'lowpass', 220, .8, 700); [0, .5, .95, 1.35, 1.7, 2, 2.25].forEach((d, i) => pluck(110 + i * 22, t + d, .2, .25, sfx)); },
  draw: t => { ['G4', 'A4', 'B4', 'D5', 'E5', 'G5', 'A5', 'B5', 'D6'].forEach((n, i) => chime(hz(n), t + i * .14, .09, 2, sfx)); hiss(t, 1.6, .06, 'bandpass', 2400, 1.4, 4600); }, plop: t => { slide(600, 240, t, .09, .16); hiss(t, .1, .1, 'lowpass', 900); }, giggle: t => [0, .1, .19, .3, .38].forEach((d, i) => pluck(880 + (i % 3) * 120, t + d, .05, .14, sfx)), throw: t => slide(300, 1500, t, .5, .05), sun: t => reed(hz('G2'), t, .08, .5, 700, sfx), shy: t => slide(200, 330, t, .5, .08), sting: t => { bell(155, t, .2, 4); for (const n of ['E3', 'G3', 'Bb3']) reed(hz(n), t, .03, 2.4, 700, sfx); }
};
A.play = (n, d = 0) => { if (ctx && ctx.state === 'running' && FX[n]) FX[n](ctx.currentTime + .01 + d); };
}
