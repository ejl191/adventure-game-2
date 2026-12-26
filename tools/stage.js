/* Dev helper: a picture of the cast.  node tools/stage.js out.png "stage([...])" [w h] */
const { open } = require('./shot.js'), [, , out, js, w = 1200, h = 560] = process.argv;
(async () => { const a = await open({ w: +w, h: +h, page: 'tools/stage.html' }); await a.p.waitForFunction(() => window.stage); try { console.log(await a.p.evaluate(j => (0, eval)(j), js)); } catch (e) { console.log('FAILED', e.message.slice(0, 600)); } await a.p.screenshot({ path: out }); console.log(a.log.filter(l => !/deprecated|ReadPixels/.test(l)).slice(0, 5).join('\n').slice(0, 2500)); await a.close(); })();
