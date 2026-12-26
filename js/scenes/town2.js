'use strict';
/* Chapter two in Margin: half past ten at night, in broad daylight; and what to do next. */
{
const S = window.UM, PI = Math.PI, T1 = id => S.scenes.town.hotspots.find(h => h.id === id), dark = () => S.is('night');
S.pick1 = T1;
const crumb = async c => {
  S.meet('crumb'); if (!S.is('metcrumb2')) { S.set('metcrumb2'); await S.play('C(worried): It keeps being *morning*. I’ve baked the rolls three times. I’ve got four hundred, and nobody’s had supper.'); }
  await S.topics([
    { id: 'd1', q: 'Could I have a bun?', when: () => !S.has('bun') && !S.is('fed'), run: async c => { await S.play('C(pleased): A small brown one?\nH: How did you know?\nC: It’s what you have. Every morning. You say, “A small brown one, please, Mr Crumb,” and then you drop your glove.'); c.ppl.crumb.pose = 'give'; await S.wait(.4); S.give('bun'); await S.play('H(worried): I *don’t* drop my…\nH: …Oh.'); c.ppl.crumb.pose = 'mitts'; } },
    { id: 'd2', q: 'What’s it like at four in the morning?', when: () => !S.is('n_owl'), run: async () => { await S.play('C(easy): Quiet. Cold. There’s only me and the owl.\nH: What owl?\nC(pleased): Sits on my chimney. Every night, on the dot of four, bold as brass, and tells me what it thinks of my *whistling*.\nQ: On the chimney. Not the roof? Not the lamp?\nC: The *chimney*. It likes the warm.'); S.set('n_owl'); S.toast('You know where the owl sits'); } },
    { id: 'd3', q: 'You ought to go to bed.', run: 'C(worried): I did. I drew the curtains, and I lay down, and I heard the *sun*.\nH: You can’t hear the sun.\nC: You can if it won’t stop.' }
  ], 'Try counting rolls.');
};
const pip = async c => {
  S.meet('pip'); if (!S.is('metpip2')) { S.set('metpip2'); await S.play('P(pleased): It’s been bedtime for *hours*, and nobody can prove it!'); }
  await S.topics([
    { id: 'e1', q: 'What’s your favourite star?', when: () => !S.is('n_star'), run: async () => { await S.play('P: The one that doesn’t move. All the others go round and round, and it just *stops* there. Right on top of the bell.\nQ: Exactly over it?\nP: Like it’s been *stuck on*. You can see it from my window.\nH: You’re meant to be asleep.\nP(worried): …My brother told me about it.'); S.set('n_star'); S.toast('You know where the star goes'); } },
    { id: 'e2', q: 'What’s going to happen if it never gets dark?', run: 'P: No bed. No bath. No *school*, because it’s never tomorrow.\nP(worried): …It’s never going to be my birthday, is it?' },
    { id: 'e3', q: 'Isn’t Barnaby tired?', run: 'P: He fell asleep in his soup. I’m allowed his pudding till he wakes up.' },
    { id: 'e4', q: 'Have you seen anybody tall?', run: 'P: There was somebody on the post-office roof, looking at the sky with one eye shut. Like *that*.\nP: Then they licked a cloth.' }
  ], 'Go to bed, Pip.');
};
const base = S.scenes.town;
S.scene('town2', {
  set: 'town2', music: () => dark() ? 'night' : 'town', amb: { air: 1, birds: .5 }, walk: base.walk, block: base.block, spots: base.spots,
  shots: { ...base.shots, owl: { p: [4.6, 4.2, 4.6], t: [8.0, 7.35, -2.45], f: 30 }, nightwide: { p: [-1.0, 1.9, 12.6], t: [-.4, 5.2, -6], f: 50 }, sitting: { p: [-3.4, 1.35, 6.4], t: [-2.9, .95, 2.3], f: 34 }, up: { p: [-2.7, 1.3, 7.0], t: [-1.0, 7.4, -12], f: 42 } },
  setup(c) {
    const n = dark(); c.add('crumb', 'crumb', { x: 3.4, z: 1.7, ry: -.2, scale: 1.16, pose: n ? 'nod' : 'mitts', mood: 'worried' }); if (n) c.ppl.crumb.shut = true;
    if (n) { const p = c.add('pip', 'pip', { x: -4.05, z: 2.5, ry: .55, scale: 1.08, pose: 'doze' }); p.shut = true; p.fixed = true; p.pos.y = -.04; } else c.add('pip', 'pip', { x: -.35, z: 2.45, ry: .9, scale: 1.08, pose: 'cheer', mood: 'pleased' });
    if (n) c.put('moon', S.moon({ up: true }), { x: 13.4, z: -40, y: 17.4, scale: 3.4 }); c.H.can.visible = true;
  },
  async enter(c, o) {
    if (dark() && !S.is('done')) return finale(c); if (S.is('intro')) return; S.set('intro'); const h = c.hero, q = c.ppl.quibble; c.quibStay = true; h.place(-6.8, 4.2, 1.4); q.place(-5.4, 4.4, .6); S.shot('wide'); S.shot('wide2', .14); await S.wait(1.2);
    await S.play('> It was half past ten at night.\n> Nobody had told the sky.'); S.shot('main', 1.4); q.go(-2.4, 3.7); await S.walk('hattie', -1.3, 3.3); h.turn(.5); S.meet('pip'); c.ppl.pip.look = h; await S.play('H(worried): Pip! It’s half past *ten*!\nP(pleased): I know! It’s been the same day since *yesterday*!\nC(worried): Is it four o’clock yet? I daren’t lie down. I might miss it.'); S.meet('quibble'); await S.play('H: Quibble. When did we last have a night?\nQ: Night before last. Dark. Bit of drizzle. Perfectly adequate.\nH: And where is it *now*?\nQ(worried): Off the map, I should think. She wrote it down, you know. *NIGHT*, out past the sea. So as not to lose it.\nH(amazed): Somebody’s rubbed out the *night*?\nQ(cross): Somebody’s rubbed out the *word*. It comes to the same thing.');
    await S.wait(.4); await S.play('H: Then we’ll put it back. A name, and three true things.\nQ: An owl, a star and a moon. That’s what there is in a night. But *which* owl, and *where*?\nH(worried): …\nH: Quibble, you sit down a minute. I’ll ask.\nQ(cross): I’m not *tired*. Ink doesn’t tire. It *dries*.'); c.quibStay = false; c.moved = true;
  },
  quibble: () => S.qtalk([{ id: 'qn1', q: 'What are we looking for?', when: () => know().length < 3, run: 'Q: Three true things about the night. Where the *owl* sits. Where the *star* goes. What shape the *moon* was.\nQ: You want people who are up when they shouldn’t be, or people who *write things down*.' }, { id: 'qn2', q: 'What do you do at night?', run: 'Q: I sit in the dark and nobody can see me. It’s the nearest I get to a bath.' }, { id: 'qn3', q: 'Is Vole a good name?', run: 'Q: Four letters. All useful. It’s an *anagram*, you know.\nH: What of?\nQ(cross): …Nothing. It isn’t important. Look, is that a *cloud*?' }]),
  hotspots: [
    { id: 'crumb', name: 'Mr Crumb', who: 'crumb', dy: 1.15, r: .7, stand: [2.1, 2.3], pal: [1.1, 3.7], look: 'Mr Crumb. He’s got four hundred rolls and nobody to give them to.', talk: crumb, items: { notice: 'C(worried): “Overdue”? Is that *me*? I’ve only been awake since Tuesday.', bun: 'It was his to begin with.', any: 'He’s too tired to know what to do with it.' } },
    { id: 'pip', name: 'Pip', who: 'pip', dy: .8, r: .55, stand: [-1.35, 3.0], pal: [-2.4, 3.8], look: 'Pip. Wide awake, and proud of it. Both shoes on.', talk: pip, items: { bun: 'P: I’ve had nine.', any: 'No. I’d never see it again.' } },
    { id: 'post', name: 'Post office', at: [-5.95, 1.25, .75], r: .95, wide: .7, stand: [-5.5, 1.9, -2.7], exit: async () => { S.A.play('open'); await S.goto('post2', { spot: 'door' }); } },
    { id: 'skyup', name: 'The sky', at: [2.6, 7.6, -12], r: 1.0, wide: 2.2, stand: null, look: ['Blue. At this time of night. It ought to be ashamed.', 'No stars. No moon. It’s just carrying on as if nobody had anywhere to be.'] },
    { ...T1('bell'), look: 'The big bell’s just rung half past ten. It sounded embarrassed.' }, { ...T1('shop'), when: undefined, look: 'The Bakery. Every window’s full of rolls.' }, { ...T1('chalk'), look: 'Pip’s hopscotch. It goes all the way to nine, now that there’s somewhere for it to go.', use: 'One, two… No. Somebody will *see*.' }, { ...T1('pot'), look: 'The geraniums are drooping. They want their beauty sleep.', items: undefined }, { ...T1('boxes'), look: 'Tomorrow’s parcels. If there is one.' }, T1('steps'),
    { id: 'can', name: 'Watering can', at: [-4.95, .25, 1.75], r: .34, stand: [-4.5, 2.3], look: 'Mrs Frank’s watering can. I brought it straight back. *Eventually*.' }
  ]
});
const know = () => ['owl', 'star', 'moon'].filter(k => S.is('n_' + k));

/* ---------- the end of the chapter ---------- */
const finale = async c => {
  const h = c.hero, q = c.ppl.quibble; c.quibStay = true; h.place(-2.9, 2.05, .25, .0); h.pose = 'sit'; h.pos.y = -.22; q.place(-1.95, 2.35, -.1); S.shot('nightwide'); c.camLock = true; c.moved = true; await S.wait(1); await S.caption('And then it was half past eleven, and it was dark, and everybody in Margin remembered at once how tired they were.', 4.4, true); S.shot('up', .4); await S.wait(1.6); S.shot('sitting', 1); q.look = h; h.look = q; await S.wait(1.2);
  await S.play('H(easy): There’s my star. Right over the bell. It’s got a wobble in it.\nQ: It’s the only one up there that has. You’ll always know which is yours.\nH(pleased): …\nH(worried): Quibble? You *are* smaller.\nQ: It’s the light.\nH: There isn’t any light.\nQ(worried): …Then it’s the dark.'); await S.wait(.5); await S.play('H: It was the bakery, wasn’t it? Every time you draw something, there’s less of you.\nQ(cross): I had a *very big* lunch before the bakery.\nQ(easy): …You could have let me do the night. I’d have done it *properly*.\nH: I know you would. That’s why I didn’t.'); await S.wait(.4); S.A.play('hoot'); S.shot('owl', 0); await S.wait(1.3); S.NAMES.owl = ['The Owl', '#a8744a', '#fff']; await S.say('owl', 'Who.'); S.shot('sitting', 0); await S.wait(.5); await S.play('Q(cross): *Whom*.\nH(pleased): Go to sleep, Quibble.'); await S.wait(.5); await S.goto('post2', { sting: true, stay: true, keep: true });
};

/* ---------- what to do next ---------- */
S.FACTS[2] = () => S.is('sketched') ? [] : know().map(k => ({ owl: 'Owl', star: 'Star', moon: 'Moon' })[k] + ': ' + S.NCLUE[k]);
S.goals[2] = () => {
  const f = S.is, G = S.G, have = k => S.has(k);
  if (!f('inshore')) return G('sea', 'Find out what’s happened to the night.', 'It was written down, out past the sea. Third sheet.', 'Tap the round map button, bottom left, and step in.');
  if (!f('boat')) {
    if (!f('each')) return G('boat1', 'Get across the sea.', 'There’s no boat. But there’s a GOAT, and that’s *very nearly* the same word.', 'A boat starts with a B. So does something else on that beach. In very large letters.', 'Pull the B off BEACH.');
    if (!f('fed')) return G('boat2', 'Turn the GOAT into a BOAT.', 'It’s leaning on the letter you want to change. It won’t budge for *conversation*.', 'It said “lunch”. Who’s got four hundred of something to eat?', have('bun') ? 'Give the Goat that bun.' : 'Ask Mr Crumb for a bun, back in Margin.');
    return f('oat') ? G('boat4', 'Do something about the oat.', 'It’s got nothing on the front. We’ve got a B. I leave the rest to you.') : G('boat3', 'Turn the GOAT into a BOAT.', 'Nobody’s leaning on that G any more. Have it off.', 'Pull off the G, and be quick with the B.');
  }
  if (!f('sail')) return G('sail1', 'Find a sail for the boat.', 'Look at what’s written on that beach. One of those words has got a sail in it already.', 'S, N, A, I, L. There’s a letter too many. But ask it nicely.', f('snailok') ? 'Pull the N off SNAIL.' : 'Talk to the Snail. Ask what it’d *like* to be.');
  if (!f('sailed')) return G('sail2', 'Put the sail on the boat.', f('gotsail') ? 'It’s in your satchel. The mast’s on the boat. Introduce them.' : 'It’s on the rock where the Snail was. Pick it up first.');
  if (!f('atisle')) return G('go', 'Sail to the island.', 'Climb aboard. Tap the boat, and use it.');
  if (f('night')) return G('home2', 'Go home, while it’s dark.', 'The map button. Bottom left.');
  if (f('sketched')) return have('inkb') ? G('ink3', 'Ink in the night.', 'You’ve got a bucket of ink. There’s the sky.', 'Use the ink on the sky.') : !f('ink') ? G('ink1', 'Find enough ink for a whole night.', 'That word on the sink. It’s got ink *in* it. If you see what I mean.', 'Take the S off SINK.') : have('bucket') ? G('ink2', 'Find enough ink for a whole night.', 'There’s a sinkful. You’ve got a bucket.', 'Use the bucket on the sink.') : G('ink4', 'Find something to carry the ink in.', 'Something without a hole in it. There was *one*, on the beach.', 'The boat will take you back. There’s one good bucket, now there’s only one of everything.');
  if (!f('N')) return f('Loff') ? (have('N') ? G('n2', 'Give the island its name back.', 'It wants an N on the front. You’ve got one. It was a snail’s.') : G('n3', 'Find a letter N.', 'There was one on the beach, holding somebody up.')) : G('n1', 'Give the island its name back.', 'It ought to say NIGHT. There’s an L where the N should be. It’s very neat, and I don’t care for it.', 'Take the L off LIGHT, and put the N there.');
  const miss = ['owl', 'star', 'moon'].filter(k => !f('n_' + k)); if (miss.length) return G('know_' + miss.join(''), miss.length === 1 ? 'Find out one more true thing about the night.' : miss.length === 2 ? 'Find out two more true things about the night.' : 'Find out three true things about the night.', ...({ owl: ['The *owl*. Who’s up at four in the morning? Every morning?', 'Ask Mr Crumb what it’s like at four.'], star: ['The *star*. Ask somebody who’s supposed to be asleep.', 'Pip’s got a favourite.'], moon: ['The *moon*. It’ll be written down. It always is. In a sort of *almanac*.', 'There’s one on Mrs Frank’s counter.'] }[miss[0]]));
  if (!f('called')) return have('notice') ? G('call2', 'Get the Moon to go back up.', 'He wants something official, in writing. What’s that in your satchel?', 'Give him the notice.') : G('call1', 'Get the Moon to go back up.', 'He won’t go on unless he’s *called*. In writing. From somebody who’s missed him.', 'Who do we know who’s official, and writes things? Tell Mrs Frank there isn’t any night.');
  if (!f('glow')) return G('low', 'Cheer up the Moon.', 'He’s feeling LOW. It says so. It’s right *there*.', have('G') ? 'What do you get if you put a G in front of LOW?' : 'It wants a G on the front. There was one with a goat on it.');
  return G('draw2', 'Draw the night.', 'The name’s right, and you’ve got three true things. There’s your sky. It’s the big white one.', 'Tap the blank sky, over the island, and use it.');
};

/* ---------- the post office, in its slippers ---------- */
const frank = async c => {
  S.meet('frank'); await S.topics([
    { id: 'v1', q: 'There isn’t any night, Mrs Frank.', when: () => !S.is('gotnotice'), run: async c => { await S.play('F: I had noticed. One night, due at nine o’clock. Not delivered.\nF(cross): I’ve made out a *form*.'); S.A.play('unfold'); S.set('gotnotice'); S.give('notice'); await S.play('H: “Overdue: one night. To be collected, or explained.”\nF: If you come across whoever’s responsible, you may serve it on them.\nF(easy): *Politely*. We’re the post, not the police.'); } },
    { id: 'v2', q: 'Haven’t you been to bed?', run: 'F: The post office shuts when it gets dark.\nH: But it *hasn’t* got…\nF: I can see that, Vole.' },
    { id: 'v3', q: 'Has anybody been asking about maps?', run: 'F(worried): There was somebody at the window. Tall. I couldn’t make them out properly. It was like trying to read something in pencil with the sun on it.\nF: They were looking at the pigeonholes. They were *counting*.' },
    { id: 'v4', q: 'May I look in the almanac?', when: () => !S.is('n_moon'), run: 'F: It’s on the counter. It’s for looking *in*. That’s why I got one with pages.' }
  ], 'Good night, Mrs Frank. If I can find it.');
};
const P1 = id => S.scenes.post.hotspots.find(h => h.id === id), pb = S.scenes.post;
S.scene('post2', {
  set: 'post', step: 'soft', music: () => dark() ? 'end' : 'post', amb: { fire: 1 }, walk: pb.walk, block: pb.block, spots: pb.spots, shots: { ...pb.shots, sting: { p: [.2, 2.2, 3.4], t: [.6, 1.7, -2.4], f: 38 }, sting2: { p: [1.0, 1.5, -.6], t: [1.0, 1.12, -2.6], f: 30 }, name: { p: [1.0, 1.6, .4], t: [1.0, 1.15, -2.6], f: 26 } },
  setup(c, o) { if (dark()) { c.H.night = .92; c.H.dark = '#5b66a6'; } else c.add('frank', 'frank', { x: 3.55, z: -1.5, ry: -.15, scale: 1.24, y: .4, pose: 'counter', mood: 'easy' }).fixed = true; },
  async enter(c, o) { if (o.sting) return sting(c); },
  quibble: () => S.qtalk(),
  hotspots: [
    { id: 'frank', name: 'Mrs Frank', who: 'frank', dy: 1.45, r: .55, stand: [1.45, -.35], look: 'Mrs Frank. She’s got her nightcap on under her hat. You can just see the bobble.', talk: frank, items: { bun: 'F: Not over the *stamps*.', notice: 'F: Not on *me*, girl.', any: 'F: Not without a stamp on it.' } },
    { id: 'book', name: 'The almanac', at: [2.5, 1.4, -.45], r: .34, wide: 1.3, stand: [1.45, -.35, 1.3], look: async c => { S.shot('book'); c.moved = true; c.camLock = true; await S.wait(.7); await S.play('H: “Tuesday. High tide at ten. Mild. Moon: *like a letter C.*”\nH: And she’s written underneath: “*Not a D. A D is when it’s nearly done.*”'); if (!S.is('n_moon')) { S.set('n_moon'); S.toast('You know what shape the moon was'); } } },
    { id: 'mine', name: 'My pigeonhole', at: [1.0, 1.2, -2.6], r: .26, wide: 1.2, stand: [1.0, -1.1, PI], look: async c => { S.shot('name'); c.moved = true; c.camLock = true; await S.wait(.7); return 'H. VOLE. Last one on the bottom row. There’s never anything in it. People don’t write to the *post*.'; } },
    P1('hat'), { ...P1('holes'), look: 'Seventy-two pigeonholes. They look strange with the sun on them at this time of night.' }, { ...P1('clock'), look: 'Half past ten. It’s doing its best.' }, P1('dead'), { ...P1('stove'), look: 'Mrs Frank’s kettle. She’s made cocoa. She’s made it four times.' }, P1('scales'),
    { id: 'out', name: 'Out to the square', at: [-5.6, 1.35, .7], r: 1, wide: .7, stand: [-4.6, .5, -1.6], exit: async () => { S.A.play('open'); await S.goto('town2', { spot: 'post' }); } }
  ]
});
const sting = async c => {
  const h = c.hero, q = c.ppl.quibble; h.g.visible = false; if (q) q.g.visible = false; c.quibStay = true; const d = c.add('draft', 'draft', { x: -4.2, z: .3, ry: 1.2, scale: 1.12 }); S.shot('sting'); S.fade(0, 1.6); await S.wait(1.4); const w = S.walk('draft', .55, -1.35); await S.caption('In the sorting room, in the dark, somebody in a wide hat was looking for mistakes.', 3.6, true); await w; d.turn(PI - .5); await S.wait(.8); S.shot('sting2', .7); await S.wait(1.4); S.A.play('rub'); d.pose = 'rub'; const b = [1.0, 1.12, -2.55, -2]; c.bites = [b]; c.H.soft = .6; S.tween(4, (_, k) => { b[3] = -2 + 2.6 * k; }); S.wait(1.1).then(() => S.A.play('rub')); S.wait(2.2).then(() => S.A.play('rub')); await S.wait(2.4); await S.caption('They had found one. It was the last name on the bottom row.', 3.6, true); S.A.play('sting'); await S.wait(1.2); await S.fade(1, 1.4); await S.theEnd();
};
}
