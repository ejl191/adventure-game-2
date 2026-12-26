'use strict';
/* Chapter two, third sheet: BEACH, a GOAT, a SNAIL, and no boat. */
{
const S = window.UM, T = THREE, PI = Math.PI, at = (w, i, up) => () => S.letterAt(S.cur.H[w].L[i], up);
/* take a letter off, say what that makes, and put it back */
const tryOff = (w, i, shot, said, fx) => async c => { const q = c.H[w].L[i], h = c.hero; S.shot(shot, 2.2); c.moved = true; h.pose = 'pull'; await S.wait(.3); await S.liftLetter(q, w === 'beach' ? 1 : .6); h.pose = 'up'; if (fx) fx(c); await S.wait(.4); await S.play(said); h.pose = 'pull'; await S.dropLetter(q); h.pose = 'idle'; };
S.tryOff = tryOff;
const poof = async (c, a, b) => { S.A.play('fall'); S.cam.shake = .05; await S.tween(.5, k => { a.scale.y = Math.max(.01, 1 - k); }); a.visible = false; a.scale.y = 1; b.visible = true; S.A.play('pop'); await S.tween(.35, k => { b.scale.y = k < .7 ? k / .7 * 1.12 : 1.12 - (k - .7) * .4; }); b.scale.y = 1; };

/* ---------- BEACH ---------- */
const bOff = async c => {
  const H = c.H, q = H.beach.L[0], h = c.hero; S.shot('beach', 2.2); c.moved = true; h.pose = 'pull'; await S.wait(.3); await S.liftLetter(q); h.pose = 'up'; await S.wait(.4); await S.play('H: EACH.\nQ(amazed): Each *what*?'); q.m.visible = false; h.pose = 'idle'; S.give('B', true); S.set('each'); await poof(c, H.many, H.each); H.bucket.visible = true; S.A.play('solve'); S.toast('A letter B', 'B');
  await S.play('H(amazed): One castle. One starfish. One parasol. One *bucket*.\nQ(pleased): One of each. That’s a beach you could *file*.');
};
const beach = [bOff, tryOff('beach', 1, 'beach', 'H: BACH.\nQ: *Bach*?\nH(amazed): …Where’s that *organ* coming from?\nQ(pleased): Leave it a minute. This is the good bit.', () => S.A.play('bach')), tryOff('beach', 2, 'beach', 'H: BECH.\nQ(cross): That’s what a beach says when it’s swallowed a fly.'), tryOff('beach', 3, 'beach', 'H: BEAH.\nQ: That’s a beach with a cold.'), tryOff('beach', 4, 'beach', 'H: BEAC.\nQ: You’ve only made it *shorter*. I don’t call that spelling, I call that erosion.')];
const Bs = ['B', 'E', 'A', 'C', 'H'].map((l, i) => ({ id: 'b' + i, name: 'The letter ' + l, at: at('beach', i, .85), r: .74, wide: .56, stand: () => { const p = S.letterAt(S.cur.H.beach.L[i], 0); return S.cur.nav.near(p[0], p[2] + 1.35); }, when: () => i || !S.is('each'), look: () => S.is('each') ? 'EACH. There’s no arguing with it.' : ['BEACH. And it is. It’s *nothing but*.', '“It was a Wednesday. She’d just bought the yellow.”'], use: c => i && S.is('each') ? S.cyc('eachp', ['If I take any more off, there won’t be any beach to stand on.', '“ACH. That’s not a place, it’s a *throat*.”']) : beach[i](c), items: { B: 'I’ve only just got it down to one of everything.', G: 'BEAGH. That’s a beach being sick.', N: 'BENCH! …No, there’s nowhere to put it.', any: 'It’s a letter. It’s happy as it is.' } }));

/* ---------- the Goat ---------- */
const goat = async c => {
  S.meet('goat', { still: true }); c.hero.faceTo(.2, -.2, .35);
  if (S.is('boat')) { await S.topics([
    { id: 'gb1', q: 'Are you all right?', run: 'G: I’m a boat.\nH(worried): I’m so sorry. I can put it back.\nG: I was a goat for eleven years. It’s mostly *leaning*.\nG(pleased): I’m leaning now, look. It’s called a *list*.' },
    { id: 'gb2', q: 'Do you know the way?', run: 'G: Out. Then stop when it’s an island.' }
  ], 'Right you are.'); return; }
  if (!S.is('metgoat')) { S.set('metgoat'); await S.play('G: What.\nH: I didn’t say anything.\nG: You were *going* to.'); }
  await S.topics([
    { id: 'g1', q: 'Is that your G?', when: () => !S.is('fed'), run: 'G: It’s holding me up.\nH: Could you lean on something else?\nG(cross): Such as *what*. It’s a beach.' },
    { id: 'g2', q: 'Is there a boat anywhere?', when: () => !S.is('boat'), run: async () => { S.set('wantboat'); await S.play('G: Never been one. She got seasick.\nG: You’d have to make it out of something.\nQ: Out of *what*? There’s only sand.\nG(cross): I’m just going to stand here, being a goat, and not say anything.'); } },
    { id: 'g3', q: 'What would make you move?', when: () => !S.is('fed'), run: 'G: Lunch.' },
    { id: 'g4', q: 'Good bun?', when: () => S.is('fed'), run: 'G(pleased): Small. Brown. No complaints.' },
    { id: 'g5', q: 'Has anybody tall been past?', run: 'G: Hat. Cloth. Rowed out there in something they’d brought with them, and folded it up after.\nG(cross): Wouldn’t *lean*. Never trust anybody who won’t lean.' }
  ], 'I’ll leave you to it.');
};
const feed = async c => {
  const p = c.ppl.goat, h = c.hero; S.meet('goat', { still: true }); h.faceTo(.2, -.2, .3); h.pose = 'give'; h.hold('bun', S.prop('bun'), [0, -.06, .06]); await S.play('G(amazed): …Is that a *bun*.\nH(pleased): A small brown one.\nG: Put it down there. Slowly. Where I can see it.'); h.let('bun'); h.pose = 'idle'; S.take('bun'); S.set('fed'); S.shot('goat', 2); c.camLock = true; p.eats = true; S.A.play('step'); const x = p.pos.x, z = p.pos.z; p.turn(.5); await S.tween(1, k => { p.pos.x = S.lerp(x, FED[0], k); p.pos.z = S.lerp(z, FED[1], k); p.pos.y = S.floorAt(p.pos.x, p.pos.z); p.g.rotation.y = .5 * k; }); await S.wait(.3); c.camLock = false; await S.play('G(pleased): Mm.\nH(pleased): It’s let go of the G!\nQ: Nobody leans while they’re *eating*. It’s bad for the crumbs.');
};
const FED = [-1.55, .45], HOME = [.33, -.15];
const gOff = async c => {
  const H = c.H, h = c.hero, q = H.goat.L[0], p = c.ppl.goat; if (S.is('boat')) return 'It’s a B now.'; if (!S.is('fed')) { S.meet('goat', { still: true }); return 'G(cross): I’m *using* that.'; }
  S.shot('goat', 2.2); c.moved = true; h.pose = 'pull'; await S.wait(.3); await S.liftLetter(q, .6); h.pose = 'up'; await S.wait(.3); S.A.play('pop'); p.g.visible = false; H.oat.visible = true; await S.play('H: OAT.\nH(worried): …Where’s the goat?\nQ: That’s it. By your foot.\nH(amazed): That’s an *oat*!'); if (!S.has('B')) { S.set('sawoat'); await S.play('H(worried): Put it *back*, put it *back*!'); h.pose = 'pull'; await S.dropLetter(q); H.oat.visible = false; p.g.visible = true; S.A.play('pop'); h.pose = 'idle'; S.meet('goat', { still: true }); return 'G(cross): Do you *mind*.\nQ: It wants *something* on the front. It can’t go about as an oat. There are gulls.'; }
  q.m.visible = false; S.give('G', true); S.set('oat'); S.A.play('get'); S.toast('A letter G', 'G'); h.pose = 'idle'; await S.play('Q: Quickly. There’s a gull taking an interest.');
};
const gBack = async c => { const H = c.H, q = H.goat.L[0]; S.shot('goat', 2.2); c.moved = true; S.take('G'); q.m.visible = true; await S.dropLetter(q); H.oat.visible = false; S.set('oat', 0); const p = c.ppl.goat; p.g.visible = true; S.A.play('pop'); S.meet('goat', { still: true }); await S.play('G(cross): Do you *mind*.'); };
const makeBoat = async c => {
  if (S.is('boat')) return 'It’s got one.'; if (!S.is('fed')) { S.meet('goat', { still: true }); return 'G(cross): There’s already a letter there. I’m leaning on it.'; } if (!S.is('oat')) return 'It’s got a G on the front already. That would have to come off first.';
  const H = c.H, h = c.hero, q = H.goat.L[0]; S.shot('goat', 1.6); c.moved = true; c.camLock = true; h.pose = 'reach'; S.take('B'); const m = S.letters('B', .95, .17, '#e98a6f', { seed: 6 }); H.goat.add(m); H.B = m; const x = q.x + .02; await S.tween(.4, k => { m.position.set(x, q.y + 1.2 * (1 - k * k), .3 * (1 - k)); }); S.A.play('thud'); S.cam.shake = .03; h.pose = 'idle'; await S.wait(.3); await S.play('H: BOAT.'); H.oat.visible = false; S.set('oat', 0); S.set('boat'); S.shot('launch', 1); swap(c); const p = c.ppl.goat; p.g.scale.setScalar(.01); S.A.play('plop'); S.A.play('turn'); await S.tween(1.1, k => { p.g.scale.setScalar(Math.max(.01, k < .8 ? k / .8 * 1.08 : 1.08 - (k - .8) * .4)); }); p.g.scale.setScalar(1); S.renav(); S.A.play('solve'); await S.wait(.5); S.shot('boat', 1.4); await S.play('G(amazed): …\nG: Huh.\nG(pleased): I *float*.\nQ(amazed): It’s kept the horns.\nH: And the expression.'); c.camLock = false;
};
const swap = c => { const o = c.ppl.goat; if (o) c.scene.remove(o.g); c.put('goat', S.goatBoat(), { x: 2.7, z: -5.9, ry: -.12, y: -.62, mood: 'easy' }); };

/* ---------- the Snail ---------- */
const snail = async c => {
  S.meet('snail', { still: true }); c.hero.faceTo(6.3, -1, .35);
  if (!S.is('metsnail')) { S.set('metsnail'); await S.play('N: Good… mor…\nQ: Is it going to *finish*?\nN(pleased): …ning.\nH: It’s eleven at night.\nN(worried): …Oh… *dear*… I… *started*… at… *breakfast*.'); }
  await S.topics([
    { id: 'n1', q: 'Where are you off to?', run: 'N: The… other… rock.\nH: That one? It’s only there.\nN(pleased): I… know. I’ve… been… looking… *forward*… to it… since… *Easter*.' },
    { id: 'n2', q: 'If you could be anything at all, what would you be?', when: () => !S.is('snailok'), run: async () => { S.set('snailok'); await S.play('N: …\nN: …\nQ(cross): I can *hear* the sand moving.\nN(pleased): …*Fast*.\nH: You’ve got an N there that isn’t doing you any favours. If I took it away, you’d be a—\nN(amazed): *Yes please*.\nQ(amazed): That’s the quickest thing it’s ever said.'); } }
  ], 'Safe journey.');
};
const nOff = async c => {
  if (!S.is('snailok')) { S.set('wantn'); return 'It’s the poor thing’s *name*. I ought to ask first.'; }
  const H = c.H, h = c.hero, q = H.snail.L[1], p = c.ppl.snail; S.shot('snail', 2.2); c.moved = true; c.camLock = true; h.pose = 'pull'; await S.wait(.3); await S.liftLetter(q, .6); h.pose = 'up'; await S.wait(.3); q.m.visible = false; S.give('N', true); S.set('sail'); await S.play('H: SAIL.'); S.A.play('pop'); await S.tween(.3, k => { p.g.scale.setScalar(1.12 * (1 - k) + .01); }); p.g.visible = false; H.sail.visible = true; S.A.play('rustle'); await S.tween(.6, k => { H.sail.scale.set(.72 * k, .72 * k, .72); }); h.pose = 'idle'; S.A.play('solve'); S.toast('A letter N', 'N'); await S.play('H(amazed): It’s got his *eyes*.\nQ(pleased): And his spiral. That’s a snail that’s been let *out*.'); c.camLock = false;
};
const Ns = ['S', 'N', 'A', 'I', 'L'].map((l, i) => ({ id: 'n' + i, name: 'The letter ' + l, at: at('snail', i, .36), r: .42, wide: .62, stand: [5.7, 1.7], pal: [4.4, 2.6], when: () => i !== 1 || !S.is('sail'), look: () => S.is('sail') ? 'SAIL. It’s very pleased with itself.' : 'SNAIL. In small letters. It’s been chewed.', use: c => S.is('sail') ? 'No. It’s waited long enough to be that.' : i === 1 ? nOff(c) : tryOff('snail', i, 'snail', ['H: NAIL.\nH(worried): It’s gone all *pointed*! Put it back!\nQ: It’s all right. It hadn’t noticed yet.', '', 'H: SNIL.\nQ(cross): Say that again and I’ll have to wash your pencil out.', 'H: SNAL.\nQ: That’s a snail that’s been trodden on.', 'H: SNAI.\nQ: It’s French for “not a snail”. Don’t look that up.'][i])(c), items: { B: 'BSNAIL. Bless you.', N: 'It’s only just got rid of that.', G: 'SNAGIL. No.', any: 'It’s a letter it’s got. It doesn’t want that.' } }));

/* ---------- off to sea ---------- */
const sail = async c => {
  if (!S.is('sailed')) return S.is('sail') ? 'It’s a boat with a mast and nothing on it. That sail would fit.' : 'G: No sail.\nH: Could we row?\nG: Have *you* got oars. I’ve got *hooves*. And I haven’t got those.';
  if (!S.is('atisle')) {
    c.quibStay = true; const h = c.hero, q = c.ppl.quibble, p = c.ppl.goat; S.shot('voyage'); c.camLock = true; c.moved = true; board(c); await S.wait(.8); await S.play('H(pleased): Cast off!\nG: …\nH: Why aren’t we moving?\nG: No wind.'); const s = c.ppl.something; await S.wait(.3); s.g.visible = true; const x0 = s.pos.x; S.A.play('plop'); await S.tween(1, k => { s.pos.y = -2.4 + 2.2 * k; }); s.look = h; await S.play('S(pleased): Hello! I’m *still* something!\nH(pleased): So you are! What are you doing out here?\nS: Being. I do it all day now.\nS(worried): Is it *wind* you want? I could say boo. I’ve been practising on waves.\nQ(worried): Is it a *big* boo?\nS: I’ve only ever done small ones.'); await S.wait(.3); s.face = 'pleased'; S.say('something', '*BOO.*'); S.A.play('boo'); S.cam.shake = .12; await S.wait(.35); S.tween(3, (_, k) => { const d = k * k; p.pos.x = 2.7 + d * 4; p.pos.z = -5.9 - d * 26; seat(c); }); await S.wait(1.6); await S.fade(1, .9); S.tapped(); S.set('atisle'); await S.goto('isle', { spot: 'start' }); return;
  }
  board(c); S.shot('voyage'); c.moved = true; await S.wait(.7); S.A.play('water'); await S.goto('isle', { spot: 'boat' });
};
const seat = c => { const p = c.ppl.goat.pos, h = c.hero, q = c.ppl.quibble; h.pos.set(p.x - .62, p.y + .42, p.z + .1); q.pos.set(p.x + .62, p.y + .5, p.z + .18); };
const board = c => { const h = c.hero, q = c.ppl.quibble; c.quibStay = true; h.path = null; h.turn(.5); q.to = null; q.m = 0; q.turn(-.3); seat(c); h.look = null; };
const putSail = async c => { if (!S.is('boat')) return 'It wants something to go *on*.'; const p = c.ppl.goat; S.shot('boat', 1.6); c.moved = true; c.camLock = true; S.take('sail'); S.set('sailed'); p.sail.visible = true; S.A.play('unfold'); await S.tween(.8, k => { p.sail.scale.set(1, Math.max(.02, k), 1); }); S.A.play('solve'); await S.play('H(pleased): There!\nG(worried): It’s looking at me.\nQ: It’s looking at the *horizon*. It’s never seen one get closer before.'); c.camLock = false; };

const deep = async c => {
  S.meet('something', { still: true }); await S.topics([
    { id: 'st1', q: 'What’s out on the island?', run: 'S: It used to be dark. I liked it there. Nobody could see me, so I wasn’t *shy*.\nS(worried): Then somebody tall rowed out with a cloth. And now it’s *bright* all the time.' },
    { id: 'st2', q: 'That was a very good boo.', run: 'S(pleased): Thank you! I’ve apologised to the wave.' }
  ], 'Carry on being.');
};

S.scene('shore', {
  set: 'shore', inside: true, step: 'soft', music: 'shore', amb: { air: .5, sea: 1.5, birds: .4 }, amt: () => S.is('inshore') ? 1 : 0,
  walk: () => [[-9.2, .9, 8.6, 5.2], ...(S.is('boat') ? [[1.6, -3.6, 3.2, .9]] : [])], block: () => S.is('each') ? [[-7.7, 1.1, .6]] : [],
  spots: { start: [-.6, 3.9, .2], resume: [.2, 3.6, .2], boat: [2.2, -1.6, .3] },
  shots: { main: { p: [0, 3.3, 12.2], t: [0, 1.7, -1.4], f: 36, track: [-5.2, 5.2, .92] }, start: { p: [-.6, 5.6, 15.4], t: [-.6, 2.2, -6], f: 44 }, beach: { p: [-5.2, 2.5, 8.2], t: [-5.6, 1.3, -.8], f: 38 }, goat: { p: [.3, 1.9, 6.4], t: [.7, .95, -.3], f: 34 }, snail: { p: [5.7, 1.9, 6.0], t: [6.2, .95, -.5], f: 32 }, launch: { p: [1.9, 2.8, 8.4], t: [2.3, 1.1, -3.5], f: 38 }, boat: { p: [2.6, 2.0, 2.4], t: [3.1, 1.35, -5.9], f: 38 }, voyage: { p: [3.6, 2.1, 1.0], t: [4.4, 1.5, -6.6], f: 42 }, out: { p: [1.0, 3.0, 9.6], t: [3.4, 1.9, -20], f: 30 } },
  close: { goat: () => S.is('boat') ? { p: [3.3, 1.5, -1.6], t: [3.9, .95, -5.9], f: 32 } : { p: [.5, 1.65, 4.2], t: [.2, 1.2, -.2], f: 30 }, snail: { p: [5.5, 1.65, 3.6], t: [6.3, 1.25, -.8], f: 30 }, something: { p: [4.8, 2.1, -1.2], t: [7.4, 1.15, -8.6], f: 34 } },
  setup(c) {
    const f = S.is('fed'); if (S.is('boat')) { swap(c); const m = S.letters('B', .95, .17, '#e98a6f', { seed: 6 }); m.position.set(c.H.goat.L[0].x + .02, 0, 0); c.H.goat.add(m); } else { const p = c.put('goat', S.goat(), { x: (f ? FED : HOME)[0], z: (f ? FED : HOME)[1], ry: f ? .5 : 0 }); p.eats = f; if (S.is('oat')) { p.g.visible = false; c.H.oat.visible = true; } }
    if (!S.is('sail')) c.put('snail', S.snail(), { x: 6.15, z: -.85, ry: -.3, y: .72 });
    const s = c.put('something', S.something(), { x: 7.7, z: -8.8, ry: -.25, y: S.is('atisle') ? -.2 : -2.4, mood: 'pleased' }); s.g.visible = S.is('atisle');
  },
  async enter(c, o) {
    if (S.is('inshore')) return; S.set('inshore'); const h = c.hero, q = c.ppl.quibble; h.place(-.6, 3.9, .1); q.place(.7, 4.2, -.1); S.shot('start'); await S.wait(.6); S.A.play('draw'); S.amt(1, 6); S.shot('main', .3); await S.wait(3.2); await S.play('H(amazed): The *seaside*!\nQ: Third sheet. She drew it on a Wednesday. You can tell. It’s *all* beach.'); S.meet('quibble'); await S.play('H: And where does it say NIGHT?\nQ: On an island. Out there.'); S.shot('out', 1); c.camLock = true; await S.wait(1.6); await S.play('H(worried): It’s very *bright*.\nQ(worried): Yes. That’s the wrong way round, for a night.'); c.camLock = false; await S.play('H: Then we’ll want a boat.'); S.set('wantboat'); c.calm = true;
  },
  quibble: () => S.qtalk([{ id: 'qh1', q: 'Is there a boat?', when: () => !S.is('boat'), run: 'Q: Not as such. There’s a beach, a goat and a snail.\nQ(easy): I’d say you’re about two letters off.' }]),
  hotspots: [...Bs,
    { id: 'buckets', name: 'Buckets', at: [-3.9, .35, 1.0], r: .4, wide: 2.2, stand: [-3.4, 2.1], when: () => !S.is('each'), look: 'Fourteen buckets. I’ve counted. And I’ve looked. Every one of them has got a hole in it.', use: 'It’s got a hole in it. They’ve *all* got a hole in them. It’s that sort of beach.' },
    { id: 'bucket', name: 'The bucket', at: [-3.6, .4, .95], r: .4, stand: [-3.3, 1.9], when: () => S.is('each') && !S.is('gotbucket'), look: 'One bucket. No hole. I suppose if you’ve only got one, you look after it.', use: async c => { c.hero.pose = 'reach'; await S.wait(.5); c.H.bucket.visible = false; S.set('gotbucket'); S.give('bucket'); return 'You never know when you’ll need to carry something wet.'; } },
    { id: 'castle', name: 'Sandcastle', at: () => S.is('each') ? [-7.7, .5, 1.1] : [-7.8, .5, 1.5], r: .5, stand: [-6.7, 2.2], look: () => S.is('each') ? 'One sandcastle. It’s had to become rather a good one.' : 'Four sandcastles, and they’re not on speaking terms.' },
    { id: 'goatword', name: () => S.is('boat') ? 'BOAT' : S.is('oat') ? 'OAT' : 'GOAT', at: () => { const w = S.cur.H.goat.position; return [w.x + .35, w.y + .4, w.z]; }, r: .44, wide: 1.9, stand: [1.4, 1.35], pal: [2.7, 2.0], look: () => S.is('boat') ? 'BOAT. You’d never know.' : S.is('oat') ? 'OAT. That’s not much of a thing to be, after a goat.' : 'GOAT. In case you’d wondered.', use: c => S.is('boat') ? 'It’s a boat. Leave it.' : S.is('oat') ? 'It needs something on the front, and quickly.' : S.cyc('goatp', [tryOff('goat', 1, 'goat', 'H: GAT.\nQ: That’s either a hat or a gate. Make it *stop*.'), tryOff('goat', 2, 'goat', 'H: GOT.\nG(cross): Got *what*.'), tryOff('goat', 3, 'goat', 'H: GOA.\nH(amazed): …It’s suddenly very warm.\nQ: That’s *abroad*. Put it back before we need a stamp.')])(c), items: { B: makeBoat, G: gBack, N: () => S.is('oat') ? 'NOAT. That’s a goat with a cold.' : 'It’s got four already.', bun: feed, any: 'It’s a letter it wants, if it’s anything.' } },
    { id: 'gg', name: 'The letter G', at: at('goat', 0, .45), r: .42, wide: .6, stand: [.9, 1.35], pal: [2.7, 2.0], when: () => !S.is('oat') && !S.is('boat'), look: () => S.is('fed') ? 'A letter G, with nobody leaning on it.' : 'A letter G. There’s a goat leaning on it. It’s got the look of somebody who’s been leaning for years.', use: gOff, items: { bun: feed, B: makeBoat, any: 'The goat wouldn’t like it.' } },
    { id: 'goat', name: () => S.is('boat') ? 'The boat' : 'The Goat', who: 'goat', dy: 1.05, r: .62, wide: .8, stand: () => S.is('boat') ? [2.3, -2.6, .4] : [-.2, 1.7], pal: [1.3, 2.4], when: () => !S.is('oat'), look: () => S.is('boat') ? (S.is('sailed') ? 'A boat, with horns at the front and a snail for a sail. I’ve seen worse on the Tuesday ferry.' : 'It’s a good boat. It’s got a beard. It hasn’t got a sail.') : S.is('fed') ? 'A goat, eating a bun with its eyes shut.' : 'A goat, on two legs, leaning on its own G.', talk: goat, use: c => S.is('boat') ? sail(c) : 'G: Don’t.', items: { bun: c => S.is('fed') ? 'G: Another one?\nH: That was the only one I had.\nG: Then why are you showing me your *hand*.' : feed(c), sail: putSail, B: makeBoat, bucket: 'G: I’m not *that* sort of goat.', any: 'G: Can’t eat that. I’ve had one.' } },
    { id: 'oat', name: 'An oat', at: () => { const p = S.cur.H.oat.position; return [p.x, p.y + .08, p.z]; }, r: .3, stand: [-.3, 1.6], pal: [2.9, 2.1], when: () => S.is('oat'), look: 'It’s an oat. It’s still got the expression.', use: 'I’m not carrying it about. What if I sneezed?', items: { B: makeBoat, G: gBack, any: 'That won’t help an oat.' } },
    ...Ns,
    { id: 'snail', name: 'The Snail', who: 'snail', dy: .6, r: .6, wide: 1.2, stand: [5.3, 1.6], pal: [4.2, 2.6], when: () => !S.is('sail'), look: 'A snail on a rock. It’s going somewhere. I think it’s going there *now*.', talk: snail, items: { bun: 'N: Oh… *lovely*…\nH: Would you like it?\nN: …Ask me… on… *Thursday*.', any: 'By the time it had looked at that, I’d need it back.' } },
    { id: 'sail', name: 'A sail', at: [6.3, 1.7, -1], r: .8, stand: [5.8, 1.6], when: () => S.is('sail') && !S.is('gotsail'), look: 'A sail, with a spiral on it and two eyes at the top. It’s flapping. There isn’t any wind. It just *wants* to.', use: async c => { c.hero.pose = 'reach'; await S.wait(.5); c.H.sail.visible = false; S.set('gotsail'); S.give('sail'); return 'Come on, then. Let’s see how fast you can go.'; } },
    { id: 'something', name: 'Something', who: 'something', dy: 2, r: .95, stand: [3.0, -2.6], when: () => S.is('atisle'), look: 'Something. It waved its tail.', talk: deep, items: { any: 'S(worried): What would I do with it? I’ve only just got used to a *tail*.' } },
    { id: 'glare', name: 'The island', at: [5.4, 1.2, -46], r: 2.4, wide: 1.6, stand: null, look: async c => { S.shot('out', 2); c.moved = true; c.calm = true; await S.wait(.9); return S.is('night') ? 'There it is. NIGHT. You can hardly see it, which is how you can tell.' : 'There’s an island out there. It’s so bright I can’t look straight at it.'; } }
  ]
});
S.boardBoat = board; S.seatBoat = seat;
}
