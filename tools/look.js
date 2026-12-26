/* Dev helper: pictures of the art sample in headless Chromium.  node tools/look.js outdir [w h dpr] [scene,scene] */
const { open } = require('./shot.js'), [, , out, w = 852, h = 393, dpr = 1, list = 'town,map,hattie,quibble'] = process.argv;
Promise.all(list.split(',').map(async s => {
  const [id, js] = s.split(':'), a = await open({ w: +w, h: +h, dpr: +dpr, page: 'index.html?hold#' + id }); await a.p.waitForFunction(() => window.UM && UM.draw, null, { timeout: 40000 }).catch(() => {});
  try { const ms = await a.p.evaluate(j => { if (j) (0, eval)(j); const t = performance.now(); for (let i = 0; i < 2; i++) UM.draw(.05); return Math.round(performance.now() - t); }, js && decodeURIComponent(js)); await a.p.screenshot({ path: `${out}/${id}-${w}x${h}.png` }); console.log(id, a.log = a.log.filter(l => !/deprecated|ReadPixels/.test(l)), ms + 'ms', a.log.slice(0, 6).join('\n')); } catch (e) { console.log(id, 'FAILED', e.message.slice(0, 300), a.log.slice(0, 6).join('\n').slice(0, 3000)); }
  await a.close();
}));
