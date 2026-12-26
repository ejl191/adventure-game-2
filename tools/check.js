/* Presses every control of the art sample with real taps and reports errors, overflow and how much each scene draws. */
const { open } = require('./shot.js');
(async () => { let bad = 0; await Promise.all([[393, 780], [360, 640], [852, 393], [720, 900], [1400, 860]].map(async ([w, h]) => {
  const a = await open({ w, h, page: 'index.html?hold' }), p = a.p; await p.waitForFunction(() => window.UM && UM.draw && !document.getElementById('wait')); const out = [];
  for (const id of ['town', 'map', 'hattie', 'quibble']) {
    await p.tap(`[data-go=${id}]`); if (id === 'hattie') for (const s of ['[data-look=stout]', '[data-mood=cross]', '[data-look=cape]', '[data-mood=amazed]', '[data-look=coat]']) { await p.tap(s); await p.evaluate(() => UM.draw(.05)); }
    if (id === 'town' || id === 'map') for (const v of ['0', '100', '50']) { await p.fill('#amount', v); await p.evaluate(() => UM.draw(.05)); }
    const b = await p.locator('#view').boundingBox(); await p.mouse.move(b.x + b.width * .5, b.y + b.height * .4); await p.mouse.down(); await p.mouse.move(b.x + b.width * .7, b.y + b.height * .45, { steps: 3 }); await p.mouse.up();
    const r = await p.evaluate(() => { UM.draw(.05); const s = document.scrollingElement, sec = document.querySelector('section').getBoundingClientRect(), i = UM.info(); return { over: s.scrollWidth - innerWidth, below: Math.round(sec.bottom - innerHeight), view: Math.round(document.getElementById('view').clientHeight), ...i }; });
    if (r.over > 0 || r.below > 0) bad++; out.push(id + ' ' + JSON.stringify(r));
  }
  const e = a.log.filter(l => !/deprecated|ReadPixels/.test(l)); bad += e.length; console.log(`${w}x${h}\n  ` + out.join('\n  '), e.join('\n').slice(0, 1500)); await a.close(); })); console.log(bad ? 'PROBLEMS ' + bad : 'all ok'); process.exit(bad ? 1 : 0); })();
