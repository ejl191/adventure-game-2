'use strict';
/* What to do next, fitting the screen, the title, and the main loop. */
{
const S = window.UM, R = S.R, $ = id => document.getElementById(id);

/* ---------- goals. Hattie thinks them over; once Quibble is about, the hints are his ---------- */
S.goals[1] = () => {
  const f = S.is, G = S.G;
  if (!f('late')) return G('late', 'Tell Mrs Frank that Folding Lane has gone.', 'She’ll be in the post office. She’s always in the post office.', 'It’s the building on the left. Tap the door.');
  if (!f('opened')) return G('open', 'Open the parcel.', 'It’s in my satchel, bottom right.', 'Tap the satchel, tap the parcel, then tap “Open it”.');
  if (!f('tubetried')) return G('tube', 'See what’s in the map case.', 'It’s in the satchel. Tap it, then “Open it”.');
  if (!f('quibble')) return f('gotcan') ? G('wet', 'Get the map case open.', 'The ink round the cap has dried hard. And I’ve got some water.', 'Use the watering can on the map case: tap one in the satchel, open the satchel again, and tap the other.') : G('dry', 'Get the map case open.', 'The ink round the cap has dried hard. What do you do with dry ink?', 'You wet it. Mrs Frank waters her geraniums every morning.', 'The watering can’s by the flowerpots, outside the post office.');
  if (!f('insheet')) return G('in', 'Step inside the map.', 'The round button with the map on it. Bottom left. I’ll go first if you’re nervous.');
  if (!f('wood')) return G('wood', 'Get past the woods.', 'They’re only woods because the label *says* so.', 'It’s a solid sort of label. You could get hold of a bit of it, and pull.', 'You don’t want lots of woods. You want *one*. Which letter makes the difference?', 'The S. Pull off the S.');
  if (!f('inridge')) return G('north', 'Go north, to the next sheet.', 'There’s a gap where the S used to be. It’s Hattie-shaped.');
  if (!f('needB')) return G('ridge', 'Get across the ridge.', 'I don’t remember a ridge. Go and read what it says.', 'Look at the big word in front of it.');
  if (!f('B')) {
    if (f('isdone')) return G('useB', 'Turn the ridge back into a bridge.', 'You’ve got a B. It’s got a gap in front of it.', 'Open the satchel, tap the B, then tap RIDGE.');
    if (!f('wantis')) return G('findB', 'Find a spare letter B.', 'Something’s missing off the front of that word, and it had a flat bottom. We want a B.', 'I’ve seen a B lately that had no business being there. On the first sheet, by the sea.', 'HERE *BE* SOMETHING. But that sign belongs to somebody. Ask him first.');
    return f('gotpole') ? G('is', 'Make the sign say HERE IS SOMETHING.', 'One I and one S. You’ve got the S. What have you got that’s an I?', 'It’s tall, it’s straight and it stands up by itself. It’s red and white.', 'Use the measuring pole on the BE.') : G('pole', 'Make the sign say HERE IS SOMETHING.', 'One I and one S. You’ve got the S. An I’s only a straight line, standing up.', 'There was something very straight under those trees. By the woodpile.');
  }
  if (!f('need3')) return G('plot', 'Find number four, Folding Lane.', 'Over the bridge. It’s the bit with nothing in it.', 'Tap the blank, and use it. I’ll do the rest. Well. I’ll do *some* of the rest.');
  if (!f('drawn')) {
    const miss = ['chimney', 'door', 'sign'].filter(k => !f('k_' + k)); if (!miss.length) return G('draw', 'Draw number four.', 'Back into the map, over the bridge, and use the blank. I’ve sharpened my tail.');
    const H = { chimney: ['The *chimney*. Who looks at chimneys? Somebody who wants to hit one with a conker.', 'Pip, in the square. Ask what it was like.'], door: ['The *door*. Somebody will have written it down. This is a town with a *post office*.', 'The round book, on Mrs Frank’s counter.'], sign: ['The *sign*. Mr Crumb’s forgotten it, but I’m not sure his hands have. They want something to do.', f('wantstwist') ? 'Give him the string.' : 'Give Mr Crumb that good string.'] }[miss[0]];
    return G('true_' + miss.join(''), miss.length === 3 ? 'Find out three true things about Mr Crumb’s bakery.' : miss.length === 2 ? 'Find out two more true things about the bakery.' : 'Find out one more true thing about the bakery.', ...H);
  }
  if (!f('E')) return G('E', 'Mend the bakery’s sign.', 'BAK RY. It’s short of something. So was the BE, once you’d taken the B away.', 'Use the E on the sign.');
  return G('home', 'Go home.', 'Take him his letter.');
};
S.goal = () => S.goals[S.state.ch || 1]();

/* ---------- fitting the screen: held upright, the whole game is turned on its side ---------- */
S.fit = force => {
  const W = innerWidth, H = innerHeight, coarse = matchMedia('(pointer: coarse)').matches, turned = coarse && H > W * 1.05, g = $('game'), v = S.view; let w = turned ? H : W, h = turned ? W : H, oy = 0; g.classList.toggle('turned', turned);
  if (!turned && w / h < 1.25) { const nh = Math.round(w / 1.6); oy = Math.round((h - nh) / 2); g.style.transform = `translateY(${oy}px)`; h = nh; } else g.style.transform = turned ? `translateX(${W}px) rotate(90deg)` : ''; g.style.width = w + 'px'; g.style.height = h + 'px'; Object.assign(v, { w, h, vw: W, turned, oy });
  if (S.settings.quality !== 'auto') R.q = +S.settings.quality; else if (force) R.q = 2; if (S.lowres !== undefined) R.q = S.lowres; R.resize(w, h);
};

/* ---------- title ---------- */
/* the card at the end of a chapter; waits until the player goes on */
S.theEnd = async () => { const ch = S.state.ch || 1, more = ch < S.LAST; S.finish(ch); S.save(); $('endcard').classList.toggle('last', !more); $('endcard').querySelector('h1').innerHTML = more ? 'The Unfinished Map' : 'The <s>end</s> and'; $('esub').textContent = more ? 'End of chapter ' + S.NUM[ch] : 'Drawn, spelled and corrected by Quibble.'; $('eNext').hidden = !more; if (more) $('eNext').textContent = 'On to chapter ' + S.NUM[ch + 1]; $('endcard').hidden = false; S.ended = true; await S.until(() => !S.ended); };
S.toTitle = async () => { S.inTitle = true; S.ui.hud(false); $('endcard').hidden = true; await S.goto('title'); $('title').hidden = false; page = 0; buttons(); };
/* a save that somebody is part of the way through */
const half = ch => { const s = S.readSave(ch); return s && !s.flags.done && s.flags.intro ? s : null; }, open = ch => ch === 1 || S.finished(ch - 1) || !!half(ch), cap = t => t[0].toUpperCase() + t.slice(1);
/* the title box shows one of a few pages: 0 the front, 'list' the chapters, 1 to 4 one chapter, and ask when a place would be lost */
let page = 0, ask = false; const front = () => { const s = S.readSave(); if (s && s.flags.intro && !s.flags.done) return [s, 'Continue']; if (s && s.flags.done && s.ch < S.LAST) return [S.fresh(s.ch + 1), 'Chapter ' + S.NUM[s.ch + 1]]; return [S.fresh(1), 'Play']; };
const buttons = () => {
  const B = (id, on, text) => { const e = $(id); e.hidden = !on; if (text) e.textContent = text; }, any = !!S.readSave() || S.finished(1), one = page > 0, old = one && half(page), [st, go] = front();
  $('tload').hidden = true; $('tsub').textContent = ask ? 'Start again? You’ll lose your place in it.' : page === 'list' ? 'Which chapter?' : S.CHAPTERS[one ? page : st.ch];
  B('tGo', !ask && page !== 'list', one ? (old ? 'Continue' : 'Play') : go); B('tNew', !!old || ask, ask ? 'Yes, start again' : 'Start again'); B('tCh', !page && any); B('tBack', ask || !!page, ask ? 'No, go back' : 'Back'); B('tSet', !page && !ask);
  const L = $('tlist'); L.hidden = page !== 'list'; if (page === 'list') L.replaceChildren(...[1, 2, 3, 4].map(n => { const e = document.createElement('button'); e.type = 'button'; e.dataset.ch = n; e.textContent = cap(S.NUM[n]); e.disabled = !open(n); e.setAttribute('aria-label', 'Chapter ' + S.NUM[n] + (open(n) ? '' : ', not reached yet')); e.onclick = () => { S.A.play('tap'); page = n; buttons(); }; return e; }));
};
S.onCloud = () => { if (S.inTitle && S.ready) buttons(); };
const begin = async state => { S.A.start(); S.A.play('open'); $('title').hidden = $('endcard').hidden = true; ask = false; page = 0; S.state = state; S.inTitle = false; S.ended = false; S.ui.held = null; S.ui.drawBag(); if (!state.flags.intro) { S.busy++; await S.fade(1, .6); await S.card(...S.CHAPTERS[state.ch].split(': ')); S.busy--; } await S.goto(state.scene, { resume: !!state.flags.intro }); };
$('tGo').onclick = () => begin(page > 0 ? half(page) || S.fresh(page) : front()[0]); $('tCh').onclick = () => { S.A.play('tap'); page = 'list'; buttons(); };
$('tNew').onclick = () => { if (ask) return begin(S.fresh(page)); S.A.play('tap'); ask = true; buttons(); }; $('tBack').onclick = () => { S.A.play('tap'); if (ask) ask = false; else page = page === 'list' ? 0 : 'list'; buttons(); }; $('tSet').onclick = () => { S.A.start(); S.ui.menu(); };
$('eBack').onclick = () => { S.ended = false; S.toTitle(); }; $('eNext').onclick = () => { S.ended = false; begin(S.fresh((S.state.ch || 1) + 1)); };

/* the phone's own back button, when this is an app: true if it did something, false to leave the game */
S.back = () => {
  if (S.paused) $('mClose').click(); else if (!$('sketch').hidden) $('skout').click(); else if (!$('spell').hidden) $('spno').click(); else if (S.ended) $('eBack').click();
  else if (S.inTitle) { if ($('tBack').hidden) return false; $('tBack').click(); } else if (S.busy) return true; else if (S.ui.verbsOpen()) S.ui.closeVerbs(); else if (S.ui.bagOpen) S.ui.bag(false); else if (S.ui.held) S.ui.hold(null); else S.ui.menu();
  return true;
};

/* ---------- loop, with quality that adapts to the phone ---------- */
let last = 0, acc = 0, n = 0, slow = 0; const loop = now => {
  requestAnimationFrame(loop); let dt = (now - last) / 1000; const raw = dt; last = now; if (dt > .5) dt = .05; if (S.paused || document.hidden) return;
  if (S.settings.quality === 'auto' && S.lowres === undefined && S.ready && raw > 0 && raw < 1.5) { acc += raw; if (++n >= 60 || (acc > 2.5 && n > 3)) { slow = acc / n > .036 ? slow + 1 : 0; acc = n = 0; if (slow > 1 && R.q > 0) { R.q--; slow = 0; S.fit(); } } }
  let t = Math.min(dt, .066) * S.speed; while (t > 1e-5) { const s = Math.min(t, .05); S.tick(s); t -= s; } if (!S.noDraw) S.frame();
};
(async () => {
  try { R.init($('view')); } catch (e) { console.error(e); $('tload').textContent = 'This game needs 3D graphics (WebGL 2), and this browser won’t start them.'; $('tload').id = 'tfail'; return; }
  S.inTitle = true; S.ui.init(); S.fit(true); addEventListener('resize', () => S.fit()); if (window.visualViewport) visualViewport.addEventListener('resize', () => S.fit()); $('view').addEventListener('webglcontextlost', e => { e.preventDefault(); if (!S.busy && !S.inTitle) S.save(); }); $('view').addEventListener('webglcontextrestored', () => location.reload());
  await Promise.race([Promise.all(['900 40px "Londrina Solid"', '400 18px "Londrina Solid"', '500 18px "Shantell Sans"', '700 18px "Shantell Sans"'].map(f => document.fonts.load(f))).catch(() => {}), new Promise(r => setTimeout(r, 2500))]);
  R.fade.value = 1; requestAnimationFrame(t => { last = t; loop(t); }); await S.goto('title'); S.ready = true; buttons();
  /* when a new version of the page replaces this one mid-game, carry straight on */
  const hot = window.claude && window.claude.hot; if (hot) try { const carry = d => { if (d && d.state && d.state.v === 1 && S.inTitle) begin(d.state); }; hot.snapshot(() => ({ state: S.inTitle ? null : S.readSave() })); if (hot.ready) hot.ready(carry); else carry(hot.data); } catch (e) { /* the title is fine */ }
})();
}
