'use strict';
/* Inside the map, first sheet: WOODS, a sea, and HERE BE SOMETHING. */
{
const S = window.UM, T = THREE, PI = Math.PI, _p = new T.Vector3();
/* where a standing letter is in the world */
const where = (q, up = .7) => { q.m.updateWorldMatrix(true, false); _p.set(0, up, .1).applyMatrix4(q.m.matrixWorld); return [_p.x, _p.y, _p.z]; };
S.letterAt = where;
const lift = async (q, k1 = 1) => { S.A.play('pull'); await S.tween(.45, k => { q.m.position.set(q.x, q.y + .75 * k * k1, .75 * k * k1); q.m.rotation.x = -.16 * k; }); }, drop = async q => { await S.tween(.32, k => { q.m.position.set(q.x, q.y + .75 * (1 - k * k), .75 * (1 - k)); q.m.rotation.x = -.16 * (1 - k); }); S.A.play('thud'); };
S.liftLetter = lift; S.dropLetter = drop;

/* ---------- WOODS ---------- */
const shiver = c => { S.A.play('rustle'); const L = c.H.trees; S.tween(1.2, (_, k) => { const a = Math.sin(k * 40) * .012 * (1 - k); L[0].rotation.z = a; L[1].rotation.z = -a; }); };
const pull = i => async c => {
  const q = c.H.woods.L[i], h = c.hero; if (S.is('wood') && i !== 4) return S.cyc('woodp', ['No. It’s taken me long enough to get it down to *one*.', '“Leave it. It’s a very good wood. It’s *concise*.”']);
  S.shot('woods', 2.4); c.moved = true; h.pose = 'pull'; await S.wait(.35); await lift(q); h.pose = 'up';
  if (i === 4) { shiver(c); await S.wait(.7); await S.play('H: WOOD.\nQ(amazed): …Oh, that’s rather *good*.'); q.m.visible = false; h.pose = 'idle'; S.give('S', true); S.A.play('fall'); S.cam.shake = .05; const [a, b] = c.H.trees; await S.tween(1.5, k => { a.scale.y = Math.max(.01, 1 - k * 1.25); b.scale.y = Math.max(.01, 1.2 - k * 1.2); b.scale.y = Math.min(1, b.scale.y); }); a.visible = b.visible = false; c.H.pile.visible = c.H.pole.visible = true; S.A.play('pop'); await S.tween(.4, k => { const s = k < .7 ? k / .7 * 1.12 : 1.12 - (k - .7) * .4; c.H.pile.scale.set(1, s, 1); }); c.H.pile.scale.set(1, 1, 1); S.set('wood'); S.renav(); S.A.play('solve'); S.toast('A letter S', 'S'); await S.play('Q(pleased): One wood. Small. *Stacked*. She’d have been livid.\nH(pleased): And there’s a way through, where the S was.'); return; }
  shiver(c); await S.wait(.7); const W = [['H: OODS.\nQ: *Oods.*\nH: What are oods?\nQ(worried): I don’t know. But there are about thirty of them, and they’ve all turned round.'], ['H: WODS.\nQ: A wod is a wad that’s had a bad day. *Back*.'], ['H: WODS. Again.\nQ(cross): It doesn’t matter *which* one you take. That’s how spelling works.'], ['H: WOOS.\nH(amazed): One of them just called me *darling*.\nQ(cross): Put it back before it recites.']][i][0]; await S.play(W); await drop(q); shiver(c);
};
const names = ['The letter W', 'The letter O', 'The other letter O', 'The letter D', 'The letter S'];
const putBack = 'No. I’ve only just got through.';
const woods = names.map((name, i) => ({ id: 'w' + i, name, at: () => where(S.cur.H.woods.L[i], .95), r: .8, wide: .56, stand: () => { const p = where(S.cur.H.woods.L[i], 0); return S.cur.nav.near(p[0], p[2] + 1.35); }, when: () => i < 4 || !S.is('wood'), look: ['It’s as tall as I am, and it’s stuck in the ground like a fence post.', 'Solid. You could keep hens behind it.', '“Good clean lettering. *I* did that.”'], use: pull(i), items: { S: putBack, B: () => S.cyc('wb', ['WOODB. That’s not even trying.', '“BWOODS. Bless you.”']), E: 'WOODE. It sounds expensive. No.', pole: 'It doesn’t need propping up.', any: 'It’s a letter. It’s busy being a letter.' } }));

/* ---------- something ---------- */
const some = async c => {
  S.meet('something', { still: true }); c.hero.faceTo(8.4, -3, .1); const p = c.ppl.something;
  if (!S.is('metsome')) { S.set('metsome'); await S.play('S(worried): Oh! Hello. Don’t mind me. I’m only something.\nH: Something *what*?\nS: That’s just what I’d like to know.\nS: It’s on the sign. She watched me through a telescope for a whole afternoon, and that’s the best she could do.'); }
  await S.topics([
    { id: 's1', q: 'What do you think you are?', when: () => !S.is('isdone'), run: 'S: Long. I’ve got as far as *long*.\nS: And I’ve humps. I make it two. It’s hard to be sure from this end.' },
    { id: 's2', q: 'Are you dangerous?', run: () => S.play(S.is('isdone') ? 'S(pleased): I don’t think so. I tried it earlier. I said “boo” to a wave and then I had to apologise.' : 'S(worried): I *could* be. Would you like me to be? I don’t want to put anybody out.') },
    { id: 's3', q: 'Could I borrow a letter off your sign?', when: () => (S.is('needB') || S.is('wantcan')) && !S.is('isdone') && !S.is('wantis'), run: async () => { S.set('wantis'); await S.play('S(worried): Off my *sign*? But I’m hardly anything as it is. If you took a bit away I’d be… less.\nQ(cross): It’s the BE. That’s what’s the matter with it.\nH: The BE?\nQ: HERE *BE* SOMETHING. It ought to be HERE *IS* SOMETHING. I told her so at the time. She said it was *traditional*.\nS(amazed): Is?\nQ: Nobody *bes*. You are. It *is*.\nS: I’d love to is. *Could* I is?\nQ(easy): One I, one S. We take away the BE. Everybody goes home happy.'); } },
    { id: 's4', q: 'What do you need, again?', when: () => S.is('wantis') && !S.is('isdone'), run: 'S: An I and an S, please. So that I can *is*.' },
    { id: 's5', q: 'How does it feel?', when: () => S.is('isdone'), run: 'S(pleased): Ever so *definite*. I looked at my own tail this morning and thought: yes. *That’s mine*.' },
    { id: 's6', q: 'Has anybody else come past?', when: () => S.is('isdone'), run: 'S: Somebody very tall. They didn’t say hello.\nS(worried): They looked at my sign for a long time, and tutted. And then they took out a cloth. But it was nearly tea time, so I went under.' }
  ], S.is('isdone') ? 'Carry on being.' : 'I’ll come back.');
};
const fix = async c => {
  if (S.is('isdone')) return 'It’s perfect as it is. As it *is*.'; if (!S.is('wantis')) { S.set('wantcan'); S.meet('something', { still: true }); return 'S(worried): Oh, please don’t. It’s the only sign I’ve got.\nH: I’d better ask first.'; }
  if (!S.has('S')) return 'I’ve got something for the I. But I still need an S.'; if (!S.has('pole')) return 'I’ve got the S. But an S on its own just sounds like a puncture. I need an I.';
  const H = c.H, h = c.hero, p = c.ppl.something; S.shot('sign', 2); c.moved = true; c.camLock = true; S.meet('something', { still: true }); h.faceTo(6.6, 1.1); await S.play('H: A pole’s a straight line, standing up. If that isn’t an I, what is?\nQ(pleased): I’d have thought of that. *Eventually*.'); h.pose = 'pull'; await S.wait(.3); await Promise.all([lift(H.be.L[0]), lift(H.be.L[1])]); H.be.visible = false; S.A.play('shy'); p.face = 'worried'; await S.wait(.3); S.take('S'); S.take('pole'); h.pose = 'reach';
  for (const [m, y] of [[H.I, .68], [H.is, .66]]) { m.visible = true; await S.tween(.35, k => { m.position.y = y + 1.4 * (1 - k * k); }); S.A.play('thud'); S.cam.shake = .02; await S.wait(.25); } h.pose = 'idle'; await S.play('H: HERE IS SOMETHING.'); S.shot('rise', 1.2); S.set('isdone'); S.A.play('draw'); p.face = p.mood = 'amazed'; const u = p.mat.uniforms.uFin; await S.tween(1.6, k => { u.value = .56 + .44 * k; }); await S.wait(.8);
  p.mood = 'pleased'; c.camLock = false; await S.play('S(amazed): Here… *is*… something.\nS(pleased): Oh, that’s much *firmer*. I’ve got edges! Look at my *edges*!\nS: You must have the old ones. No, I insist. I shan’t be *be*ing any more.'); S.give('B', true); S.give('E', true); S.A.play('get'); S.toast('A letter B, and a letter E', 'B'); await S.play('H(pleased): Thank you. And that was Great-Aunt Ottoline’s measuring pole, so look after it.\nQ: Don’t call it a pole. It’s an I now. It can *hear* you.');
};

/* ---------- the Sun ---------- */
const sun = async c => {
  S.meet('sun', { still: true }); c.hero.turn(PI * .92); S.A.play('sun');
  if (!S.is('metsun')) { S.set('metsun'); await S.play('U(easy): I’m not to scale. People always ask.\nH: I hadn’t…\nU: They always *ask*.'); }
  await S.topics([
    { id: 'u1', q: 'Has anybody else been here?', run: 'U: I’m the Sun. I see *everybody*.\nH: And?\nU: Somebody tall. Hat like a tea table. They went north, rubbing at things with a cloth.\nU(cross): I said good morning. They looked at my *rays*, and they tutted.' },
    { id: 'u2', q: 'Which way is north?', run: 'U: The way that isn’t me.' },
    { id: 'u3', q: 'Do you ever set?', run: 'U(worried): Into *what*? Have you *seen* the edges?' },
    { id: 'u4', q: 'Did my great-aunt draw you?', run: 'U(pleased): Every ray. She did the eyebrows last. You can tell she was tired.\nQ: *I* did the eyebrows.\nU(cross): …That explains a good deal.' }
  ], 'Don’t let me keep you.');
};

S.qtalk = async (extra = []) => { S.meet('quibble'); await S.topics([...extra,
  { id: 'q1', q: 'What are you, exactly?', run: 'Q: Soot, gum, oak gall and rain. The same as any decent ink.\nH: Other ink doesn’t talk.\nQ: Other ink hasn’t been *asked*.' },
  { id: 'q2', q: 'What was my great-aunt like?', run: 'Q: Exact. She once crossed out an entire lake because it was *smug*.\nQ(worried): …I liked that lake.' },
  { id: 'q3', q: 'Where is she now?', run: 'Q: That’s on a different sheet.\nH: Which one?\nQ(cross): A *different* one.' },
  { id: 'q4', q: 'Why are words so solid in here?', when: () => S.is('insheet'), run: 'Q: Because it’s a *true* map. Whatever the label says, that’s what you get.\nQ: So mind your spelling. I once knew a man who left the L out of “world”. It’s still a lot of extra *word*.' },
  { id: 'q5', q: 'Were you always that size?', when: () => S.is('drawn'), run: 'Q: What size?\nH(worried): Smaller.\nQ: You’re further away.\nH: I’m right *here*.\nQ(cross): Then it’s the light.' }
], 'Come on, then.'); };

S.scene('sheet', {
  set: 'sheet', inside: true, step: 'soft', music: 'sheet', amb: { air: .6, sea: .8 }, amt: () => S.is('insheet') ? 1 : 0,
  walk: () => [[-9.2, 1.1, 4.4, 5.8], [4.4, 2.3, 7.2, 5.6], ...(S.is('wood') ? [[-4.0, -2.6, -3.1, 1.1]] : [])],
  spots: { start: [-.3, 4.2, .2], resume: [.2, 3.8, .2], ridge: [-3.5, -1.6, .2] },
  shots: { main: { p: [0, 3.5, 12.5], t: [0, 1.95, -1.5], f: 36, track: [-4.4, 5.2, .92] }, start: { p: [.6, 5.4, 15], t: [.4, 2.6, -6], f: 44 }, woods: { p: [-5.6, 2.6, 8.4], t: [-5.8, 1.6, -1], f: 38 }, sign: { p: [6.0, 2.5, 7.2], t: [6.7, .85, -.6], f: 37 }, rise: { p: [6.4, 2.5, 6.0], t: [8.0, 2.4, -3], f: 38 }, sting: { p: [-3.6, 1.9, 6.2], t: [-5.2, 1.35, -.2], f: 34 }, sting2: { p: [-4.6, 1.9, 5.6], t: [-5.2, 1.3, -.2], f: 34 } },
  close: { something: { p: [6.2, 2.75, 4.2], t: [8.2, 1.7, -3], f: 34 }, sun: { p: [-1.0, 5.4, -10], t: [-1.2, 9.0, -33], f: 28 } },
  setup(c) { const p = c.put('something', S.something(), { x: 8.6, z: -3.0, ry: -.25, y: .2, mood: S.is('isdone') ? 'pleased' : 'worried' }); p.look = c.hero; const s = c.put('sun', S.sun(), { x: -1.2, z: -33, y: 9.2 }); s.look = null; },
  async enter(c, o) {
    if (o.sting) return sting(c); if (S.is('insheet')) return; S.set('insheet'); const h = c.hero, q = c.ppl.quibble; h.place(-.3, 4.2, .1); q.place(.95, 4.5, -.1); S.shot('start'); h.pose = 'idle'; await S.wait(.8); S.A.play('draw'); S.amt(1, 7); S.shot('main', .3); await S.wait(3); await S.play('H(amazed): We’re *in* it.\nQ: Mind the lines. Some of them are still wet.'); await S.wait(1.4); S.meet('quibble'); await S.play('H: That says WOODS.\nQ: That *is* woods. Everything in here is exactly what it says it is. She was very strict about labels.\nH: And where’s Folding Lane?\nQ: Next sheet up. Straight through the trees.\nH: There isn’t any *through*.\nQ: No. She drew them thick that day. She was in a mood.'); c.calm = true;
  },
  quibble: () => S.qtalk([{ id: 'qs1', q: 'How do we get through the woods?', when: () => !S.is('wood'), run: 'Q: They’re only woods because it says so.\nQ: I’m not going to *draw* you a picture.' }, { id: 'qs2', q: 'What’s wrong with that sign?', when: () => !S.is('isdone'), run: 'Q(cross): “Here *be*.” Honestly. Were they *pirates*?' }]),
  hotspots: [...woods,
    { id: 'trees', name: 'The woods', at: [-7, 2.6, -2.4], r: .7, wide: 3.4, stand: [-6.2, 1.5, PI], when: () => !S.is('wood'), look: 'Packed as tight as pencils in a tin. You couldn’t post a letter between them.', use: 'I’d have to be paper.' },
    { id: 'pole', name: 'Red-and-white pole', at: () => { const p = S.cur.H.pole.position; return [p.x + .15, p.y + 1.1, p.z]; }, r: .6, wide: .5, stand: [-3.5, .2], when: () => S.is('wood') && !S.is('gotpole'), look: 'A red-and-white pole, straight as a rule. It says “O.V.” on it.', use: async c => { c.hero.pose = 'reach'; await S.wait(.5); c.H.pole.visible = false; S.set('gotpole'); S.give('pole'); await S.play('H: It’s Great-Aunt Ottoline’s measuring pole.\nQ: She called it the Truth. You hold it up straight, and it turns out everything else is leaning.'); } },
    { id: 'pile', name: 'The wood', at: [-2.35, .75, -1.4], r: .5, wide: 1.2, stand: [-3.3, .4], when: () => S.is('wood'), look: 'All that’s left of the woods. It’s very neat.' },
    { id: 'be', name: () => S.is('isdone') ? 'IS' : 'BE', at: () => S.is('isdone') ? [6.75, 1.25 + S.floorAt(6.7, 1.2), 1.15] : where(S.cur.H.be.L[0], .42), r: .42, wide: 1.2, stand: [4.1, 2.7], pal: [3.0, 3.1], look: () => S.is('isdone') ? 'HERE IS SOMETHING. No arguing with that.' : 'HERE *BE* SOMETHING. “I *told* her,” says Quibble.', use: () => S.is('isdone') ? 'It’s fine as it *is*.' : S.is('wantis') ? 'If I take the BE away, I need an I and an S to put there instead.' : fix(S.cur), items: { S: fix, pole: fix, any: 'It doesn’t need that.' } },
    { id: 'sign', name: 'SOMETHING', at: () => where(S.cur.H.some.L[5], .35), r: .4, wide: 3, stand: [4.1, 2.7], pal: [3.0, 3.1], look: 'It says HERE BE SOMETHING. As warnings go, it’s vague.', items: { S: 'SOMETHINGS. It’s nervous enough about being *one*.', any: 'It doesn’t need that.' } },
    { id: 'something', name: 'Something', who: 'something', dy: 2.0, r: .95, stand: [4.3, 2.9], pal: [3.2, 3.3], look: () => S.is('isdone') ? 'Something. It’s blue! I don’t think it knew.' : 'There’s something in the sea. It’s only an outline. Nobody ever coloured it in.', talk: some, items: { S: fix, pole: fix, any: 'S(worried): Is that for me? What would I do with it? What do things *like* me do?' } },
    { id: 'sun', name: 'The Sun', at: [-1.2, 9.0, -33], r: 2.6, stand: null, look: 'The Sun has a face. It doesn’t look impressed.', talk: sun, items: { any: 'It’s rather a long way up.' } },
    { id: 'rose', name: 'Compass rose', at: [4.3, .5, 4.2], r: .5, wide: 2.2, stand: [3.2, 4.3], look: 'A compass, printed on the ground. If I stand on the N it feels colder.', use: '“Don’t spin it. You’ll have the whole county facing the wrong way.”' },
    { id: 'mill', name: 'Windmill', at: [-5.3, 4.6, -7], r: 1, stand: [-5, 1.5, PI], look: 'A windmill. There’s no wind. I don’t think it’s been told.' },
    { id: 'village', name: 'A tiny village', at: [3.4, .7, -1.5], r: .5, wide: 2, stand: [2.8, 1.4, PI], look: ['“Pop. 9”, it says. I waved. Somebody the size of a thumb waved back.', 'I can hear a very small argument about parking.'] },
    { id: 'light', name: 'Lighthouse', at: [4.8, 5.0, -13.4], r: 1.3, wide: .6, stand: [3.6, 1.4, PI], look: 'A lighthouse on a hill, a long way from the sea. “She drew the sea *afterwards*,” says Quibble. “We don’t discuss it.”' },
    { id: 'north', name: 'North, to the next sheet', at: [-3.6, .9, -2.9], r: .75, stand: [-3.5, -2.2, PI], when: () => S.is('wood'), exit: async () => { await S.goto('ridge', { spot: 'start' }); } }
  ]
});

/* the last thing you see */
const sting = async c => {
  const h = c.hero, q = c.ppl.quibble; h.g.visible = false; if (q) { q.g.visible = false; c.quibStay = true; } S.A.music('end'); const d = c.add('draft', 'draft', { x: -8.8, z: 2.4, ry: 1.2, scale: 1.12 }); S.shot('sting'); S.fade(0, 1.6); await S.wait(1.4); await S.caption('That evening, on the first sheet, just south of where the woods used to be…', 3.2, true); d.free = true; await S.walk('draft', -4.95, 1.15); d.turn(PI + .15); await S.wait(1); S.shot('sting2', .5); d.pose = 'rub'; S.A.play('rub'); const b = [-4.7, 1, -.2, -8]; c.bites = [b]; S.tween(6, (_, k) => { b[3] = -8 + 9 * k; }); S.wait(1.1).then(() => S.A.play('rub')); S.wait(2.2).then(() => S.A.play('rub')); await S.wait(1.6); await S.caption('…somebody in a wide hat took out a cloth, tutted, and went back to work.', 3.6, true); S.A.play('sting'); await S.wait(1); await S.fade(1, 1.4); await S.theEnd();
};
}
