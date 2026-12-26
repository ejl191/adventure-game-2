/* Takes the picture for the app's icon: Quibble, on sea green.  node tools/icon.js out.png [size] */
const { open } = require('./shot.js'), out = process.argv[2], N = +process.argv[3] || 432;
(async () => {
  const o = await open({ w: 1200, h: 750, dpr: 1 }), p = o.p; await p.evaluate(() => { window.S = window.UM; }); await p.waitForFunction('S.ready', null, { timeout: 40000 });
  await p.evaluate(async () => {
    const T = THREE, C = '#77c6be'; S.settings.quality = '2'; S.fit(true); document.getElementById('ui').style.display = 'none'; S.inTitle = false; S.state = S.fresh(2); S.set('qs', 1); S.set('intro');
    S.sets.icon = () => { const k = new S.Kit(1); k.box(0, -9, 0, .1, .1, .1, C); return { g: new T.Group(), sky: S.sky(C, C, { lines: 0, fin: 1 }), sun: [-.4, .7, .8], centre: [0, 0, 0], span: 4, near: .5, far: 60, floor: () => 0, soft: 2, base: 1, hole: [] }; };
    S.scene('icon', { set: 'icon', walk: [[-3, -3, 3, 3]], spots: { start: [0, 0, 0] }, shots: { main: { p: [0, .8, 3], t: [0, .6, 0], f: 30 } }, setup() {}, hotspots: [] });
    await S.goto('icon', { spot: 'start' }); const q = S.cur.ppl.quibble; S.cur.quibStay = true; S.cur.hero.g.visible = false; q.place(0, 0, .35); q.look = null; q.face = q.mood = 'pleased'; await S.wait(1.2); const e = q.eye(new T.Vector3()); window.eye = e.toArray(); S.shot({ p: [e.x + .28, e.y + .09, e.z + 2.6], t: [e.x + .05, e.y - .005, e.z], f: 16.5 }); await S.wait(.4);
  }); await p.waitForTimeout(600); console.log(await p.evaluate(() => window.eye));
  await p.screenshot({ path: out + '.big.png', clip: { x: 225, y: 0, width: 750, height: 750 } }); console.log(o.log.filter(l => /ERR|^error/.test(l)).join('\n')); await o.close();
  require('child_process').execFileSync('convert', [out + '.big.png', '-filter', 'Lanczos', '-resize', `${N}x${N}`, out]);
  require('fs').unlinkSync(out + '.big.png');
})();
