'use strict';
/* The sorting room, and Mrs Frank. */
{
const S = window.UM;
const frank = async c => {
  S.meet('frank');
  await S.topics([
    { id: 'f1', q: 'Did you know my great-aunt?', run: 'F: Ottoline Vole? Everybody knew her. Nobody got a word out of her.\nF: She drew maps. She’d stand in front of your house for an hour, looking at your *doorstep*. Then she’d say “thank you”, and go.' },
    { id: 'f2', q: 'Where did she go?', run: 'F: Out. For a walk. Eleven years ago, on a Tuesday.\nF: She left her hat behind. You don’t leave your hat if you’re not coming back.\nF(worried): …I’ve kept the hook for it.' },
    { id: 'f3', q: 'What was number four like?', when: () => S.is('need3') && !S.is('k_door'), run: 'F: I couldn’t tell you. There’s a hole in my head the exact shape of a shop.\nF: But it’ll be in the *book*. What’s written down takes longer to go.' },
    { id: 'f4', q: 'I’ve still got Mr Crumb’s letter.', when: () => S.has('letter'), run: 'F: Then it’s an undelivered letter, and you’re an *un*delivering courier.\nF: Eleven years, Vole. Bring me a signature.' },
    { id: 'f5', q: 'There was a cat in the parcel.', when: () => S.is('quibble'), run: 'F: Was it alive?\nQ(cross): I’m *ink*, madam.\nF: Then it goes at the printed paper rate. Next.' },
    { id: 'f6', q: 'Aren’t you frightened?', run: 'F: Of a blank? I’ve been filling in forms for forty years.\nF(worried): …It’s got as far as the lamp-post, hasn’t it?\nH: Nearly.\nF: Then stop standing about.' }
  ], 'I’m going, I’m going.');
};
const late = async c => {
  S.set('late'); const f = c.ppl.frank; S.shot('main'); await S.wait(.6); await S.walk('hattie', 1.45, -.35); S.meet('frank');
  await S.play('F(cross): You’re late.\nH(worried): I know. Mrs Frank, it’s Folding Lane…\nF: Eleven years. Nine o’clock, every morning, in you walk. I don’t wind that clock. I set it by *you*.\nH: Folding Lane’s *gone*.\nF: Gone where?\nH: Just gone. It’s blank. Mr Crumb doesn’t know he’s a baker.\nF(easy): …\nF: Late. Well, well. Then it’s today.'); f.pose = f.rest = 'idle'; await S.wait(.5); S.A.play('thud'); c.H.parcel.visible = true; S.shot('parcel', 2); c.camLock = true; await S.wait(1); await S.play('F: This came the week you started. Read me the label.\nH: “For Hattie Vole. *Not to be delivered until she’s late.*”'); c.camLock = false; f.pose = f.rest = 'counter'; await S.play('F: I’ve dusted that every Friday for eleven years. I was starting to think I’d have to leave it to somebody.\nH(amazed): That’s Great-Aunt Ottoline’s writing.\nF: Then you’d better open it, hadn’t you?'); c.H.parcel.visible = false; S.set('gotparcel'); S.give('parcel'); document.getElementById('bBag').classList.add('new');
};
S.scene('post', {
  set: 'post', step: 'soft', music: 'post', amb: { fire: 1 },
  walk: [[-4.6, -1.5, 1.6, 2.7], [1.6, .4, 5, 2.7]], block: [[-5.2, .9, .75], [-4.5, 1.5, .62], [5.6, 1, .6], [.6, -1.7, .36]],
  spots: { start: [-4.2, .5, 1.2], door: [-4.2, .5, 1.2], resume: [.2, .9, .4] },
  shots: { main: { p: [0, 2.45, 8.5], t: [0, 1.85, -1.2], f: 36, track: [-1.7, 1.5, .4] }, parcel: { p: [3.6, 1.95, 2.1], t: [3.75, 1.3, -.6], f: 34 }, book: { p: [2.4, 2.35, 1.5], t: [2.5, 1.25, -.5], f: 26 }, hat: { p: [1.7, 2.2, 1.6], t: [2, 2.55, -3], f: 24 } },
  setup(c) { c.add('frank', 'frank', { x: 3.55, z: -1.5, ry: -.15, scale: 1.24, y: .4, pose: 'counter', mood: 'easy' }).fixed = true; },
  async enter(c) { if (!S.is('late')) await late(c); },
  quibble: () => S.qtalk([{ id: 'qp1', q: 'What do you make of the post office?', run: 'Q: Everything’s got a label, and every label’s got a place.\nQ(pleased): I may weep.' }]),
  hotspots: [
    { id: 'frank', name: 'Mrs Frank', who: 'frank', dy: 1.45, r: .55, stand: [1.45, -.35], look: 'Mrs Frank, postmistress. She once sent back a *hurricane* because it was addressed wrong.', talk: frank, items: { letter: 'F: That’s not for me. That’s for *you*, to give to *him*.', string: 'F: Good string, that. Don’t waste it.', any: 'F: Not without a stamp on it.' } },
    { id: 'book', name: 'The round book', at: [2.5, 1.4, -.45], r: .34, wide: 1.3, stand: [1.45, -.35, 1.3], look: async c => { S.shot('book'); c.moved = true; c.camLock = true; await S.wait(.7); if (!S.is('need3')) return 'The round book. Every door in Margin, and everything a courier needs to know about it. Mostly dogs.'; await S.play('H: Folding Lane. One: dog. Two: dog. Three: *not* a dog, never mention it. Four…\nH(amazed): “Crumb, the Bakery. *He hung the door upside down and is too proud to say so. Letterbox is where you’d expect. Kneel.*”'); if (!S.is('k_door')) { S.set('k_door'); S.toast('You know about the door'); } } },
    { id: 'holes', name: 'Pigeonholes', at: [-2.3, 2.4, -2.7], r: .95, wide: 1.8, stand: [-2.2, -1.2, Math.PI], look: ['Seventy-two pigeonholes. I could do it blindfolded. I have done it blindfolded. Mrs Frank likes a test.', 'Everybody in Margin has a pigeonhole. The actual pigeon has two.'] },
    { id: 'white', name: 'One white pigeonhole', at: [-.31, 2.6, -2.7], r: .3, stand: [-.3, -1.2, Math.PI], look: () => S.is('E') ? 'Number four’s pigeonhole. It’s got flour in it again.' : 'Number four’s pigeonhole. It isn’t empty, and it isn’t full. It just isn’t.', use: () => S.is('E') ? 'All clear.' : 'I can’t get my hand in. There’s no *in*.', items: { letter: 'It slides straight off, as if there’s nothing there to put it in.' } },
    { id: 'hat', name: 'A hat on a hook', at: [2.0, 2.55, -2.85], r: .38, stand: [1.4, -1.1, Math.PI], look: async c => { S.shot('hat'); c.moved = true; c.camLock = true; await S.wait(.7); return 'Great-Aunt Ottoline’s hat. Wide enough to keep a map dry in a storm. It’s been on that hook for eleven years.'; }, use: 'No. That’s hers.' },
    { id: 'clock', name: 'The clock', at: [-1.4, 4.3, -3], r: .45, stand: [-1.2, -.6, Math.PI], look: 'Just after nine. It manages to say so in a very pointed way.' },
    { id: 'dead', name: 'Dead letters', at: [4.15, 2.95, -2.9], r: .55, wide: 2, stand: [4.2, .6, Math.PI], look: ['Dead letters. No such street, no such person. Mrs Frank says good morning to them.', '“To whoever finds this.” Nobody’s ever claimed that one. I don’t think they’ve understood it.'] },
    { id: 'stove', name: 'The stove', at: [-5.0, 1.1, -2.1], r: .55, stand: [-4.2, -1.2, -2.5], look: 'Mrs Frank’s kettle. Tea’s at eleven. It’s not at five to, and it’s not at five past.' },
    { id: 'scales', name: 'The scales', at: [4.75, 1.45, -.45], r: .32, stand: [4.6, .7, Math.PI], look: 'For weighing parcels. And, once, Barnaby.' },
    { id: 'out', name: 'Out to the square', at: [-5.6, 1.35, .7], r: 1, wide: .7, stand: [-4.6, .5, -1.6], exit: async () => { S.A.play('open'); await S.goto('town', { spot: 'post' }); } }
  ]
});
}
