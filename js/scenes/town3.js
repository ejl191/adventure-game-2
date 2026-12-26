'use strict';
/* Chapter three in Margin: a morning when nobody knows who she is; and what to do next. */
{
const S = window.UM, PI = Math.PI, T1 = S.pick1, base = S.scenes.town, back = () => S.is('self');
S.SCLUE = { hair: '“Not a hairdo, a *cottage loaf*.” Mr Crumb.', specs: 'Round ones, says Mrs Frank. Halfway down.', scarf: 'It goes out *behind*, says Pip. Like a flag.' };
const known = S.knownSelf = () => ['hair', 'specs', 'scarf'].filter(k => S.is('k_' + k));

/* ---------- three people who nearly remember ---------- */
const crumb = async c => {
  S.meet('crumb'); await S.topics([
    { id: 'u1', q: 'Don’t you know me at all?', run: 'C(worried): I’m very good with faces, miss. I’m sure I’d have remembered one with no *colour* in it.' },
    { id: 'u2', q: 'What do you do first thing?', run: async () => { S.set('putby'); await S.play('C(easy): Open the door. Put the rolls out. Put one by.\nH: Put one by? Who for?\nC(worried): …Do you know, I couldn’t tell you.\nC: A small brown one. I did it this morning. I stood there holding it out, and there was nobody on the other end.'); } },
    { id: 'u3', q: '“A small brown one, please, Mr Crumb.”', when: () => S.is('putby') && !S.is('k_hair'), run: async c => { const p = c.ppl.crumb; await S.play('C(pleased): Right you are, Hat—\nC(amazed): …\nC: You’ve dropped your glove.\nH(amazed): I *have*!'); S.shot(S.one(p, { d: 2.6 })); p.pose = 'up'; await S.play('C(pleased): There’s a red band. And on top of the band there’s all this *hair*. I said to Mrs Crumb, that isn’t a hairdo, that’s a *cottage loaf*. A big one, with a small one on top.\nH(pleased): That’s *me*!\nC(worried): Is it, miss?\nC: …What were we talking about?'); p.pose = p.rest; S.set('k_hair'); S.A.play('solve'); S.toast('One true thing: hair like a cottage loaf'); await S.play('Q: He’s got the loaf. He just can’t see who’s *under* it.'); } },
    { id: 'u4', q: 'Do you know Mrs Frank?', run: 'C(pleased): Everybody knows Mrs Frank. She once sent me a letter to say I was *out*.' }
  ], 'Thank you, Mr Crumb.');
};
const pip = async c => {
  S.meet('pip'); await S.topics([
    { id: 'w1', q: 'What do I look like?', run: 'P: Like somebody was *going* to do you, and then they went for their tea.\nP(pleased): Can I colour you in?\nH: No.\nP: I’ve got a *green*.' },
    { id: 'w2', q: 'Are you waiting for somebody?', run: async () => { S.set('hopneed'); await S.play('P(worried): Somebody’s got to go first. On the hopscotch. I can’t start till they’ve been.\nH: Who?\nP: I don’t *know*. They do it on the way to work, when they think nobody’s looking.\nH(worried): …\nH: I thought nobody *was* looking.'); } },
    { id: 'w3', q: 'Could you hit the big bell from here?', when: () => S.is('wantnine') && !S.is('nine'), run: async c => { if (!S.is('k_scarf')) { S.set('askedbell'); return S.play('P(pleased): Easy.\nH: *Would* you?\nP(cross): I’m not allowed to throw things for *strangers*. Only for friends.'); } await bell(c); return 'end'; } },
    { id: 'w4', q: 'Where’s Barnaby?', run: 'P: Looking at the clock. He’s got to go to school at nine o’clock.\nP(pleased): He’s been looking at it for *two hours*.' }
  ], 'See you, Pip.');
};
const hop = async c => {
  if (S.is('k_scarf')) return 'Once a day’s enough. I’ve got a position. …I *had* a position.'; if (!S.is('hopneed') && !S.val('hopt')) { S.set('hopt'); return 'I do that every morning, on the way in. When there’s nobody about.'; }
  const h = c.hero, p = c.ppl.pip, q = c.ppl.quibble; c.quibStay = true; c.moved = true; c.camLock = true; q.to = c.nav.near(-2.6, 3.3); q.after = .4; h.look = null; await S.walk('hattie', -1.8, 1.4); h.turn(PI / 2); S.shot('hop'); p.look = h; await S.play('H: All right. *Quickly*. Before anybody…'); h.pose = 'cheer'; h.fly = 1; h.face = 'pleased';
  const X = [-1.1, -.48, .14, .76, 1.38, 2.0, 2.62]; for (let i = 0; i < X.length; i++) { const a = h.pos.x, z = h.pos.z; S.A.play('pop'); await S.tween(.3, (_, k) => { h.pos.x = S.lerp(a, X[i], k); h.pos.z = S.lerp(z, 1.05, k); h.pos.y = Math.sin(k * PI) * .42; }); S.A.play('step'); if (i === 3) S.shot('hop2', 2.4); await S.wait(.05); } h.pos.y = 0; h.pose = 'idle'; h.fly = 0; h.turn(-.5); p.faceTo(h.pos.x, h.pos.z, .2); await S.wait(.4);
  c.camLock = false; S.meet('pip', { still: true }); p.pose = 'point'; await S.play('P(amazed): That’s *her*!\nH: That’s who?\nP: The red thing! It goes right out *behind*, like a flag! She goes all the way to nine, and then she looks round to see if anybody saw!\nH(pleased): That’s my *scarf*!'); p.pose = p.rest; S.set('k_scarf'); S.A.play('solve'); S.toast('One true thing: a scarf that flies out behind'); await S.play('P(worried): …Are you her?\nH: I think so. I’m working on it.\nP: You’re better at it than Barnaby.'); c.quibStay = false;
};
const bell = async c => {
  const p = c.ppl.pip, h = c.hero, q = c.ppl.quibble; c.moved = true; await S.play('P: With a *conker*?\nH: Has it got to be a shoe?\nP(worried): It’s my *best* one. It’s a forty-sixer. It’s never been beaten.\nH: I’ll owe you one.\nP(pleased): …Stand *back*.'); c.camLock = true; p.turn(PI - .1); S.shot('throw'); p.pose = 'wind'; await S.wait(1); p.pose = 'cheer'; S.A.play('throw'); await S.wait(.45); S.shot('bell'); await S.wait(.7); S.A.play('toll'); S.cam.shake = .09; await S.wait(1.6); S.set('nine'); p.turn(.6); p.pose = 'cheer'; S.shot(S.two(h, p)); await S.play('P(pleased): Right on the *nose*!\nH(amazed): That’s *nine o’clock*!\nQ: So it is. And where are you meant to be at nine o’clock?\nH(worried): …\nH: Oh, no. I’m *late*.'); p.pose = p.rest; c.camLock = false;
};

S.scene('town3', {
  set: 'town3', music: () => back() ? 'town' : 'hush', amb: { air: 1, birds: .8 }, walk: base.walk, block: base.block, spots: base.spots,
  shots: { ...base.shots, hop: { p: [-.5, 1.9, 7.4], t: [-.4, 1.15, 1.4], f: 36 }, hop2: { p: [.9, 1.8, 6.6], t: [.7, 1.15, 1.4], f: 34 }, throw: { p: [.6, 1.3, 5.6], t: [-.6, 1.9, -1], f: 40 }, crowd: { p: [-.4, 2.0, 8.8], t: [-.4, 1.35, 2.4], f: 38 }, top: { p: [-.8, 2.4, 9.6], t: [-.7, 4.6, -9], f: 40 }, top2: { p: [-.6, 3.2, 1.4], t: [-.7, 6.6, -13], f: 42 }, glass: { p: [-3.4, 1.7, 4.4], t: [-3.0, 1.5, .4], f: 34 } },
  setup(c) { c.add('crumb', 'crumb', { x: 3.4, z: 1.7, ry: -.2, scale: 1.16, pose: 'mitts', mood: 'easy' }); c.add('pip', 'pip', { x: -.35, z: 2.75, ry: .5, scale: 1.08, pose: 'hips', mood: S.is('k_scarf') ? 'pleased' : 'worried' }); c.H.can.visible = true; },
  async enter(c, o) {
    if (back() && !S.is('done')) return finale(c); if (S.is('intro')) return; S.set('intro'); const h = c.hero, q = c.ppl.quibble, cr = c.ppl.crumb, p = c.ppl.pip; c.quibStay = true; h.place(-6.8, 4.2, 1.4); q.place(-5.4, 4.4, .6); S.shot('wide'); S.shot('wide2', .14); await S.wait(1.2);
    await S.play('> The sun came up on time, and so did Hattie Vole.\n> It was the last ordinary thing that happened all morning.'); S.shot('main', 1.4); q.go(.4, 4.2); await S.walk('hattie', 1.2, 3.2); h.turn(.6); S.meet('crumb'); await S.play('H(pleased): Morning, Mr Crumb!\nC(pleased): Good morning, miss! Lovely day for it. Are you here on *holiday*?\nH: Very funny.\nC(worried): Is it? What did I say?'); S.meet('pip'); await S.play('P(amazed): She’s not been *coloured in*!\nH: Who hasn’t?\nP: *You* haven’t. You’re all *lines*.'); c.conv = null; S.shot(S.one(h, { d: 2.7 })); h.look = null; h.pose = 'map'; await S.wait(.8); await S.play('H(amazed): …\nH: Where’s my *coat* gone? It was *blue*!'); h.pose = 'idle'; S.meet('quibble'); await S.play('Q(worried): It’s still there. It just isn’t… *filled in*.'); S.meet('crumb'); await S.play('H(worried): Mr Crumb, it’s *me*. It’s Hattie. I’ve brought your post for eleven years!\nC(worried): Have you, miss? That’s very good of you.\nC: …Who’s Hattie?'); S.meet('quibble'); await S.play('Q(worried): Oh dear. Oh dear, oh *dear*. Somebody’s rubbed out your *name*.\nH: Mrs Frank’ll know me. She’s got me *written down*.'); c.quibStay = false; c.moved = true;
  },
  async onCross(c) { if (S.is('turned')) return false; await S.play('H(worried): I can’t get in. It’s like trying to walk into a *photograph*.\nQ: You aren’t *on* it any more. It doesn’t know you from a smudge.'); return true; },
  quibble: () => S.qtalk([{ id: 'q31', q: 'What’s happened to me?', run: 'Q: You’ve been *corrected*. It’s when somebody looks at a thing and decides it’s a mistake.\nH(worried): I’m not a mistake.\nQ(easy): …No. I don’t think you are. And I’m very strict.' }, { id: 'q32', q: 'Can you draw me back?', when: () => !S.is('turned'), run: 'Q: On to *what*? You were never on the front of the map. You’re not a place. You’ve hardly got any *roads*.' }]),
  hotspots: [
    { id: 'crumb', name: 'Mr Crumb', who: 'crumb', dy: 1.15, r: .7, stand: [2.1, 2.3], pal: [1.1, 3.7], look: 'Mr Crumb. He’s smiling at me the way you’d smile at somebody who’d got off the wrong bus.', talk: crumb, items: { any: 'C: That’s kind of you, miss, but I don’t take things from customers. It goes the other way.' } },
    { id: 'pip', name: 'Pip', who: 'pip', dy: .8, r: .55, stand: [-1.35, 3.3], pal: [-2.4, 3.9], look: 'Pip. Standing at the end of the hopscotch, not hopping.', talk: pip, items: { any: 'No. She’d *draw* on it.' } },
    { ...T1('chalk'), look: 'Pip’s hopscotch. I do it every morning, on the way in. Nobody knows.', use: hop, items: undefined },
    { id: 'post', name: 'Post office', at: [-5.95, 1.25, .75], r: .95, wide: .7, stand: [-5.5, 1.9, -2.7], exit: async () => { S.A.play('open'); await S.goto('post3', { spot: 'door' }); } },
    { id: 'glass', name: 'The post-office window', at: [-3.0, 1.55, .3], r: .5, wide: 1.2, stand: [-2.9, 1.5, PI], pal: [-1.6, 2.4], look: async c => { S.shot('glass', 2); c.moved = true; c.calm = true; await S.wait(.8); return 'I can see the square in it, and the lamp-post, and a cat. I can’t see *me*. There’s just a sort of a smudge, looking worried.'; } },
    { ...T1('bell'), look: async c => { S.shot('bell'); c.moved = true; await S.wait(.8); return S.is('nine') ? 'It’s going again. You can hear it being smug about it.' : 'It’s stuck. It’s got one arm up and it hasn’t struck. It’s been a minute to nine since breakfast.'; } },
    { ...T1('shop'), when: undefined }, { ...T1('pot'), look: 'The geraniums. They’ve got more colour than I have.', items: undefined }, { ...T1('boxes'), look: 'This morning’s parcels. Nobody’s taken them round. There’s nobody to do it.' }, { ...T1('steps'), look: 'Two hundred and twelve steps. My legs remember them, even if nobody else remembers my legs.' }
  ]
});

/* ---------- the end of the chapter ---------- */
const finale = async c => {
  const h = c.hero, q = c.ppl.quibble, p = c.ppl.pip, cr = c.ppl.crumb; c.quibStay = true; h.place(-1.6, 3.5, .5); q.place(-2.7, 3.7, .4); p.place(.3, 3.2, -.6); cr.place(1.7, 2.7, -.6); const f = c.add('frank', 'frank', { x: -4.4, z: 2.4, ry: .9, scale: 1.24, pose: 'idle', mood: 'pleased' }); p.rest = p.pose = 'cheer'; p.mood = p.face = 'pleased'; S.shot('crowd'); c.camLock = true; await S.wait(.8);
  await S.play('P(pleased): *HATTIE!*\nC(pleased): Morning, Hattie! You’ve dropped your glove!\nH(pleased): I *know*!'); p.pose = p.rest = 'hips'; c.camLock = false; S.walk('frank', -3.1, 3.0).then(() => f.faceTo(h.pos.x, h.pos.z, .3)); S.meet('frank'); await S.play('F(cross): Vole. You’re late.\nH(pleased): Yes, Mrs Frank!\nF: It’s a quarter past *nine*.\nH: Yes, Mrs Frank!\nF(easy): …\nF: Your name’s come back up. On the pigeonhole. I’d only just finished polishing the space.\nF: I’d got rather a lump in my throat about it. I shall send it a *form*.');
  c.conv = null; S.meet('quibble'); await S.play('H(pleased): They *know* me!\nQ(pleased): Of course they do. It’s a very good likeness. It’s got the nose wrong.'); c.conv = null; S.A.ambience({}); S.A.music(null); await S.wait(.9); S.shot('crowd', .8); c.camLock = true; for (const k of ['hattie', 'pip', 'crumb', 'frank', 'quibble']) c.ppl[k].look = [-.9, 7, -14]; await S.wait(1.1); await S.play('P(worried): What’s happened to the *birds*?'); await S.wait(.5); S.shot('top'); const b = [-.9, 12, -19, .1]; c.bites = [b]; c.H.soft = 2.4; S.A.play('rub'); S.tween(9, (_, k) => { b[3] = .1 + 11.5 * k; }); await S.wait(1.6); await S.caption('It started at the top of the town, and it didn’t hurry.', 3.4, true); S.shot('top2', .3); S.A.play('rub'); await S.wait(1.2); await S.caption('One chimney. Then the next chimney. Then the bell, in the middle of a stroke.', 3.6, true); S.shot('crowd'); S.A.play('sting'); for (const k of ['hattie', 'pip', 'crumb', 'frank']) c.ppl[k].face = 'worried';
  await S.play('H(worried): It isn’t one *thing* this time.\nQ(worried): No. They’ve stopped picking. They’re doing *all* of it.\nF: Everybody into the post office. In an orderly queue.\nF(worried): …Oh, never mind the queue. *Run!*'); S.fade(1, 1.6); for (const [k, x] of [['pip', -5.4], ['crumb', -5.0], ['frank', -5.2]]) S.walk(k, x, 2.1, true); S.walk('hattie', -5, 2.4, true); await S.wait(1.8); await S.theEnd();
};

/* ---------- the post office ---------- */
const P1 = id => S.scenes.post.hotspots.find(h => h.id === id), pb = S.scenes.post;
const first = async c => {
  S.set('nobody'); S.shot('main'); await S.wait(.5); await S.walk('hattie', 1.45, -.35); S.meet('frank'); await S.play('F(easy): Good morning. Stamps or parcels?\nH(worried): Mrs Frank, it’s *me*.\nF: I can see it’s *you*, young woman. What I can’t see is who you *are*.\nH: Hattie Vole! I *work* here!\nF: Vole. Vole… There’s no Vole. There’s a *space*.\nF(worried): That’s odd. I don’t *do* spaces.\nF(easy): Well. That makes you nobody in particular. And nobody in particular stands on the *other* side of the counter.\nH: I *am* on the other side of the counter.\nF: Then you’ve made a good start.');
  await S.play('H: How do I prove that I’m me?\nF: Same as anybody applying for the post. References. *Three*. From people who can tell me one true thing about you.\nQ(pleased): A name, and three true things.\nH(amazed): Like a *bakery*?\nQ(easy): You’re very like a bakery. You’re warm, and you’re open all hours.');
};
const atnine = async c => {
  S.set('k_specs'); const h = c.hero, f = c.ppl.frank; h.place(-4.4, .5, 1.3); S.shot('main'); S.A.play('ding'); await S.wait(.5); S.walk('hattie', .6, .1, true); f.face = f.mood = 'cross'; await S.wait(.7); S.shot(S.one(f, { d: 3 })); c.camLock = true; await S.play('F(cross): You’re *late*, Vole!'); f.mood = 'easy'; await S.walk('hattie', 1.45, -.35); c.camLock = false; S.meet('frank'); await S.play('H(amazed): You *said* it!\nF(worried): Said what?\nH: You said *Vole*!\nF: I looked up, and it was nine o’clock, and there was a pair of *glasses* coming through the door. Round ones. Halfway down somebody’s nose.\nF: And they were pushing them up with the wrong hand, because there was a letter in the other.\nH(pleased): That’s *me*!\nF(easy): Is it? I only saw the glasses.'); S.A.play('solve'); S.toast('One true thing: round glasses, halfway down');
};
const frank = async c => {
  S.meet('frank'); await S.topics([
    { id: 'x1', q: 'Do you really not remember me?', run: 'F: I remember somebody being *late*. I can’t for the life of me see who.\nF(cross): It’s very annoying. It’s like having a stamp stuck to the roof of your mouth.' },
    { id: 'x2', q: 'What happens at nine o’clock?', when: () => !S.is('nine'), run: async () => { S.set('wantnine'); await S.play('F: At nine o’clock I look up, and I say…\nF(worried): What do I say? I say it every morning. I’ve got my mouth all ready for it.\nF(cross): And it isn’t *going* to be nine o’clock. The big bell’s stuck, and I take my time from the bell.\nH: What if it struck?\nF: Then I’d look up. And we’d see.'); } },
    { id: 'x3', q: 'May I have that dead letter?', when: () => S.is('sawdead') && !S.is('gotdead'), run: async c => { await S.play('F: “To whoever finds this”? I’ve had dozens of people in after that one.\nH: There’s something underneath. It’s very small.\nF: I know what it says. “*Nobody in particular*.” And every one of them was *somebody*.\nH(easy): You said that *I* was nobody in particular.\nF: …\nF(pleased): So I did.\nF: I shall want a signature.\nH: I haven’t got a name to sign with.\nF(pleased): *Correct*. Here you are.'); S.set('gotdead'); S.give('dletter'); return 'end'; } },
    { id: 'x4', q: 'I’ve got my three references.', when: () => known().length === 3, run: 'F: A loaf, a flag and a pair of glasses.\nF(easy): I’ve taken people on with less. But I can’t put a *loaf* on a pigeonhole. Get it drawn up properly, and I’ll see what I can do.\nQ: She means *literally*.' }
  ], 'Good morning, Mrs Frank.');
};
S.readDead = async c => {
  const h = c.hero; if (c.def.inside) return '“Every map has a back.” Well, here we are.'; h.pose = 'read'; h.hold('letter', S.prop('letter'), [.02, -.12, .08]); S.shot(S.one(h, { d: 2.8 })); c.moved = true; c.camLock = true; S.A.play('unfold'); await S.play('H: “Dear Nobody. If this has come to you, then somebody has rubbed you out. I am sorry. It’s happened to better people, and once, very nearly, to me.”\nH: “*Every map has a back*. It’s where I did my rough work. Turn it over.”\nH: “Mind the sow. O.V.”'); h.let('letter'); h.pose = 'idle'; c.camLock = false; if (S.is('turned')) return; S.meet('quibble'); await S.play('Q(amazed): The *back*? You can’t go on the *back*. It’s a *mess*!\nH: She sounds as if she’s sorry.\nQ(worried): …She does, doesn’t she? She never *was*. Not out loud.\nH: Why have I got to mind a sow?\nQ: You’ll see. She takes up rather a lot of room.'); S.set('turned'); document.getElementById('bMap').classList.add('new'); S.wait(.6).then(() => S.toast('Tap the map to go in by the other side', null, 6));
};
S.scene('post3', {
  set: 'post', step: 'soft', music: 'post', amb: { fire: 1 }, walk: pb.walk, block: pb.block, spots: pb.spots, shots: { ...pb.shots, name: { p: [1.0, 1.6, .4], t: [1.0, 1.15, -2.6], f: 26 }, dead: { p: [3.9, 2.5, .8], t: [4.15, 2.85, -2.9], f: 30 } },
  setup(c) { c.add('frank', 'frank', { x: 3.55, z: -1.5, ry: -.15, scale: 1.24, y: .4, pose: 'counter', mood: 'easy' }).fixed = true; c.H.name.visible = false; },
  async enter(c, o) { if (!S.is('nobody')) return first(c); if (S.is('nine') && !S.is('k_specs')) return atnine(c); },
  onCross: S.scenes.town3.onCross, quibble: () => S.qtalk(),
  hotspots: [
    { id: 'frank', name: 'Mrs Frank', who: 'frank', dy: 1.45, r: .55, stand: [1.45, -.35], look: 'Mrs Frank. She’s being *polite* to me. It’s horrible.', talk: frank, items: { dletter: 'F: It’s yours. You signed for it. After a fashion.', any: 'F: Name of sender?\nH: …\nF: Then I can’t take it.' } },
    { id: 'mine', name: 'The last pigeonhole', at: [1.0, 1.2, -2.6], r: .26, wide: 1.2, stand: [1.0, -1.1, PI], look: async c => { S.shot('name'); c.moved = true; c.camLock = true; await S.wait(.7); return 'That’s mine. That’s where my *name* was. It’s been rubbed so hard that the wood’s come up clean.'; }, use: 'I put my hand in. It’s still the right size for my hand.' },
    { id: 'dead', name: 'Dead letters', at: [4.15, 2.95, -2.9], r: .55, wide: 2, stand: [4.2, .6, PI], look: async c => { S.shot('dead'); c.moved = true; c.camLock = true; await S.wait(.6); if (S.is('gotdead')) return 'There’s a gap where mine was. It looks as if it had been holding its breath.'; S.set('sawdead'); return 'H: “To whoever finds this.” And underneath, very small: “*Nobody in particular.*”\nH(amazed): …That’s Great-Aunt Ottoline’s writing.\nH: I can’t just *take* it. It has to be given out. It’s in the rules.'; } },
    { ...P1('clock'), look: () => S.is('nine') ? 'Nine o’clock. It looks as if it’s had a fright.' : 'A minute to nine. It’s been a minute to nine for two hours.' },
    { id: 'book', name: 'The staff book', at: [2.5, 1.4, -.45], r: .34, wide: 1.3, stand: [1.45, -.35, 1.3], look: async c => { S.shot('book'); c.moved = true; c.camLock = true; await S.wait(.7); return '“F. Frank, Postmistress.” And then a line with nothing on it. If you tilt it, you can see where the pen went.'; } },
    { ...P1('hat'), look: async c => { S.shot('hat'); c.moved = true; c.camLock = true; await S.wait(.7); return 'Great-Aunt Ottoline’s hat. I wonder if anybody ever forgot *her*.'; } }, { ...P1('holes'), look: 'Seventy-two pigeonholes. I know every one of them. It isn’t mutual.' }, { ...P1('stove'), look: 'She’s only put out the one cup.' }, P1('scales'),
    { id: 'out', name: 'Out to the square', at: [-5.6, 1.35, .7], r: 1, wide: .7, stand: [-4.6, .5, -1.6], exit: async () => { S.A.play('open'); await S.goto('town3', { spot: 'post' }); } }
  ]
});

/* ---------- what to do next ---------- */
S.FACTS[3] = () => back() ? [] : known().map(k => ({ hair: 'Hair', specs: 'Glasses', scarf: 'Scarf' })[k] + ': ' + S.SCLUE[k]);
S.goals[3] = () => {
  const f = S.is, G = S.G, n = 3 - known().length;
  if (!f('nobody')) return G('who', 'Find somebody who knows you.', 'Mrs Frank writes *everything* down. Start there.', 'The post office. It’s the yellow one. You’ve worked in it for eleven years.');
  if (f('self')) return G('home3', 'Go home.', 'The map button. Bottom left. I should like to see their *faces*.');
  if (f('turned')) {
    if (!f('inrough')) return G('turn', 'Go in by the back of the map.', 'Tap the map. The other way up.');
    if (!f('in')) {
      if (!f('sow')) return G('r1', 'Look for a way through.', 'She’d have had a *door*. She always had a door. I think it’s under something.', 'There’s a good deal of SNOW. There’d be less of it with a letter gone.', 'Take the N out of SNOW.');
      if (!f('sowin')) return !f('snug') ? G('r2', 'Get the Sow away from the door.', 'She says there’s a draught. She’ll go where it’s *warm*.', 'That lake’s got room in it. But it’s SMUG. You wouldn’t want to get into anything smug.', 'You’ve an N going spare. Put it where the M is.') : G('r2b', 'Get the Sow away from the door.', 'Tell her about the lake.');
      return G('r3', 'Get through the door.', 'It’s a THIN door. There’s a perfectly good word on the end of that, with nothing thin about it.', 'Take off the T and the H, and see what’s left.');
    }
    if (!f('metdraft')) return G('r4', 'See who’s in there.', 'Through the red door.\nI’ll be right behind you. *Right* behind you.');
    if (n) return G('refs2_' + n, 'Find out what you look like.', 'You can’t draw what you don’t know. Three true things. The people who’d know are in Margin.', ...need());
    return G('draw3', 'Draw yourself.', 'There’s an easel. You’ve got a pencil. I shall look the other way.', 'Tap the easel, and use it.');
  }
  if (!f('gotdead')) { if (!n) return G('dead2', 'Find a way back on to the map.', 'We’ve got the three true things, but nothing to draw them on. She must have thought of this. She thought of everything. It was *infuriating*.', f('sawdead') ? 'That dead letter’s for nobody in particular. Who do we know who’s nobody in particular?' : 'Is there anything in the post office that nobody’s ever claimed?', f('sawdead') ? 'Ask Mrs Frank for it.' : 'Look at the dead letters. Top right, behind the counter.'); return G('refs_' + n, n === 3 ? 'Get three references.' : n === 2 ? 'Get two more references.' : 'Get one more reference.', ...need()); }
  return G('open3', 'Read the letter.', 'It’s in your satchel. It’s addressed to you. More or less.');
};
const need = () => !S.is('k_hair') ? ['They don’t remember *you*. But they remember the gap where you go. Do what you always do.', S.is('putby') ? 'Ask Mr Crumb for what you always have.' : 'What does Mr Crumb do, first thing in the morning? Ask him.', 'A small brown one. Please.'] : !S.is('k_scarf') ? ['Pip’s waiting for somebody to go first. Now, who could *that* be?', 'It’s chalked on the ground. You do it every morning. I’ve been told.', 'Use the hopscotch.'] : S.is('nine') ? ['It’s nine o’clock. Where are you meant to be?', 'Go into the post office.'] : S.is('wantnine') ? ['Mrs Frank wants it to be nine o’clock. The bell’s stuck.', 'We know somebody who throws things.', 'Ask Pip to hit the big bell.'] : ['Mrs Frank always says something to you at nine o’clock. Ask her about it.', 'Talk to Mrs Frank about nine o’clock.'];
}
