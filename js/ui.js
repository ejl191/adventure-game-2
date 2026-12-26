'use strict';
/* Everything drawn over the picture: words, choices, the satchel, the verb buttons and the menu. */
{
const S = window.UM, $ = id => document.getElementById(id), UI = S.ui = { held: null, bagOpen: false };
const V = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const I = { eye: V('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="2.9" fill="currentColor"/>'), hand: V('<path d="M7 12V5.5a1.5 1.5 0 0 1 3 0V11 4a1.5 1.5 0 0 1 3 0v7-5.5a1.5 1.5 0 0 1 3 0V12 8a1.5 1.5 0 0 1 3 0v6c0 4-2.5 7-6.5 7-3 0-4.5-1.5-6-4l-2.7-4.5c-.8-1.5 1-2.6 2.1-1.3L7 13"/>'), talk: V('<path d="M4 5h16v11h-8l-5 4v-4H4z"/><path d="M8 9.2h8M8 12.3h5"/>'), bag: V('<path d="M5 9h14l1 10.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5z"/><path d="M8.5 9V7a3.5 3.5 0 0 1 7 0v2M4.7 13h14.6"/>'), menu: V('<path d="M5 7h14M5 12h14M5 17h14"/>'), lamp: V('<path d="M12 3v2.5M4.5 6.5l1.8 1.8M19.5 6.5l-1.8 1.8M3 14h2.5M18.5 14H21"/><circle cx="12" cy="14" r="3.6"/><path d="M8 20.5h8"/>'), map: V('<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>') };
S.NAMES = { barnaby: ['Barnaby', '#8a9a5b', '#fff'], sack: ['The sack', '#c9a878', '#1b1a2c'], hattie: ['Hattie', '#e5452f', '#fff'], quibble: ['Quibble', '#1b1a2c', '#f6f1e4'], frank: ['Mrs Frank', '#33507a', '#fff'], crumb: ['Mr Crumb', '#e9a24c', '#1b1a2c'], pip: ['Pip', '#f3c84b', '#1b1a2c'], legend: ['The Legend', '#c98f4a', '#1b1a2c'], something: ['Something', '#6f86b8', '#1b1a2c'], sun: ['The Sun', '#f7c948', '#1b1a2c'], /* not called anything until they say so */ get draft() { return [S.is('metdraft') ? 'Draft' : '?', '#fff', '#1b1a2c']; }, goat: ['The Goat', '#f7ecd6', '#1b1a2c'], snail: ['The Snail', '#f0b04a', '#1b1a2c'], moon: ['The Moon', '#fff0b8', '#1b1a2c'], ottoline: ['Ottoline', '#5d4a7a', '#fff'], lake: ['The Lake', '#7cc7c0', '#1b1a2c'], sow: ['The Sow', '#f0a9a0', '#1b1a2c'], owl: ['The Owl', '#a8744a', '#fff'], everybody: ['Everybody', '#f3c84b', '#1b1a2c'] };
S.cssPt = (cx, cy) => { const g = S.view; return g.turned ? [cy, g.vw - cx] : [cx, cy - (g.oy || 0)]; };

/* a promise that a tap resolves */
let tapWait = null; S.tapped = () => { if (!tapWait || performance.now() < tapWait.t) return !!tapWait; const w = tapWait; tapWait = null; w.r(); return true; };
const untilTap = min => new Promise(r => { if (S.auto) { S.wait(S.auto).then(r); return; } tapWait = { r, t: performance.now() + min }; });
/* *this* is leant on */
const lean = S.lean = (e, text) => { e.textContent = ''; text.split('*').forEach((s, i) => { if (i % 2) { const q = document.createElement('em'); q.textContent = s; e.append(q); } else e.append(s); }); };
S.say = async (who, text, face) => {
  const c = S.cur, p = c && c.ppl[who], n = S.NAMES[who]; if (p && face) p.face = face; if (c && c.conv && !c.camLock) S.convCam(who);
  $('who').textContent = n[0]; $('who').style.background = n[1]; $('who').style.color = n[2]; lean($('line'), text); $('talk').hidden = false; $('caption').classList.remove('on'); S.A.voice(who, text); if (S.log) S.log.push(n[0] + ': ' + text);
  let open = true; if (p) { p.talking = true; S.wait(Math.max(.8, text.length * .045)).then(() => { if (open) p.talking = false; }); }
  await untilTap(200); open = false; if (p) p.talking = false; S.A.hush(); $('talk').hidden = true;
};
S.caption = async (text, hold, low) => { const e = $('caption'); lean(e, text); e.classList.toggle('low', !!low); e.classList.add('on'); if (S.log) S.log.push('> ' + text); if (hold) await S.wait(hold); else await untilTap(600); e.classList.remove('on'); await S.wait(.25); };
S.choose = opts => new Promise(r => {
  const b = $('choices'); b.replaceChildren(); b.classList.toggle('two', opts.length > 3);
  opts.forEach((o, i) => { const e = document.createElement('button'), t = document.createElement('span'); e.type = 'button'; lean(t, o.q); e.append(t); if (o.old) e.className = 'old'; if (o.bye) e.className = 'bye'; e.onclick = () => { S.A.play('tap'); b.hidden = true; r(i); }; b.append(e); }); b.hidden = false;
  if (S.autoPick) S.wait(.05).then(() => { const i = S.autoPick(opts); if (i !== undefined && !b.hidden) { b.hidden = true; r(i); } });
});
/* a card between chapters */
S.card = async (a, b, sec = 3.4) => { const e = $('card'); $('ca').textContent = a; $('cb').textContent = b; e.hidden = false; await S.wait(.1); e.classList.add('on'); await Promise.race([S.wait(sec), untilTap(900)]); e.classList.remove('on'); await S.wait(.7); e.hidden = true; };
let toastN = 0; S.toast = (t, icon, sec = 2.4) => { const e = $('toast'), n = ++toastN; e.replaceChildren(); if (icon && S.icons[icon]) { const i = document.createElement('span'); i.innerHTML = S.icons[icon]; e.append(i); } e.append(t); e.classList.add('on'); S.wait(sec).then(() => { if (n === toastN) e.classList.remove('on'); }); };

/* ---------- satchel ---------- */
const word = v => (typeof v === 'function' ? v() : v);
S.itemName = i => word(S.items[i].name); S.itemDesc = i => word(S.items[i].desc);
/* two things from the satchel that go together: S.mix['a+b'] = script or function */
S.mix = {}; const mix = (a, b) => S.mix[a + '+' + b] || S.mix[b + '+' + a];
S.has = i => S.state.inv.includes(i);
S.give = (i, quiet) => { if (!S.has(i)) S.state.inv.push(i); if (!quiet) { S.A.play('get'); S.toast(S.itemName(i), i); } UI.drawBag(); };
S.take = i => { S.state.inv = S.state.inv.filter(q => q !== i); if (UI.held === i) UI.hold(null); UI.drawBag(); };
UI.hold = i => { UI.held = i; $('using').hidden = !i; if (i) { const it = S.items[i], t = document.createElement('b'), d = document.createElement('small'), a = $('uact'); t.textContent = 'Use ' + it.on + ' on…'; d.textContent = S.itemDesc(i); $('utext').replaceChildren(t, d); a.hidden = !it.act; if (it.act) { a.textContent = it.act; a.onclick = () => { S.A.play('tap'); UI.hold(null); if (!S.busy) S.run(c => S.does(it.run, c)); }; } $('toast').classList.remove('on'); } UI.drawBag(); };
UI.drawBag = () => {
  const b = $('items'); b.replaceChildren(); for (const id of S.state.inv) { if (!S.items[id]) continue; const e = document.createElement('button'); e.type = 'button'; e.dataset.item = id; e.setAttribute('aria-label', S.itemName(id)); if (id === UI.held) e.className = 'sel'; e.innerHTML = S.icons[id] || '';
    e.onclick = () => { S.A.play('tap'); const m = UI.held && UI.held !== id && mix(UI.held, id); if (m && !S.busy) { UI.hold(null); UI.bag(false); S.run(c => S.does(m, c)); return; } if (UI.held === id) { UI.hold(null); $('idesc').textContent = ''; return; } UI.hold(id); UI.bag(false); }; b.append(e); }
  if (!S.state.inv.length) $('idesc').textContent = 'Nothing but a pencil and some fluff.'; else if (!UI.held) $('idesc').textContent = 'Tap something to take it out, then tap where to use it.';
};
UI.bag = on => { UI.bagOpen = on; $('bag').hidden = !on; if (on) { $('idesc').textContent = ''; UI.drawBag(); if (UI.held) $('idesc').textContent = S.itemDesc(UI.held); } };

/* ---------- verb buttons ---------- */
UI.verbs = (h, x, y) => {
  const v = $('verbs'), b = $('vbtns'), L = []; if (h.look) L.push(['look', I.eye, 'Look at']); if (h.talk) L.push(['talk', I.talk, 'Talk to']); if (h.use) L.push(['use', I.hand, 'Use']);
  b.replaceChildren(); $('vname').textContent = word(h.name); const W = S.view.w, H = S.view.h; x = S.clamp(x, 120, W - 120); y = S.clamp(y, 100, H - 60); v.style.left = x + 'px'; v.style.top = y + 'px'; v.hidden = false;
  L.forEach(([k, svg, l], i) => { const e = document.createElement('button'); e.type = 'button'; e.innerHTML = svg; e.dataset.verb = k; e.setAttribute('aria-label', l + ' ' + $('vname').textContent); e.style.left = (i - (L.length - 1) / 2) * 64 + 'px'; e.style.top = '-10px'; e.onclick = () => { S.A.play('tap'); UI.closeVerbs(); S.act(h, k); }; b.append(e); });
};
UI.closeVerbs = () => { $('verbs').hidden = true; };
UI.verbsOpen = () => !$('verbs').hidden;
UI.hud = on => { $('hud').hidden = !on; if (!on) { UI.bag(false); UI.closeVerbs(); $('using').hidden = true; $('marks').hidden = true; } else { const m = $('bMap'); m.hidden = !S.is('map'); m.setAttribute('aria-label', S.cur.def.inside ? 'Step out of the map' : 'Step into the map'); m.lastChild.textContent = S.cur.def.inside ? 'Out' : 'In'; $('marks').hidden = false; $('using').hidden = !UI.held; } };

/* ---------- menu ---------- */
const el = (t, o = {}, ...c) => { const e = Object.assign(document.createElement(t), o); e.append(...c); return e; };
UI.menu = () => {
  const m = $('menu'), b = $('mbox'), close = () => { m.hidden = true; S.paused = false; S.saveSettings(); }; S.paused = true; m.hidden = false; b.replaceChildren(); b.scrollTop = 0; UI.closeVerbs();
  const G = !S.inTitle && S.goal ? S.goal() : null, cat = S.is('quibble'), x = el('button', { type: 'button', className: 'act go', id: 'mClose', textContent: S.inTitle ? 'Done' : 'Keep playing' }); x.onclick = close; b.append(el('header', {}, el('h2', { textContent: S.inTitle ? 'Settings' : 'To do' }), x)); if (G) b.append(el('p', { textContent: G.text })); const hint = el('p', { className: 'hint', hidden: true }); if (G) b.append(hint);
  if (!S.inTitle && S.facts) { const F = S.facts(); if (F.length) b.append(el('ul', {}, ...F.map(f => el('li', { textContent: f })))); }
  const row = (l, c) => el('label', {}, l, c), range = (k, id) => { const r = el('input', { type: 'range', min: 0, max: 1, step: .05, value: S.settings[k], id }); r.oninput = () => { S.settings[k] = +r.value; S.A.levels(); }; r.onpointerdown = e => { if (!S.view.turned) return; e.preventDefault(); const set = ev => { const q = r.getBoundingClientRect(); r.value = S.clamp((ev.clientY - q.top) / q.height); r.oninput(); }; set(e); r.setPointerCapture(e.pointerId); r.onpointermove = set; r.onpointerup = r.onpointercancel = () => { r.onpointermove = null; }; }; return r; };
  if (G) { const a = el('button', { type: 'button', className: 'act', textContent: cat ? 'Ask Quibble for a hint' : 'Think it over' }); a.onclick = () => { const k = 'hint_' + G.id, n = Math.min(S.val(k) || 0, G.hints.length - 1); hint.textContent = cat ? '“' + G.hints[n] + '”' : G.hints[n]; hint.hidden = false; S.set(k, n + 1); a.textContent = n + 1 >= G.hints.length ? (cat ? 'That’s all he’ll say' : 'That’s all I’ve got') : 'And?'; b.scrollTop = 0; }; b.append(a); }
  if (document.fullscreenEnabled) { const f = el('button', { type: 'button', className: 'act', textContent: document.fullscreenElement ? 'Leave full screen' : 'Full screen' }); f.onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape').catch(() => {}); } } catch (e) { S.toast('Full screen isn’t available here.'); } close(); }; b.append(f); }
  b.append(row('Music', range('music', 'sMus')), row('Sounds', range('sound', 'sSfx')));
  const seg = (label, key, vals, after) => { const B = el('button', { type: 'button', className: 'act quiet', id: 's_' + key }), show = () => { B.textContent = (vals.find(v => v[0] === S.settings[key]) || vals[0])[1]; }; show(); B.onclick = () => { const i = vals.findIndex(v => v[0] === S.settings[key]); S.settings[key] = vals[(i + 1) % vals.length][0]; show(); after(); }; return row(label, B); };
  b.append(seg('Text size', 'text', [[1, 'Normal'], [1.15, 'Large'], [1.3, 'Larger'], [.9, 'Small']], UI.textSize), seg('Picture', 'quality', [['auto', 'Automatic'], ['2', 'Best'], ['1', 'Balanced'], ['0', 'Fast']], () => S.fit(true)));
  if (!S.inTitle) { const q = el('button', { type: 'button', className: 'act quiet', textContent: 'Save and leave' }); q.onclick = () => { if (!S.busy) S.save(); close(); S.toTitle(); }; b.append(q); }
  m.onclick = e => { if (e.target === m) close(); };
};
UI.textSize = () => document.documentElement.style.setProperty('--ts', S.settings.text);
UI.init = () => {
  $('bMenu').innerHTML = I.menu; $('bEye').innerHTML = I.lamp; $('bBag').innerHTML = I.bag; $('bMap').innerHTML = I.map + '<span></span>'; UI.textSize();
  $('bMenu').onclick = () => { S.A.play('tap'); UI.menu(); }; $('bBag').onclick = () => { S.A.play(UI.bagOpen ? 'close' : 'open'); $('bBag').classList.remove('new'); UI.closeVerbs(); UI.bag(!UI.bagOpen); }; $('bEye').onclick = () => { S.A.play('tap'); S.reveal = S.time + 3.5; }; $('bMap').onclick = () => { $('bMap').classList.remove('new'); S.crossing(); }; $('ucancel').onclick = () => { UI.hold(null); $('idesc').textContent = ''; };
  /* a tap that brings up a button must not press it as well: the finger has to come down on the button it presses */
  let on = null, at = -9e9; document.addEventListener('pointerdown', e => { on = e.target.closest && e.target.closest('button'); at = performance.now(); }, true); document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && e.detail && b !== on && performance.now() - at < 900) { e.stopPropagation(); e.preventDefault(); } }, true);
  const g = $('game'); let dn = null; g.addEventListener('pointerdown', e => { S.A.start(); if (e.target.closest('button,#bag,#menu,#sketch,input')) return; dn = [e.clientX, e.clientY]; }); g.addEventListener('pointerup', e => { if (!dn) return; const d = Math.hypot(e.clientX - dn[0], e.clientY - dn[1]), t = dn; dn = null; if (d > 28 || S.paused || S.inTitle) return; if (S.tapped()) return; S.tapWorld(...S.cssPt(t[0], t[1])); }); g.addEventListener('pointercancel', () => { dn = null; });
  for (const ev of ['gesturestart', 'dblclick', 'contextmenu']) document.addEventListener(ev, e => e.preventDefault(), { passive: false }); document.addEventListener('touchmove', e => { if (!e.target.closest || !e.target.closest('#mbox')) e.preventDefault(); }, { passive: false });
  addEventListener('keydown', e => { if (e.target.matches && e.target.matches('input')) return; if (e.key === ' ' || e.key === 'Enter') { if (e.target.tagName !== 'BUTTON' && S.tapped()) e.preventDefault(); } else if (e.key === 'Escape' && !S.inTitle) { if (S.paused) $('mClose').click(); else if (!S.busy) UI.menu(); } else if (!S.busy && !S.inTitle && !S.paused) { if (e.key === 'i') $('bBag').click(); if (e.key === 'm' && S.is('map')) $('bMap').click(); if (e.key === 'h') $('bEye').click(); } });
};
}
