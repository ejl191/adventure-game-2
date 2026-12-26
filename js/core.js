'use strict';
/* The Unfinished Map: shared helpers and the clock. Everything hangs off one object, UM. */
window.UM = {};
{
const S = window.UM;
THREE.ColorManagement.enabled = false;   /* flat printed colours: hex values go to the screen as they are */
S.clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
S.lerp = (a, b, t) => a + (b - a) * t;
S.smooth = (a, b, x) => { x = S.clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
S.damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
S.rng = seed => () => {
  seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
S.time = 0;
const tickers = new Set();
S.onTick = fn => { tickers.add(fn); return () => tickers.delete(fn); };
S.tick = dt => { S.time += dt; for (const f of [...tickers]) f(dt); };
}
