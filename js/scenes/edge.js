'use strict';
/* Chapter four: everybody in the post office, and the last edge of the map. */
{
const S = window.UM, T = THREE, PI = Math.PI, pb = S.scenes.post, P1 = id => pb.hotspots.find(h => h.id === id);
/* a hat on a head */
S.wear = p => { const m = S.prop('hat'); m.position.set(0, .222, -.018); m.rotation.x = -.1; m.scale.setScalar(.95); p.b.head.add(m); p.hat = m; return m; };

/* ---------- the post office ---------- */
const first = async c => {
  S.set('intro'); const h = c.hero, q = c.ppl.quibble, f = c.ppl.frank, H = c.H; c.quibStay = true; h.place(-1.6, 1.3, .5); q.place(-2.7, 1.5, .4); S.shot('wide'); await S.wait(1);
  await S.play('> By a quarter to ten, there was only the post office.\n> Everybody left in Margin was in it. Mrs Frank had given them numbers.'); S.shot('main', 1.2); S.meet('frank'); await S.play('F(easy): Forty-one. Crumb, B. That’s everybody.\nC(worried): I’ve left the oven on.\nP: You haven’t *got* an oven.\nC(easy): …That’ll be why it went quiet.');
  S.meet('quibble'); await S.play('H(worried): It’s right up to the *step*.\nQ(worried): I looked at it through the letterbox. It was looking *back*.'); S.meet('frank'); await S.play('F(cross): It can’t come in here. It hasn’t got a ticket.\nF(worried): …\nF: Vole. What are we going to do?\nH(amazed): You’re asking *me*?\nF(easy): You’re the one who keeps coming back from it.\nH: They’ve gone to the *middle*. “That’s where it all started.” Somebody’s got to go and stop them.\nQ: There isn’t a middle. She never drew one. She’d get right up to it, and then she’d put the kettle on.\nF(easy): …The middle.');
  S.shot('hat', 1); c.camLock = true; f.look = [2, 2.6, -3]; await S.wait(1.1); await S.play('F: Every Tuesday, she came in for one stamp. I said, they’re cheaper by the sheet. She said, “Then I’d have no reason to come in.”\nF(worried): I’ve had eleven years to think about that.\nF(easy): That isn’t a hat. That’s an *undelivered item*.'); H.hat.visible = false; S.set('gothat'); S.A.play('thud'); c.camLock = false; const hat = S.prop('hat'); hat.position.set(3.45, 1.13, -.3); hat.scale.setScalar(.92); c.scene.add(hat); f.pose = 'counter'; S.meet('frank'); await S.play('F: “O. Vole, the Middle.”\nH(amazed): You think she’s *there*?\nF: I think she went for a walk on a Tuesday, and nobody’s filled in the form.\nF(easy): You’re a courier. That’s a delivery. Get a *signature*.'); hat.visible = false; S.give('hat'); c.quibStay = false;
};
const frank = async c => {
  S.meet('frank'); await S.topics([
    { id: 'y1', q: 'What if I can’t find the middle?', run: 'F: It’ll be the bit with nothing round it.\nF(easy): You’ve found forty-one doors every morning for eleven years, in the dark, with dogs. Go and find one more.' },
    { id: 'y2', q: 'Are you frightened?', run: 'F: I’m *open*. That’s what I am. I’m open until half past five.\nF(worried): …Don’t be late.' },
    { id: 'y3', q: 'Has anybody else ever gone there?', run: 'F: Only the post. She’s had eleven years of letters. I put them out on the step, and in the morning they’d gone.\nH: Where?\nF: I didn’t ask. I thought it might *stop*.' }
  ], 'Half past five. Right.');
};
const crumb = async c => {
  S.meet('crumb'); await S.topics([
    { id: 'z1', q: 'How are you getting on?', run: 'C: I brought the last batch. Forty-one rolls. Forty-one people.\nC(worried): I’ve never had it come out *even* before. It isn’t right. There ought to be one over.' },
    { id: 'z2', q: 'What was it like, forgetting?', run: 'C(easy): It wasn’t so bad from the inside. It was everybody’s *faces*.\nC(pleased): Only you kept on asking me things. As if I was still in there.' },
    { id: 'z3', q: 'What do you do when it goes wrong?', run: 'C: Bake it anyway.\nC(easy): I’ve never yet thrown out a loaf for being crooked. The crooked ones go *first*.' }
  ], 'Keep them warm, Mr Crumb.');
};
const pip = async c => {
  S.meet('pip'); await S.topics([
    { id: 'v1', q: 'Have you got anything I could throw?', when: () => !S.has('conker') && !S.is('ow'), run: async c => { const p = c.ppl.pip; await S.play('P(worried): At *what*?\nH: I don’t know yet. Something a long way off.\nP: …\nP(easy): You’d want the forty-sixer.\nH(amazed): That’s your *best* one!\nP: It’s no good taking your *worst* one.'); p.pose = 'give'; S.give('conker'); await S.play('P(worried): You’ve got to bring it back.\nH: I’ll bring it back.\nP: You’ve got to say it *properly*.\nH(pleased): Courier’s honour.'); p.pose = p.rest; } },
    { id: 'v2', q: 'What’s it like, out there?', run: 'P: I threw a button at it.\nP(worried): It didn’t make a *noise*. You ought to get a noise. If you don’t get a noise, there’s nothing there.' },
    { id: 'v3', q: 'Are you scared?', run: 'P: No.\nP(worried): …Barnaby is.\nY: *I’m not!*\nH: Where is he?\nP: He’s in the sack.' }
  ], 'Look after Barnaby.');
};
S.scene('post4', {
  set: 'post', step: 'soft', music: 'edge', amb: { fire: 1 }, walk: pb.walk, block: pb.block, spots: { ...pb.spots, resume: [-1.2, 1.7, .3] }, shots: { ...pb.shots, wide: { p: [-.4, 2.9, 9.6], t: [-.2, 1.7, -1.2], f: 40 }, hat: { p: [1.7, 2.2, 1.6], t: [2, 2.45, -3], f: 26 } },
  setup(c) { c.add('frank', 'frank', { x: 3.55, z: -1.5, ry: -.15, scale: 1.24, y: .4, pose: 'counter', mood: 'worried' }).fixed = true; c.add('crumb', 'crumb', { x: -3.3, z: -.6, ry: .5, scale: 1.16, pose: 'mitts', mood: 'worried' }); c.add('pip', 'pip', { x: .2, z: .5, ry: .3, scale: 1.08, pose: 'idle', mood: 'worried' }); },
  async enter(c) { if (!S.is('intro')) return first(c); },
  quibble: () => S.qtalk([{ id: 'qx1', q: 'Are you all right down there?', run: 'Q(easy): I’m *pocket-sized*. I’m told it’s very convenient.' }, { id: 'qx2', q: 'Why did she never draw the middle?', run: 'Q: I don’t know. She’d get right up to it, with me on the end of the nib, and stop. And she’d say, “*Not yet*.”\nQ(worried): She’d say it to *me*. I never knew why she said it to me.' }]),
  hotspots: [
    { id: 'frank', name: 'Mrs Frank', who: 'frank', dy: 1.45, r: .55, stand: [1.45, -.35], look: 'Mrs Frank. She’s standing up very straight, in case it helps.', talk: frank, items: { hat: 'F: Not to *me*. To *her*.', any: 'F: Haven’t you got a delivery to do?' } },
    { id: 'crumb', name: 'Mr Crumb', who: 'crumb', dy: 1.15, r: .7, stand: [-2.2, .5], pal: [-1.6, 1.7], look: 'Mr Crumb. He’s counting the rolls again. It’s still forty-one.', talk: crumb, items: { any: 'C(worried): I’d only drop it. My hands aren’t what they were this morning.' } },
    { id: 'pip', name: 'Pip', who: 'pip', dy: .8, r: .55, stand: [-.9, 1.1], pal: [-1.9, 1.8], look: 'Pip. Both pockets bulging. She’s ready for *anything*.', talk: pip, items: { conker: 'P(cross): You said you’d bring it back *after*.', any: 'P: What’s it do if you throw it?' } },
    { id: 'sack', name: 'A mail sack', at: [-4.4, .6, 1.5], r: .5, stand: [-3.5, 1.4, -1.5], look: 'Z: Go away. I’m a *parcel*.\nH: Barnaby?\nY: …I’m a parcel called Barnaby.', use: 'I tucked the top in. It said “ta”.' },
    { id: 'hook', name: 'An empty hook', at: [2.0, 2.6, -2.95], r: .34, stand: [1.4, -1.1, PI], look: 'The hook. You can see the shape of the hat on the wall behind it. Eleven years of it.' },
    { ...P1('holes'), look: 'Seventy-two pigeonholes. The streets have gone, but Mrs Frank’s keeping the *spaces*.' }, { ...P1('clock'), look: 'A quarter to ten. It’s ticking as quietly as it can.' }, { ...P1('dead'), look: 'Dead letters. There’ll be a good many more of those, if I don’t get on.' }, { ...P1('stove'), look: 'Forty-one cups. She’s had to use the *eggcups*.' }, { ...P1('scales'), look: 'Mrs Frank weighed everybody as they came in. She said it was procedure. I think she was *checking*.' },
    { id: 'book', name: 'The staff book', at: [2.5, 1.4, -.45], r: .34, wide: 1.3, stand: [1.45, -.35, 1.3], look: async c => { S.shot('book'); c.moved = true; c.camLock = true; await S.wait(.7); return '“F. Frank, Postmistress. H. Vole, Courier.” She’s gone over my name *twice*. In case.'; } },
    { id: 'out', name: 'The front door', at: [-5.6, 1.35, .7], r: 1, wide: .7, stand: [-4.6, .5, -1.6], look: 'White. Right up to the glass. Somebody’s hung the sign round so that it says “Closed” on the *outside*.', use: 'There’s no out to go *to*. I’ll have to go by the map.', items: { conker: 'There’s glass in it.' } }
  ]
});

/* ---------- ROUGH ---------- */
const drop = async (q, up = 1.5) => { q.m.visible = true; await S.tween(.42, k => { q.m.position.y = q.y + up * (1 - k * k); }); S.A.play('thud'); S.cam.shake = .035; };
const tOn = async c => {
  if (S.is('Ton')) return 'It’s got its T.'; const H = c.H, h = c.hero, q = H.word.L[0], w = c.ppl.sow; S.shot('word', 1.8); c.moved = true; c.camLock = true; h.pose = 'reach'; S.take('T'); q.m.position.x = q.x + H.word.L[1].w; await drop(q); h.pose = 'idle'; S.set('Ton'); await S.play('H: TROUGH.'); S.shot('gap', 1.1); S.A.play('melt'); H.trough.visible = true; const y = H.trough.position.y; await S.tween(1.6, k => { H.brush.scale.set(1, Math.max(.01, 1 - k), 1); H.brush.position.y = .05 - k * .3; H.trough.position.y = y - 1.0 * (1 - k); }); H.brush.visible = false; w.face = 'pleased'; S.meet('sow', { still: true }); await S.play('W(amazed): *Ooh.*\nW(pleased): Now you’re *talking*, dear.'); c.conv = null; S.shot('gap'); await S.play('H: It isn’t rough any more.\nQ(cross): No. It’s *lunch*. And there’s still nothing on the far side of it.\nH: It only wants one more letter.'); c.camLock = false;
};
const hOn = async c => {
  if (S.is('Hon')) return 'It’s got its H.'; const H = c.H, h = c.hero, [t, q] = H.word.L, w = c.ppl.sow; S.shot('word', 1.8); c.moved = true; c.camLock = true; h.pose = 'reach';
  if (!S.is('Ton')) { await drop(q); h.pose = 'up'; await S.play('H: HROUGH.\nQ: That’s not a word. That’s somebody clearing their *throat*.\nH: I’ve got it in the wrong order.'); q.m.visible = false; h.pose = 'idle'; c.camLock = false; return; }
  S.take('H'); S.A.play('pop'); const x = t.m.position.x; await S.tween(.35, k => { t.m.position.x = S.lerp(x, t.x, k); }); await drop(q); h.pose = 'idle'; S.set('Hon'); await S.play('H: THROUGH.'); S.shot('gap', 1.1); S.A.play('turn'); H.arch.visible = true; const y = H.arch.position.y, y2 = H.trough.position.y; S.tween(2, (_, k) => { S.cam.shake = .03 * (1 - k); }); await S.tween(2, k => { H.arch.position.y = y - 4.4 * (1 - k); H.trough.position.y = y2 - 1.1 * k; }); H.trough.visible = false; S.A.play('solve'); w.face = 'worried'; S.renav(); S.meet('sow', { still: true }); await S.play('W(worried): …Well. It was nice while it lasted.'); c.conv = null; S.shot(S.two(h, c.ppl.quibble, { f: 36 })); await S.play('H(pleased): We can go *through*!\nQ(worried): Yes. I was rather afraid of that.'); c.camLock = false;
};

/* ---------- everybody else ---------- */
const legend = async c => { S.meet('legend'); await S.topics([
  { id: 'e1', q: 'How far is it to the middle?', run: 'L: The same from everywhere. That’s how you can tell.' },
  { id: 'e2', q: 'What *is* that stuff?', when: () => !S.is('Ton'), run: 'L: Small scribble: *rough ground*. Large scribble: *very* rough ground.\nL(worried): She pressed so hard, just there, that it came out on the other side.' },
  { id: 'e3', q: 'How are you bearing up?', run: 'L(easy): Little house: gone. Little house with a cross on: gone. Little house with a question mark…\nL(worried): …there’s nobody local left to *ask*.\nH: There’s me.\nL(pleased): …Little person with a satchel: *ask her*. I shall write that in.' }
], 'As you were.'); };
const some = async c => { S.meet('something', { still: true }); await S.topics([
  { id: 'g1', q: 'Aren’t you a bit dry?', run: 'S(easy): I brought a puddle.' },
  { id: 'g2', q: 'Are you frightened?', run: 'S(worried): I used to live next door to nothing. You do get used to it.\nS(pleased): You just have to keep saying *is*.' },
  { id: 'g3', q: 'Is it nice, having company?', run: 'S(pleased): I’ve never been in a *crowd*. I keep thinking they must be looking at something behind me.' }
], 'You’re doing very well.'); };
const sun = async c => { S.meet('sun', { still: true }); await S.topics([
  { id: 'h1', q: 'Can you see the middle from up there?', run: async () => { S.set('kettle'); await S.play('U(easy): I can see *everything*.\nU(worried): …There’s nobody in it. There’s just a very small *kettle*.\nH: A *kettle*?\nU(cross): I only look. I don’t *enquire*.'); } },
  { id: 'h2', q: 'How are you getting on with the Moon?', run: 'U(cross): I’ve been asked to *share*.\nM: We’ve met before, dear. In *passing*.\nU: She *hums*.' }
], 'I’ll leave you to shine.'); };
const moon = async c => { S.meet('moon', { still: true }); await S.topics([
  { id: 'i1', q: 'How’s the show?', run: 'M: Two houses a day, dear, and nobody left in the stalls. I’ve played worse. I’ve played the *Arctic*.' },
  { id: 'i2', q: 'What’s on your far side?', run: 'M(pleased): I’ve only ever told Ottoline. If you find her, you may ask.' }
], 'Break a leg.'); };
const sow = async c => { S.meet('sow', { still: true }); await S.topics([
  { id: 'j1', q: 'How did you get here?', run: 'W: Round the edge, dear. There was a draught.' },
  { id: 'j2', q: 'How’s the lake?', run: 'W(pleased): He’s got a *lady duck*. He’s insufferable.' },
  { id: 'j3', q: 'Did you see which way they went?', run: 'W: Your white one? Straight in, with their eyes shut.\nW(worried): I said, “Mind how you go.” They said, “*Yes. That’s what I’m doing.*”' }
], 'Mind the draught.'); };
const LET = ['H: OUGH.\nQ: Four letters, and you can say it nine different ways. I’ve got a cousin who lives in one.', 'H: RUGH.\nQ: That’s what Barnaby says when you wash him.', 'H: ROGH.\nQ: Now it’s rough *and* it’s got something in its teeth.', 'H: ROUH.\nQ: It’s run out of breath.', 'H: ROUG.\nQ: That’s what you put on your cheeks when you’ve run out of E.'];
S.scene('edge', {
  set: 'edge', inside: true, step: 'soft', music: 'edge', amb: { air: .9 }, walk: () => [[-8.4, .9, 8.4, 4.6], ...(S.is('Hon') ? [[6.3, -2.4, 7.4, .9]] : [])], block: [[-.9, 1.0, .5]],
  spots: { start: [-3.4, 3.4, .2], resume: [-2.4, 3.0, .2], gap: [6.7, 1.2, 0] },
  shots: { main: { p: [0, 3.0, 12.4], t: [0, 1.75, -1], f: 36, track: [-4.6, 4.8, .92] }, wide: { p: [-2.0, 6.2, 17.5], t: [-1.4, 1.2, -3], f: 42 }, word: { p: [2.3, 2.3, 8.2], t: [2.5, 1.15, -.6], f: 38 }, gap: { p: [5.0, 2.4, 8.6], t: [5.6, 1.35, -1], f: 40 }, cart: { p: [-4.2, 1.9, 3.2], t: [-4.3, .85, -1.2], f: 28 } },
  close: { something: { p: [-7.6, 2.5, 4.4], t: [-7.9, 1.7, -2.6], f: 34 }, sun: { p: [-2.9, 2.6, 3.4], t: [-2.6, 2.7, -3.4], f: 32 }, moon: { p: [-1.1, 2.0, 3.0], t: [-1.0, 1.2, -2.6], f: 34 }, sow: { p: [-1.6, 1.6, 4.2], t: [-1.2, .75, .1], f: 34 } },
  setup(c) {
    const y = c.H.floor; c.put('legend', S.legend(), { x: -5.9, z: .3, ry: .3, mood: 'worried' }); c.put('something', S.something(), { x: -8.1, z: -2.9, ry: .35, y: .1 }).g.scale.setScalar(.92); const s = c.put('sun', S.sun(), { x: -2.7, z: -3.6, y: 2.75 }); s.g.scale.setScalar(.36); const m = c.put('moon', S.moon({ up: true }), { x: -.7, z: -2.7, scale: .92 }); m.lit = true; const w = c.put('sow', S.sow(), { x: -.95, z: .15, ry: .15 }); w.low = 1; w.g.scale.setScalar(1.05); c.bites = c.H.bites;
  },
  async enter(c, o) {
    if (S.is('inedge')) return; S.set('inedge'); S.shot('wide'); await S.wait(1.1); await S.play('H(amazed): Is that all there *is*?\nQ(worried): That’s the last sheet. That’s *everybody*.'); S.shot('main', 1.2); await S.wait(.7); S.meet('legend', { still: true }); await S.play('L(worried): Form a line, please! Symbols to the left! Weather to the right!\nL(amazed): …Oh! It’s *you*! Thank goodness. I’ve got a village in a *wheelbarrow*.\nH: Which way’s the middle?\nL: Straight on. Past the rough ground.\nL(worried): Only, nobody gets past the rough ground. It’s ever so *rough*.');
  },
  quibble: () => S.qtalk([{ id: 'qe1', q: 'How do we get past that?', when: () => !S.is('Hon'), run: 'Q: Everything in here is what it says it is. It says ROUGH.\nQ: You’ve been carrying two letters about since that thin door. I’m only *mentioning* it.' }, { id: 'qe2', q: 'Do you want to go back?', run: 'Q: To what?\nQ(easy): …No. I’d only be sitting there, being *correct*.' }]),
  hotspots: [
    { id: 'word', name: () => S.is('Hon') ? 'THROUGH' : S.is('Ton') ? 'TROUGH' : 'ROUGH', at: () => { const p = S.letterAt(S.cur.H.word.L[4], .55); return p; }, r: .62, wide: 2.9, stand: [2.4, 1.6], pal: [1.0, 2.2], look: () => S.is('Hon') ? 'THROUGH. It doesn’t rhyme with itself any more, but it *works*.' : S.is('Ton') ? 'TROUGH. The Sow’s very taken with it.' : 'ROUGH. The writing’s so hard that it’s torn the grass.', use: async c => { if (S.is('Ton')) return S.is('Hon') ? 'It’s got every letter it wants.' : 'It wants one *more*, not one less.'; const n = (S.val('rgh') || 0) % 5; S.set('rgh', n + 1); return S.tryOff('word', n + 2, 'word', LET[n])(c); }, items: { T: tOn, H: hOn, L: 'LROUGH. That’s Welsh, I think.', M: 'MROUGH. That’s rough with its mouth full.', any: 'It’s letters it wants.' } },
    { id: 'brush', name: 'Rough ground', at: [5.6, 1.3, -2], r: 1.1, wide: 2, stand: [6.0, 1.3, PI], when: () => !S.is('Ton'), look: 'It’s all *scribble*. Great loops of it, with thorns on.', use: 'It got hold of my sleeve, and it *kept* it. I had to ask for it back.', items: { pencil: 'It’s got quite enough pencil in it already.' } },
    { id: 'trough', name: 'A trough', at: [6.9, .8, -.9], r: .5, wide: 2.6, stand: [6.4, 1.1, PI], when: () => S.is('Ton') && !S.is('Hon'), look: 'A trough. It’s full. And right behind it, there’s nothing at all.', use: 'I’m not climbing in *that*. I’ve only got the one coat.' },
    { id: 'gap', name: 'Through', at: [6.9, 1.4, -2.0], r: 1.2, wide: .7, stand: [6.85, -1.4, PI], when: () => S.is('Hon'), exit: async () => { S.A.play('cross'); await S.goto('middle', { spot: 'start' }); } },
    { id: 'legend', name: 'The Legend', who: 'legend', dy: 1.4, r: .75, wide: .7, stand: [-4.7, 1.3], pal: [-3.6, 1.9], look: 'The Legend. He’s been crossing himself off, item by item.', talk: legend, items: { any: 'L: Is there a *symbol* for that?' } },
    { id: 'something', name: 'Something', who: 'something', dy: 1.9, r: .9, wide: .8, stand: [-7.2, 1.0], pal: [-6.0, 1.8], look: 'Something. Out of the sea, and being very brave about it.', talk: some, items: { any: 'S: Is that for *me*? Oh, no. You’ll need it.' } },
    { id: 'sun', name: 'The Sun', who: 'sun', dy: 0, r: .85, stand: [-2.8, 1.0], pal: [-4.0, 1.8], look: 'The Sun’s come down. It’s smaller, close to. I don’t think I’ll mention it.', talk: sun, items: { any: 'U: I should only *fade* it.' } },
    { id: 'moon', name: 'The Moon', who: 'moon', dy: .95, r: .8, wide: .8, stand: [.5, 1.2], pal: [1.6, 2.0], look: 'The Moon, waiting in the wings. There aren’t any wings.', talk: moon, items: { any: 'M: Leave it at the stage door, dear.' } },
    { id: 'sow', name: 'The Sow', who: 'sow', dy: .5, r: .5, wide: 2, stand: [-1.9, 1.5], pal: [-3.0, 2.2], look: 'The Sow. She’s brought her own draught.', talk: sow, items: { any: 'W: Can I eat it?\nH: No.\nW: You always say that, dear.' } },
    { id: 'cart', name: 'A village in a wheelbarrow', at: [-4.35, 1.1, -1.05], r: .5, wide: 1.5, stand: [-4.2, 1.0, PI], look: async c => { S.shot('cart'); c.moved = true; c.camLock = true; await S.wait(.7); return '“Pop. 9.” They’re still arguing about parking.'; } },
    { id: 'post', name: 'A finger-post', at: [-8.2, 1.9, -.3], r: .55, stand: [-7.8, 1.1, PI], look: 'MARGIN one way. THE SEA the other. It’s got both arms up. It looks like somebody giving *in*.' },
    { id: 'trunk', name: 'Somebody’s luggage', at: [-6.9, .7, -1.3], r: .42, wide: 1.4, stand: [-6.7, .95, PI], look: 'One trunk, one suitcase and one standard lamp. You never know what you’ll need, at the end of the world.' }
  ]
});
}
