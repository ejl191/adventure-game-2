'use strict';
/* The last of chapter four, and what to do next in it. */
{
const S = window.UM, PI = Math.PI, T1 = S.pick1, base = S.scenes.town;

const homecoming = async c => {
  S.set('home'); const h = c.hero, q = c.ppl.quibble, f = c.ppl.frank, o = c.ppl.ottoline, d = c.ppl.draft, p = c.ppl.pip, cr = c.ppl.crumb; c.quibStay = true; c.camLock = true;
  h.place(-6.6, 4.2, 1.4); q.place(-7.8, 4.6, 1.2); o.place(-7.6, 3.7, 1.4); d.place(-8.0, 3.2, 1.4); f.place(-1.6, 2.7, -.9); p.place(.5, 3.3, -.9); cr.place(2.0, 2.6, -.8); S.shot('wide'); S.shot('wide2', .14); await S.wait(1.2);
  await S.play('> Everything went back where it belonged. Some of it went back *better*.\n> The bakery chimney leaned a little further than before. Nobody minded.'); S.shot('home', 1.2); p.pose = 'cheer'; S.walk('ottoline', -3.0, 3.3); S.walk('draft', -4.4, 2.7); q.go(-4.0, 4.5); await S.walk('hattie', -2.35, 1.75); h.turn(.7); o.turn(1.2); d.turn(.8); await S.wait(.5); p.pose = p.rest;
  S.shot(S.one(f, { d: 2.9 })); f.look = o; o.look = f; await S.play('F(cross): You’re *late*.'); S.shot(S.one(o, { d: 2.9 })); await S.play('O(worried): I went for a walk.'); S.shot(S.one(f, { d: 2.9 })); await S.play('F(cross): *Eleven years.*\nO: It was a long one.\nF: …\nF(worried): One stamp?'); S.shot(S.two(o, f, { f: 34 })); await S.play('O(pleased): Do you know, I think I’ll take the *sheet*.');
  S.shot(S.two(o, p, { f: 38 })); p.look = o; o.look = p; await S.play('O: And I believe this is yours.\nP(amazed): *Did it work?*\nO: It hit me on the ear.\nP(amazed): …You’re *dead old*, and it hit you on the ear, and it didn’t *break?*\nP(pleased): Then it’s a forty-*sevener!*');
  S.shot('home', 0); h.look = f; f.look = h; S.meet('frank', { still: true }); h.pose = 'give'; await S.play('H: One hat, delivered. One signature.\nF(easy): “O. Vole.” And in brackets, “Draft”.\nF: It’s *crooked*.\nH(pleased): Leave it.'); h.pose = 'idle'; f.look = d; d.look = f; S.shot(S.one(d, { d: 2.9 })); await S.play('D(worried): I rubbed out your high street.\nF: So I’m told. I expect you’ll be wanting something to *do*.'); S.shot(S.one(f, { d: 2.9 })); await S.play('F: There’s a vacancy in Lost Property. It’s a matter of putting things back.\nF(easy): Three months. *Provisional*.'); S.shot(S.one(d, { d: 2.9 })); await S.play('D(pleased): I’ve *always* been provisional.');
  S.shot('home', 0); cr.look = h; h.look = cr; cr.pose = 'give'; await S.play('C(pleased): Small brown one, Hattie! And look: there’s one *over!*'); cr.pose = cr.rest; f.look = h; h.look = f; await S.play('F(cross): Well? It’s nine o’clock. There’s eleven years of post behind that counter, and it won’t deliver itself.\nH(pleased): *Yes, Mrs Frank!*'); c.camLock = false; c.quibStay = false; c.moved = true;
};
const talkers = {
  frank: [
    { id: 'A1', q: 'Are you pleased she’s back?', run: 'F(cross): Pleased? She owes me for eleven years of *poste restante*.\nF(pleased): …I’ve put the kettle on.' },
    { id: 'A2', q: 'What about the hook?', run: 'F: I’ll keep the hook. You never know who’ll want hanging up.' }],
  crumb: [
    { id: 'B1', q: 'Is everything where it was?', run: 'C(pleased): Near enough. The oven’s on the other side. I keep putting loaves in the *cupboard*.\nC: They’re coming out rather well.' },
    { id: 'B2', q: 'Who’s the odd one for?', run: 'C(easy): Your friend in white. They’d never had one.\nC: They asked me what it was *supposed* to look like. I said, “Like that.”' }],
  pip: [
    { id: 'C1', q: 'How’s Barnaby?', run: 'P: He liked the sack. He’s *kept* it.' },
    { id: 'C2', q: 'What will you throw things at now?', run: 'P(pleased): The *cat*. You can’t miss him.\nQ(cross): I heard that.' }],
  ottoline: [
    { id: 'D1', q: 'Are you going to finish it now?', run: 'O(amazed): Finish it? I’ve only just worked out how *not* to.' },
    { id: 'D2', q: 'Is there anything left to draw?', run: 'O(pleased): There’s a bit at the top I never got round to.\nO(easy): I’ve got a bad ear, dear. You’d better go.' },
    { id: 'D3', q: 'Would you like your map back?', run: 'O: It isn’t mine. It’s got *your* name on it.\nO(pleased): More or less.' }],
  draft: [
    { id: 'E1', q: 'How’s it going?', run: 'D(pleased): I dropped a *biscuit*. I left it there for a whole minute.' },
    { id: 'E2', q: 'Will they colour you in?', run: 'D: Pip’s offered. She’s got a *green*.\nD(easy): I said, one bit at a time.' }]
};
const chat = (id, bye) => async () => { S.meet(id); await S.topics(talkers[id], bye); };

/* one last hopscotch, all the way to nine, with everybody looking */
const round = async c => {
  const P = c.ppl, h = c.hero, q = P.quibble; c.quibStay = true; c.moved = true; c.camLock = true; h.look = null; await S.walk('hattie', -1.8, 1.4); h.turn(PI / 2); S.shot('hop'); for (const [k, x, z, ry] of [['frank', -4.2, 2.8, .9], ['ottoline', -2.8, 2.5, .8], ['draft', 4.1, 1.7, -.9], ['pip', .9, -.55, 0], ['crumb', 3.5, 2.7, -.8]]) { P[k].place(x, z, ry); P[k].look = h; } q.place(-1.95, .1, .7); await S.play('H: All right. All the way to *nine*.'); h.pose = 'cheer'; h.fly = 1; h.face = 'pleased';
  const X = [-1.1, -.48, .14, .76, 1.38, 2.0, 2.62]; for (let i = 0; i < X.length; i++) { const a = h.pos.x, z = h.pos.z; S.A.play('pop'); await S.tween(.3, (_, k) => { h.pos.x = S.lerp(a, X[i], k); h.pos.z = S.lerp(z, 1.05, k); h.pos.y = Math.sin(k * PI) * .42; }); S.A.play('step'); if (i === 3) S.shot('hop2', 2.4); await S.wait(.05); } h.pos.y = 0; h.pose = 'idle'; h.fly = 0; await S.wait(.4); S.shot(S.one(h, { d: 3 })); h.turn(-.3); h.look = null; await S.wait(.5); h.look = P.pip; h.face = 'worried'; await S.wait(.7); S.shot('all'); for (const k of ['pip', 'ottoline', 'crumb']) { P[k].pose = 'cheer'; P[k].face = 'pleased'; } P.draft.face = 'pleased'; h.face = 'amazed'; S.A.play('solve'); await S.play('E: *HOORAY!*\nH(worried): …You were all *looking*.\nF(easy): We’ve been looking for eleven years, Vole. Get on with you.');
  await S.fade(1, .8); for (const k of ['pip', 'ottoline', 'crumb', 'draft', 'frank']) P[k].g.visible = false; h.free = true; const st = i => [-.9 + (i % 2) * .1, -4.6 - i * .5, i * .27 + .07]; { const a = st(5); h.place(-1.2, a[1], .1, a[2]); q.place(.3, a[1] + .06, -.3, a[2]); } h.face = h.mood = 'pleased'; h.pose = 'map'; h.hold('map', S.heldMap(), [-.2, -.02, .14]); h.look = q.look = null; c.H.sun = [.2, .74, .8]; S.shot('steps'); await S.fade(0, 1); await S.wait(.6);
  await S.play('Q(pleased): You’ve missed a bit.\nH: Where?\nQ: There. Right up at the top. It’s perfectly *blank*.\nH: That isn’t a bit I’ve missed.\nH(pleased): That’s a bit we haven’t *done*.'); h.let('map'); h.pose = 'idle'; q.look = h; h.look = q; await S.play('Q(easy): …Is it *spelled* anything?\nH: Not yet.\nQ(pleased): Then we’d better *hurry*.'); S.shot('steps2', .35); h.look = q.look = null; h.turn(PI); q.turn(PI); await S.wait(1.6); S.A.play('toll'); await S.wait(1.4); await S.fade(1, 1.6);
  /* everybody keep still, please: the last picture, with a blank left for the last words */
  h.free = false; for (const [k, x, z, ry, pose] of [['frank', .75, 1.35, .1, 'hips'], ['ottoline', 1.65, 2.2, .05, 'idle'], ['crumb', 2.75, 1.3, 0, 'mitts'], ['draft', 4.2, 1.35, -.15, 'idle'], ['pip', 4.5, 2.6, -.2, 'cheer']]) { const p = P[k]; p.g.visible = true; p.place(x, z, ry); p.pose = p.rest = pose; p.face = p.mood = 'pleased'; p.look = null; }
  h.place(2.75, 2.75, 0, 0); h.pose = 'hips'; h.face = h.mood = 'pleased'; q.place(3.62, 2.95, -.15, 0); q.face = q.mood = 'pleased'; h.look = q.look = null; c.bites = [[-8.2, 3, 0, 9]]; c.H.can.visible = false; c.H.sun = [-.34, .74, .68]; S.shot('last', 0); await S.wait(.3); await S.fade(0, 1.6); await S.theEnd();
};

S.scene('town4', {
  set: 'town4', music: 'home', amb: { air: 1, birds: 1 }, walk: base.walk, block: base.block, spots: base.spots,
  shots: { ...base.shots, home: { p: [-1.6, 2.1, 9.6], t: [-1.6, 1.35, 2.4], f: 38 }, hop: { p: [-.5, 1.9, 7.4], t: [-.4, 1.15, 1.4], f: 36 }, hop2: { p: [.9, 1.8, 6.6], t: [.7, 1.15, 1.4], f: 34 }, all: { p: [.2, 2.4, 9.6], t: [.2, 1.25, 1.6], f: 40 }, steps: { p: [-.9, 3.4, -.9], t: [-.6, 2.55, -7.2], f: 38 }, last: { p: [-1.1, 2.3, 11.4], t: [-1.1, 2.0, 0], f: 36 }, steps2: { p: [-.9, 4.2, 2.6], t: [-.7, 5.0, -10], f: 42 } },
  setup(c) {
    const H = c.H; H.can.visible = true; c.add('frank', 'frank', { x: -4.3, z: 2.7, ry: .7, scale: 1.24, pose: 'hips', mood: 'pleased' }); c.add('crumb', 'crumb', { x: 3.4, z: 1.7, ry: -.2, scale: 1.16, pose: 'mitts', mood: 'pleased' }); c.add('pip', 'pip', { x: -.35, z: 2.75, ry: .5, scale: 1.08, pose: 'hips', mood: 'pleased' }); c.add('ottoline', 'ottoline', { x: 1.75, z: 3.6, ry: -.5, scale: 1.14, pose: 'idle', mood: 'pleased' }); S.addDraft(c, { x: 5.0, z: 2.6, ry: -.7, pose: 'idle', mood: 'easy' });
  },
  async enter(c) { if (!S.is('home')) return homecoming(c); },
  async onCross() { await S.play('Q(pleased): *After* the round. I’m not going anywhere. I don’t think I’d fit through the door.'); return true; },
  quibble: () => S.qtalk([{ id: 'qz1', q: 'What’s it like, being that size?', run: 'Q(pleased): I can see over *everything*. Did you know that Mr Crumb’s got a bald patch?' }, { id: 'qz2', q: 'You do know it’s an anagram?', run: 'Q(cross): Of course I know.\nQ(easy): …I’ve always known. I was hoping that nobody would *do* it.\nQ(pleased): Do it again some time.' }]),
  hotspots: [
    { ...T1('chalk'), look: 'The hopscotch. It goes all the way to nine, and then up the steps, and off round the town. That’s my *round*.', use: round, items: undefined },
    { id: 'frank', name: 'Mrs Frank', who: 'frank', dy: 1.1, r: .7, stand: [-3.0, 3.2], pal: [-2.6, 4.4], look: 'Mrs Frank. She’s got a sheet of stamps in her pocket. She keeps *patting* it.', talk: chat('frank', 'I’m going, I’m going.'), items: { any: 'F: Not without a stamp on it.' } },
    { id: 'crumb', name: 'Mr Crumb', who: 'crumb', dy: 1.15, r: .7, stand: [2.4, 2.4], pal: [1.2, 2.2], look: 'Mr Crumb. There’s flour on him up to the *eyebrows*. He’s never looked better.', talk: chat('crumb', 'Same time tomorrow, Mr Crumb.'), items: { any: 'C: Put it down anywhere, Hattie. I’ll only bake it.' } },
    { id: 'pip', name: 'Pip', who: 'pip', dy: .8, r: .55, stand: [-1.35, 3.3], pal: [-2.2, 4.4], look: 'Pip. She’s telling the forty-sevener all about it.', talk: chat('pip', 'See you, Pip.'), items: { any: 'P: Shall I *throw* it?' } },
    { id: 'ott', name: 'Great-Aunt Ottoline', who: 'ottoline', dy: 1.25, r: .7, wide: .7, stand: [.8, 3.9], pal: [.2, 4.9], look: 'Great-Aunt Ottoline. She’s looking at the bakery’s doorstep. She’ll say “thank you” to it in a minute.', talk: chat('ottoline', 'See you at tea.'), items: { any: 'O: Keep it, dear. You’ll want it.' } },
    { id: 'draft', name: 'Draft', who: 'draft', dy: 1.3, r: .7, wide: .7, stand: [4.0, 3.4], pal: [3.0, 4.4], look: 'Draft. They’ve got a duster in one hand and a bun in the other, and they’re using the *bun*.', talk: chat('draft', 'Mind the crumbs.'), items: { pencil: 'D(pleased): I’ve got one of my own now. I *chewed* it.', any: 'D: I’ll find out where it goes.' } },
    { ...T1('bell'), look: 'The big bell. It’s a bit flat since it was put back. It’s *much* nicer.' }, { ...T1('shop'), when: undefined, look: 'The Bakery. Crooked chimney, upside-down door, and a pretzel. All *true*.' }, { ...T1('pot'), look: 'The geraniums. There’s one blue one. I don’t think that’s right. I’m not going to say anything.', items: undefined }, { ...T1('boxes'), look: 'Eleven years of parcels. I’d better make a start.' }, { ...T1('steps'), look: 'Two hundred and thirteen steps. There’s an *extra* one.' },
    { id: 'post', name: 'Post office', at: [-5.95, 1.25, .75], r: .95, wide: .7, stand: [-5.5, 1.9, -2.7], look: 'There’s a queue. It’s the best queue I’ve ever seen.', use: 'If I go in there now, I’ll be given a *form*.' }
  ]
});

/* ---------- what to do next ---------- */
S.goals[4] = () => {
  const f = S.is, G = S.G, conk = () => G('conk', 'Find out whether anybody’s out there.', 'You can’t see anything. So *listen*. If you threw something in, and there was somebody there…', S.has('conker') ? 'You’ve got a conker. It’s never been beaten.' : 'We know somebody with very full pockets. She’s in the post office.', S.has('conker') ? 'Use the conker on the blank.' : 'Tap the map to go back, and ask Pip for something to throw.');
  if (f('home')) return G('round', 'Do your round.', 'Say good morning to everybody, if you like. And then I believe you know the way.', 'It starts at the hopscotch. Use it. We shan’t look.');
  if (!f('gothat')) return G('p0', 'See what Mrs Frank wants.', 'She’s behind the counter.');
  if (!f('inedge')) return G('p1', 'Deliver the hat.', S.has('conker') ? 'To the middle. By way of the map. Bottom left.' : 'To the middle. By way of the map, bottom left. You might see what Pip’s got in her pockets first.');
  if (!f('inmid')) { if (!f('Ton')) return G('w1', 'Get past the rough ground.', 'It says ROUGH, so it’s rough. What’s got ROUGH in it, and lets you go *in* one side and *out* of the other?', 'You’ve got two letters left over from a thin door.', 'T first, and then H. In front of the R.'); if (!f('Hon')) return G('w2', 'Get past the TROUGH.', 'It wants one more letter, between the T and the R.', 'Use the H on it.'); return G('w3', 'Go through.', 'After you. No, really. After *you*.'); }
  if (!f('inheart')) {
    if (!f('ow')) return conk(); if (!f('hatted')) return G('hat', f('wantD') ? 'Give Draft something of their own.' : 'Get across to the umbrella.', 'We want a boat. There’s most of one written on the ground. But you can’t just *take* the front off somebody’s name.', 'Nobody’s ever given Draft anything. What have we got that’s addressed to an O. Vole, in the middle?', 'Give Draft the hat.');
    if (!f('raft')) return G('raft', 'Get across to the umbrella.', 'We want something that floats. Have a look at what Draft’s *called*.', 'Take the D off DRAFT.'); return G('sail', 'Get on the raft.', 'I don’t suppose anybody’s thought to bring a *towel*.');
  }
  if (!f('world')) return G('L', 'Put the world back.', 'It says WORD. I once knew a man who did that.', 'You’ve been carrying an L about since the night before last.', 'Use the L on WORD.');
  if (!f('mend')) return G('M', 'Do something about the END.', 'It’s all there, but it’s only pencil. I don’t like the look of that END. It wants something on the front.', 'What did you take off that smug lake?', 'Use the M on END.');
  if (!f('vole')) return G('sign1', 'Sign the map.', 'It’s all right. I don’t mind. Tap the page.');
  return G('sign2', 'Sign the map.', 'It’s four letters. There’s only one correct way to spell it, and I’m not going to tell you there’s another.', f('wrong') ? 'I did *not* get bigger when you spelled it wrong. I was *cross*, that’s all.' : 'I can’t abide a spelling mistake. I’d *have* to do something about it.', 'I said it was an anagram. I wish I hadn’t. It’s a perfectly good word. It’s just not what your name *is*.', 'L, O, V, E. There. Are you happy? Don’t you dare write it down.');
};
S.FACTS[4] = () => [];
}
