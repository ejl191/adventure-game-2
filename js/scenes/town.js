'use strict';
/* Margin: the square outside the post office, with a bite out of the right-hand side. */
{
const S = window.UM, L = 'letter';
S.CLUE = { chimney: 'Pip says it leaned away from the big bell.', door: 'Upside-down door, says the round book.', sign: 'Mr Crumb’s hands twisted it out of string.' };
S.FACTS[1] = () => S.is('drawn') || !S.is('need3') ? [] : ['chimney', 'door', 'sign'].filter(k => S.is('k_' + k)).map(k => ({ chimney: 'Chimney', door: 'Door', sign: 'Sign' })[k] + ': ' + S.CLUE[k]);

const crumb = async c => {
  S.meet('crumb'); if (!S.is('metcrumb')) { S.set('metcrumb'); await S.play('C(worried): Morning. You don’t happen to know what I’m *for*, do you?\nH: You’re Mr Crumb. You’re the baker.\nC(pleased): Baker. That’s a nice word. What does one do?\nH: You get up at four o’clock and bake the bread.\nC(worried): At *four*?\nC: No. No, I think I’d remember that.\nC: Only I’ve got these on, you see. Either I handle hot things, or I’ve lost a fight with a mattress.'); }
  await S.topics([
    { id: 'c1', q: 'What happened to your shop?', run: 'C: Was there a shop? I came out to look at the weather.\nC: And when I turned round to go back in, there wasn’t any *in*.' },
    { id: 'c2', q: 'What do you remember?', run: 'C(easy): Being warm. Being dusty.\nC: And somebody asking for “a small brown one”. I’d dearly like to know what they meant.' },
    { id: 'c3', q: 'What hung over your door?', when: () => S.is('need3') && !S.is('k_sign'), run: 'C: Something did. It creaked.\nC(worried): I can’t see it. But look at my hands. They keep going. Over, under…\nH: Over and under *what*?\nC: They won’t say. I think they want something to do it *with*.' },
    { id: 'c4', q: 'What were your hands doing?', when: () => S.is('k_sign'), run: 'C(pleased): A twisty thing with three holes and salt on. I don’t know what it’s called, but I’m extremely proud of it.' }
  ], 'Stay there, Mr Crumb.');
};
const twist = async c => {
  if (S.is('k_sign')) return 'He’s done it once. It was perfect. Leave it there.'; if (!S.is('need3')) { S.meet('crumb'); return 'C: String? That’s kind. I’ll… no. My hands don’t know what we’re making. Do you?\nH: Not yet.'; }
  S.meet('crumb'); const p = c.ppl.crumb; await S.play('H: Mr Crumb. Hold this. Don’t think about it.\nC: Hold what? Oh. *Oh.*'); p.pose = p.rest = 'twist'; S.shot(S.one(p, { d: 3 })); c.camLock = true; S.A.play('rustle'); await S.wait(1.6); await S.play('C(amazed): Over. Under. Over again. Cross the arms, and tuck in the ends…'); S.A.play('solve'); const m = S.prop('pretzel'); p.hold('pretzel', m, [.16, -.1, .22]); p.pose = p.rest = 'mitts'; await S.wait(.6);
  S.set('k_sign'); c.camLock = false; await S.play('C(pleased): There! That’s what hung over the door. Big as a cartwheel, and it creaked.\nH: It’s a pretzel.\nC: It’s *beautiful*.\nH(pleased): Keep the string, Mr Crumb.'); S.take('string'); S.toast('You know what the sign was');
};
const pip = async c => {
  S.meet('pip'); if (!S.is('metpip')) { S.set('metpip'); await S.play('P(pleased): Eleven.\nH: Eleven what?\nP: Things I’ve thrown in. Nothing comes back. Not even a *noise*.\nP: It’s *brilliant*.'); }
  await S.topics([
    { id: 'p1', q: 'What have you thrown in?', run: 'P: Stones, mostly. A turnip. My shoe. Barnaby’s shoe. Barnaby’s other shoe.\nH: Who’s Barnaby?\nP: My brother. He’s at home, looking for his shoes.' },
    { id: 'p2', q: 'When did it start?', run: 'P: Breakfast. I was going to throw a conker at the bakery chimney. I pulled my arm back, and there wasn’t a *chimney*.\nH(amazed): You remember the bakery?\nP: I remember the chimney. I’ve been throwing things at it for two years.' },
    { id: 'p3', q: 'What was the chimney like?', when: () => S.state.asked.p2, run: async () => { await S.play('P: Crooked. It leaned right over, *away* from the big bell. Like it had its fingers in its ears.\nP: You had to aim off a bit.'); if (!S.is('k_chimney')) { S.set('k_chimney'); if (S.is('need3')) S.toast('You know which way the chimney leaned'); } } },
    { id: 'p4', q: 'Aren’t you scared of it?', run: 'P: No.\nP(worried): …It’s bigger than it was at breakfast.' },
    { id: 'p5', q: 'What do you think of Quibble?', when: () => S.is('quibble'), run: 'P(pleased): Can I throw him in?\nQ(cross): You may *not*.' }
  ], 'Don’t get any closer.');
};

/* ---------- the parcel, the case, and what was in it ---------- */
S.openParcel = async c => {
  if (c.def.inside) return 'Not in here. It might get out.'; S.A.play('unfold'); c.hero.pose = 'map'; const m = S.prop('parcel'); c.hero.hold('parcel', m, [-.2, -.05, .1]); await S.wait(.8); S.take('parcel'); S.give('tube', true); S.give('string', true); c.hero.let('parcel'); S.set('opened'); S.A.play('get'); S.toast('A map case, and some good string', 'tube');
  await S.play('H: Brown paper, string, and a map case. No note.\nH: “O.V.” Ottoline Vole. She always did think a label was enough.');
};
S.openTube = async c => {
  if (!S.is('tubetried')) { S.set('tubetried'); c.hero.pose = 'map'; const m = S.prop('tube'); c.hero.hold('tube', m, [-.2, -.05, .1]); await S.wait(.7); await S.play('H: It’s stuck. There’s ink all round the cap, dried as hard as a biscuit.'); S.A.play('knock'); await S.wait(.9); await S.play('H(amazed): …\nH: Something *knocked*.'); c.hero.let('tube'); return 'H(worried): Dried ink. It wants something wet.'; }
  S.A.play('knock'); await S.wait(.6); return S.cyc('tubek', ['It’s still stuck. And it’s still knocking. It wants something wet.', 'All right, all *right*. I need some water.']);
};
const wet = S.wetTube = async c => {
  if (!S.is('tubetried')) { S.set('tubetried'); S.A.play('knock'); await S.wait(.5); }
  if (c.id !== 'town') { S.meet('frank', { still: true }); return 'F: Not on my clean floor, Vole. Whatever that is, do it *outside*.'; }
  const h = c.hero; await S.walk('hattie', -2.4, 3.6); h.turn(.35); S.shot('wake'); c.camLock = true; c.moved = true; h.pose = 'map'; h.hold('tube', S.prop('tube'), [-.2, -.05, .1]); await S.play('H: Just a drop. All round the cap…'); S.A.play('water'); await S.wait(1.2); S.A.play('pop'); await S.wait(.5);
  S.set('quibble'); S.take('can'); S.take('tube'); const q = c.put('quibble', new S.Quibble({ melted: true })); q.big = 1.5; q.sc = .3; q.melt = 1; q.place(-1.2, 3.45, 0); c.quibStay = true; S.A.play('plop'); await S.play('H(worried): Oh no. Oh, it’s going *everywhere*.'); q.big = 1; q.look = h; await S.wait(1.5); await S.play('H(amazed): It’s looking at me.'); q.melt = 0; await S.wait(1); c.camLock = false; S.meet('quibble');
  await S.play('Q(cross): *Eleven years.*\nH(amazed): …\nQ: Eleven years, in a tube, with a *map*. Have you any idea what a map talks about? North. It talks about *north*.\nH: You’re a cat.\nQ: I’m *ink*. The cat was a decision. I was very nearly a swan.\nH: I’m Hattie. Hattie Vole.\nQ(easy): Then you’re late.\nH: So everybody keeps telling me.\nQ: Quibble. I draw, I spell and I correct. I don’t do hands. Well? *Unroll* it.');
  h.let('tube'); c.conv = null; S.shot('read'); c.camLock = true; const mp = S.heldMap(); h.hold('map', mp, [-.2, -.02, .14]); S.A.play('unfold'); await S.wait(1); c.hero.look = null; await S.play('H: It’s *Margin*. There’s the square. There’s the post office. There’s…\nH(worried): There’s a hole where Folding Lane should be.\nQ: That isn’t a hole. That’s a *blank*. A hole would be an improvement. Holes have edges.\nQ: It’s a true map, this. What’s on it is out there, and what’s out there is on it. Rub a thing off one and it goes from both.\nH(amazed): So if somebody drew it back *on*…\nQ(pleased): Quick. The last one took a week.\nH: Great-Aunt Ottoline?\nQ: We should get on. Hold my tail. No. The *other* end.');
  S.set('map'); h.let('map'); c.quibStay = false; document.getElementById('bMap').classList.add('new'); S.wait(.6).then(() => S.toast('Tap the map, bottom left, to step inside it', null, 6));
};
S.mix['can+tube'] = wet; S.mix['parcel+string'] = 'It only just came off.';

/* ---------- the end of the chapter ---------- */
const finale = async c => {
  const q = c.ppl.quibble, h = c.hero, cr = c.ppl.crumb, pp = c.ppl.pip; c.quibStay = true; h.place(-.7, 3.5, .7); q.place(-2.0, 3.9, .5); pp.place(1.1, 3.4, .9); pp.pose = pp.rest = 'idle'; cr.place(2.5, 1.5, .8); h.pose = 'idle'; c.H.thrown.visible = false; c.H.sign.L[3].m.visible = true; c.H.quiet = true; c.amt = .3; S.shot('finale'); c.camLock = true; await S.wait(1); S.A.play('draw'); S.shot('finale2', .32); await S.amt(1, 6); c.H.quiet = false; S.A.play('solve'); await S.wait(1); S.A.music('town'); S.shot(S.one(h, { d: 3 }));
  await S.play('H(amazed): It’s *back*.'); c.camLock = false; S.meet('crumb', { still: true }); cr.faceTo(5.8, .2); await S.wait(.7); cr.pose = cr.rest = 'cheer'; await S.play('C(amazed): Four o’clock!\nC: I get up at *four o’clock* in the *morning*!'); cr.pose = cr.rest = 'mitts'; cr.faceTo(h.pos.x, h.pos.z, .3); await S.play('C(worried): I’ve left the rolls in.\nH: Mr Crumb! Before you go. The Bakery, number four, Folding Lane. Sign here, please.'); S.take('letter'); S.A.play('unfold'); cr.pose = cr.rest = 'read'; cr.hold('letter', S.prop('letter'), [.02, -.12, .08]);
  await S.play('C(easy): Well, now. It’s from Ottoline Vole.\nH(amazed): It can’t be. She’s been gone eleven years.\nC: It’s dated this morning.\nC: “Dear Bruno. If you’re reading this, my great-niece has got you your shop back. Give her a bun.”\nC(pleased): I can do that.\nC(worried): “And tell her this. *Quietly*, please.”\nC: “*Don’t let the cat do all the drawing.*”'); cr.let('letter'); c.conv = null; S.shot(S.one(q, { d: 2.6 })); c.camLock = true; q.look = h; q.faceTo(h.pos.x, h.pos.z, .6); await S.wait(.9); await S.play('Q(easy): What does it say?'); S.shot(S.one(h, { d: 2.5 })); h.look = q; await S.wait(.7); await S.play('H(worried): …\nH(easy): It says I’m to have a bun.\nQ: Hm.');
  S.shot('thrown'); h.look = null; S.A.play('plop'); c.H.thrown.visible = true; c.H.thrown.position.y = 1.6; await S.tween(.35, k => { c.H.thrown.position.y = 1.6 * (1 - k * k); }); S.A.play('thud'); pp.pose = pp.rest = 'cheer'; pp.faceTo(2.6, 3.7, .2); await S.wait(.4); await S.play('P(amazed): My *shoe*! It all came back! Barnaby’s shoe! Barnaby’s other shoe!\nP(pleased): …Shall we do it again?'); await S.wait(.4); S.set('done'); await S.goto('sheet', { sting: true, stay: true, keep: true });
};

const base = { set: 'town', music: () => S.is('E') ? 'town' : S.is('quibble') ? 'hush' : 'hush', amb: { air: 1, birds: 1 }, amt: () => S.is('E') ? 1 : S.is('need3') ? .3 : .34 };
S.scene('title', { ...base, music: 'title', alone: true, amt: () => .5, walk: [[-6, 2, 3, 5]], spots: { start: [.9, 3.6, .62] }, shots: { main: { p: [-1.5, 2.3, 12.4], t: [-1.7, 2.25, 0], f: 34 } }, setup(c) { c.H.quiet = true; c.H.can.visible = true; c.hero.pose = 'map'; c.hero.mood = c.hero.face = 'worried'; c.hero.hold('map', S.heldMap(), [-.2, -.02, .14]); const q = c.put('quibble', new S.Quibble()); q.place(-.45, 4.0, .2); c.quibStay = true; } });

S.scene('town', { ...base,
  walk: () => [[-8, 1.9, S.is('E') ? 6.2 : 2.7, 5.2], [-5.1, 1.2, 2.7, 1.9], [-2.3, -2.4, 1.0, 1.2]], block: [[-4.35, .95, .42], [-7.1, 2.15, .5], [-2.75, -.2, .36], [-3.25, 2.3, .72], [-.35, 2.45, .4], [2.25, .75, .5]],
  spots: { start: [-4.2, 3.8, .6], post: [-5.4, 2.2, .5], resume: [-1.2, 3.2, .3] },
  shots: { main: { p: [0, 2.55, 11.7], t: [0, 2.05, -1], f: 34, track: [-3.7, 1.3, .9] }, wide: { p: [-1.5, 3.2, 15.5], t: [-1.2, 3.6, -3], f: 42 }, wide2: { p: [-.4, 2.6, 12.6], t: [-.2, 2.3, -2], f: 36 }, blank: { p: [-1.4, 2.3, 9.4], t: [4.0, 1.7, -1], f: 42 }, bell: { p: [-.4, 4.4, -1.6], t: [-.6, 6.9, -13.4], f: 34 }, wake: { p: [-1.7, 2.3, 8.5], t: [-1.8, .5, 3.4], f: 36 }, read: { p: [-2.5, 2.5, 6.3], t: [-2.3, 1.25, 3.4], f: 34 }, finale: { p: [-2.4, 2.5, 13.4], t: [1.6, 2.9, -2], f: 42 }, finale2: { p: [-.2, 2.7, 12.0], t: [2.4, 3.1, -2], f: 44 }, thrown: { p: [1.4, 1.9, 8.4], t: [1.9, .8, 3.4], f: 34 } },
  setup(c) {
    c.add('crumb', 'crumb', { x: 2.25, z: .75, ry: .75, scale: 1.16, pose: 'mitts', mood: S.is('E') ? 'pleased' : 'worried' }); c.add('pip', 'pip', { x: -.35, z: 2.45, ry: .9, scale: 1.08, pose: 'hips', mood: 'pleased' }); if (S.is('k_sign') && !S.is('E')) c.ppl.crumb.hold('pretzel', S.prop('pretzel'), [.16, -.1, .22]);
    c.H.can.visible = !S.is('gotcan');
  },
  async enter(c, o) {
    if (S.is('E') && !S.is('done')) return finale(c); if (S.is('intro')) return; S.set('intro'); const h = c.hero; h.place(-6.8, 4.2, 1.4); S.shot('wide'); S.shot('wide2', .14); await S.wait(1.2);
    await S.play('> The town of Margin is right at the edge of the map. That’s how it got the name.\n> Hattie Vole has carried its post for eleven years, and has never once been late.\n> It is one minute to nine.'); S.shot('main'); h.pose = 'read'; h.hold('letter', S.prop('letter'), [.02, -.12, .08]); await S.walk('hattie', -1.4, 3.3); h.turn(.7); h.pose = 'read'; S.shot(S.one(h, { d: 3 })); c.camLock = true; await S.play('H: “Mr B. Crumb, the Bakery, 4 Folding Lane.” Last one of the round.'); h.let('letter'); S.shot('blank', 1.1); await S.walk('hattie', .2, 3.4); h.turn(1.1); await S.play('H(worried): Number two. Number three…'); S.shot(S.one(h, { d: 2.7 })); await S.play('H(amazed): Where’s number *four*?'); S.shot('blank'); await S.wait(.6); await S.play('H(worried): It’s not shut. It’s not even an empty space. There’s just… *nothing there*.'); S.A.play('toll'); c.camLock = false; S.shot('bell'); await S.wait(1.5); await S.play('H(worried): Nine o’clock.\nH: And now I’m *late*.'); c.moved = true;
    S.wait(.8).then(() => S.toast('Tap the ground to walk. Tap a person or a thing to deal with it.', null, 6));
  },
  quibble: () => S.qtalk([{ id: 'qt1', q: 'Can you see what’s in the blank?', when: () => !S.is('E'), run: 'Q: There’s nothing *in* it. That’s what makes it one.\nQ(worried): Don’t stand so close.' }]),
  hotspots: [
    { id: 'crumb', name: 'Mr Crumb', who: 'crumb', dy: 1.15, r: .7, stand: [1.0, 1.5], pal: [.5, 3.5], look: () => S.is('E') ? 'Mr Crumb, the baker. He smells of burnt rolls and he’s never been happier.' : 'Mr Crumb. Best baker in Margin. He’s standing at the edge of nothing, in his oven gloves, as if he’d popped out for a moment.', talk: crumb, items: { string: twist, letter: 'C: Is that for me? Oh, no. It says *the Bakery*. I haven’t got one of those.\nH: I can’t deliver to a door that isn’t there. It’s in the rules.', any: 'He’d only ask me what it was for.' } },
    { id: 'pip', name: 'Pip', who: 'pip', dy: .8, r: .55, stand: [-1.35, 3.0], pal: [-2.2, 3.7], look: 'Pip, from the end house. One shoe on.', talk: pip, items: { any: 'No. She’d throw it in.' } },
    { id: 'blank', name: 'Where Folding Lane was', at: [4.9, 2.0, 1.2], r: 1.4, stand: [2.1, 3.3, 1.2], when: () => !S.is('E'), look: ['White. Not mist, not snow. Like a page nobody’s started.', 'The cobbles lose their colour first, then their edges. Then there aren’t any cobbles.', 'I walked down there *yesterday*.'], use: 'My feet won’t go. There’s nothing to put them *on*.', items: { any: 'I’d never see it again.' } },
    { id: 'shop', name: 'The Bakery', at: [5.9, 2.2, .4], r: 1.6, stand: [4.8, 2.4], when: () => S.is('E'), look: 'Number four, Folding Lane. Crooked chimney, upside-down door, enormous pretzel. All present.' },
    { id: 'post', name: 'Post office', at: [-5.95, 1.25, .75], r: .95, wide: .7, stand: [-5.5, 1.9, -2.7], exit: async () => { S.A.play('open'); await S.goto('post', { spot: 'door' }); } },
    { id: 'can', name: 'Watering can', at: [-4.95, .25, 1.75], r: .34, stand: [-4.5, 2.3], when: () => !S.is('gotcan'), look: 'Mrs Frank’s watering can. Half full.', use: async c => { if (!S.is('opened')) return 'I’ve nothing to water. The geraniums look quite wet enough.'; c.hero.pose = 'reach'; await S.wait(.5); c.H.can.visible = false; S.set('gotcan'); S.give('can'); return 'I’ll bring it straight back. Probably.'; }, items: { tube: async c => { c.H.can.visible = false; S.set('gotcan'); return wet(c); } } },
    { id: 'pot', name: 'Geraniums', at: [-4.35, .7, .95], r: .42, stand: [-3.9, 1.7], look: 'Mrs Frank’s geraniums. She talks to them. They stand up straighter than most of the staff.', items: { can: 'They’re drowning already.' } },
    { id: 'bell', name: 'The big bell', at: [-.55, 7.3, -12.8], r: 1.0, wide: .8, stand: [-1.3, .6, -3.1], look: async c => { S.shot('bell'); c.moved = true; await S.wait(.8); return 'The big bell, up on the hill, over on the *left*. When it strikes, the whole square jumps.'; } },
    { id: 'chalk', name: 'Hopscotch', at: [-.6, .05, 1.05], r: .32, wide: 2.4, stand: [-.7, 1.9], look: 'Pip’s hopscotch. One, two, three, four, and then the chalk just stops.', use: ['No. I’m at work.', 'Oh, all right. …Nobody saw that.'] },
    { id: 'boxes', name: 'Parcels', at: [-3.25, .75, 2.3], r: .5, stand: [-2.4, 3.1], look: 'This afternoon’s parcels. One of them’s humming. I’ve learned not to ask.' },
    { id: 'steps', name: 'The steps', at: [-.9, 1.6, -7], r: .9, stand: [-.9, -1.8, Math.PI], look: 'Two hundred and twelve steps to the top of the town. I’ve got calves like a carthorse.' }
  ]
});
}
