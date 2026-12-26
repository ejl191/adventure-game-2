'use strict';
/* Second sheet: a RIDGE with something missing, the Legend, and the edge of the blank. */
{
const S = window.UM, PI = Math.PI;
const legend = async c => {
  S.meet('legend'); if (!S.is('metlegend')) { S.set('metlegend'); await S.play('L: Halt! You stand before the *Legend*.\nH: The legend of what?\nL: Of *this*. The Legend. The box in the corner that explains the symbols.\nL(pleased): Little house: house. Little house with a cross on: church. Little house with a question mark: ask somebody local.\nH: And a big white nothing?\nL(worried): That’s not in me. I’ve looked.'); }
  await S.topics([
    { id: 'l1', q: 'How do I put a place back?', run: 'L: The same way it was put there in the first place. You need a *name*, and you need *three true things*.\nL: Any fewer, and it won’t stand up. We had a church here once with only two true things. It’s a puddle now.' },
    { id: 'l2', q: 'Who’s been rubbing things out?', run: 'L: I keep a list of everything on this sheet. Yesterday it was longer.\nH: Longer by what?\nL(worried): Well, that’s the difficulty, isn’t it?' },
    { id: 'l3', q: 'What’s on the other side?', run: 'L: Folding Lane. Numbers one to nine.\nL(worried): I’ve still got one, two and three.' },
    { id: 'l4', q: 'Can you spare me a letter B?', when: () => S.is('needB') && !S.has('B') && !S.is('B'), run: 'L(cross): Out of *me*? There’s a B in “symbols”. Without it I’m a list of *symols*. Nobody salutes a symol.\nL(easy): Try somebody with more letters than they need.' },
    { id: 'l5', q: 'Did you know Ottoline Vole?', run: 'L: She drew me. I said, “Shall I be brief?” And she gave me the moustache.' }
  ], 'As you were.');
};
const bridge = async c => {
  if (S.is('B')) return 'It’s got all its letters now.'; const H = c.H, h = c.hero, q = H.word.L[0]; S.shot('word', 1.8); c.moved = true; c.camLock = true; h.pose = 'reach'; S.take('B'); q.m.visible = true; await S.tween(.4, k => { q.m.position.set(q.x, q.y + 1.5 * (1 - k * k), .1 * (1 - k)); }); S.A.play('thud'); S.cam.shake = .04; h.pose = 'idle'; await S.wait(.4); await S.play('H: BRIDGE.'); S.shot('turn', .9); await S.wait(.5); S.A.play('turn'); H.bridge.visible = true; S.tween(2.8, (_, k) => { S.cam.shake = .035 * (1 - k); }); await S.tween(2.8, k => { H.wall.position.y = -9 * k; H.bridge.position.y = -3.4 * (1 - k); }); H.wall.visible = false; H.bridge.position.y = 0; S.set('B'); S.renav(); S.A.play('solve'); c.camLock = false; await S.play('Q(pleased): And about time. It’s been *sulking*.\nH: Somebody took the front off a word, and it made a mountain.\nQ: Imagine what they could do with a *sentence*.');
};

/* ---------- number four ---------- */
const plot = async c => {
  if (!S.is('need3')) {
    S.set('need3'); S.meet('quibble'); await S.play('Q: Right. Stand back. What am I drawing?\nH: A bakery.\nQ: *A* bakery. Which bakery?\nH: Mr Crumb’s.\nQ(cross): Large? Small? On fire? I can’t draw *a* bakery. I can only draw *the* bakery. If it’s wrong, it’ll come back wrong, and some poor man will have to live in it.\nQ(easy): A name, and three true things. The name you’ve got. It’s on your letter.\nH: So what else do you need?\nQ: I start at the top. *Chimney*. Then the *door*. Then whatever *hung over the street*. Go and ask somebody who used to look at it.'); return;
  }
  const miss = ['chimney', 'door', 'sign'].filter(k => !S.is('k_' + k)); if (miss.length) return miss.length === 3 ? '“Three true things. You’ve got none. I can’t draw *none*. There’s plenty of that here already.”' : `Q: ${miss.length === 1 ? 'One more true thing' : 'Two more true things'}. ${{ chimney: 'What was the *chimney* like?', door: 'What about the *door*?', sign: 'What *hung over the street*?' }[miss[0]]}`;
  const q = c.ppl.quibble; c.quibStay = true; S.shot('plot', 1.4); c.moved = true; c.camLock = true; c.calm = true; if (!S.is('triedsk')) { S.set('triedsk'); await S.play('H: Mr Crumb’s bakery, number four, Folding Lane. I’ve got three true things.\nQ(pleased): *Now* we’re drawing. You tell me what’s true, and I’ll hold the pen.'); }
  const ok = await S.sketch({ truth: { chimney: 'right', door: 'bottom', sign: 'pretzel' }, clues: S.CLUE }); if (!ok) { c.quibStay = false; return S.cyc('skq', ['“Take your time. It’s only a man’s *entire life*.”', '“Come back when you’re sure.”']); }
  await q.go(7.1, 2.0); q.turn(2.4); q.draws = true; S.A.play('pen'); await S.wait(.7); S.set('drawn'); c.H.sign.visible = true; S.A.play('draw'); S.amt(.42, 4.6); S.wait(1.2).then(() => S.A.play('pen')); S.wait(2.4).then(() => S.A.play('pen')); await S.wait(4.8); q.draws = false; q.turn(-.4); c.camLock = false; S.renav();
  await S.play('H(amazed): Quibble. That’s *it*. That’s exactly it.'); S.meet('quibble', { still: true }); await S.play('Q(pleased): I know.\nQ(worried): …I’ll just sit down for a moment.\nH(worried): You *are* sitting down.\nQ(easy): So I am. Now, read me the sign.'); S.shot('shopsign'); c.camLock = true; await S.wait(.9); await S.play('H: BAK RY.\nQ: That’s all the letters I had on me.'); c.quibStay = false;
};
const finish = async c => {
  const H = c.H, e = H.sign.L[3]; S.shot('shopsign', 2); c.moved = true; c.camLock = true; S.take('E'); c.hero.pose = 'up'; e.m.visible = true; await S.tween(.45, k => { e.m.position.set(e.x, e.y + .7 * (1 - k * k), .5 * (1 - k)); }); S.A.play('thud'); await S.wait(.3); await S.play('H(pleased): BAKERY.'); c.hero.pose = 'idle'; S.set('E'); S.shot('plot2', .7); S.A.play('draw'); S.tween(2.6, (_, k) => { H.ink.uniforms.uFin.value = -2.56 - .44 * k; }); await S.amt(1, 3.4); S.A.play('solve'); await S.wait(.5); await S.play('H(amazed): Can you smell *bread*?\nQ: I’m ink. Everything smells of ink.\nQ(easy): …A bit like bread.\nH(pleased): Come on. I’ve got a letter to deliver.'); S.state.place = 'town'; await S.goto('town', { spot: 'resume' });
};
const word = ['RIDGE. And there’s a gap in front of it, and a square of clean paper, as if something used to stand there.', 'Five letters, and room for six.'];

S.scene('ridge', {
  set: 'ridge', inside: true, step: 'soft', music: 'ridge', amb: { air: 1.6 }, amt: () => S.is('E') ? 1 : S.is('drawn') ? .42 : 0,
  walk: () => [[-9.2, 1.5, -.4, 4.3], ...(S.is('B') ? [[-.4, 1.9, 4.5, 2.9], [4.5, 1.7, 6.9, 4.1]] : []), ...(S.is('drawn') ? [[6.9, 1.9, 9.6, 4.1]] : [])], block: [[-6.8, 1.9, .55]],
  spots: { start: [-8.6, 2.8, 1.2], resume: [-3.6, 2.9, .4] },
  shots: { main: { p: [0, 3.1, 12.6], t: [0, 1.85, 0], f: 36, track: [-5.4, 5.6, .92] }, word: { p: [-3.0, 2.4, 8.6], t: [-2.8, 1.25, 0], f: 36 }, turn: { p: [-.4, 3.6, 12.6], t: [1.4, 1.5, 1], f: 40 }, plot: { p: [6.3, 2.7, 11.4], t: [7.7, 2.5, -.6], f: 40 }, plot2: { p: [5.7, 2.8, 12.2], t: [7.7, 2.2, -.6], f: 44 }, shopsign: { p: [6.7, 2.2, 6.2], t: [7.7, 2.35, .8], f: 34 } },
  close: { legend: { p: [-6.1, 1.75, 6.1], t: [-6.15, 1.12, 1.75], f: 33 } },
  setup(c) { c.put('legend', S.legend(), { x: -6.8, z: 1.75, ry: .12, scale: 1.12 }); },
  async enter(c) {
    if (S.is('inridge')) return; S.set('inridge'); const h = c.hero; S.walk('hattie', -4.6, 2.9); S.shot('main'); await S.wait(2.2); h.turn(.5); await S.play('H: It’s quieter here.\nQ: Fewer words.'); S.shot('turn', 1.1); c.camLock = true; await S.wait(1.4); await S.play('H: That’s a very tall ridge.\nQ(cross): It is *not*. It wasn’t there when I went into the tube. I’d have remembered. I’d have *objected*.'); c.camLock = false; c.calm = true;
  },
  quibble: () => S.qtalk([{ id: 'qr1', q: 'How do we get across?', when: () => !S.is('B'), run: 'Q: Look at the label. If a thing’s behaving oddly, it’s nearly always the label.' }, { id: 'qr2', q: 'What are these grey curls?', when: () => S.is('sawrub'), run: 'Q(worried): Rubbings.\nH: So somebody *did* this.\nQ: I didn’t say that. I said *rubbings*.' }]),
  hotspots: [
    { id: 'word', name: () => S.is('B') ? 'BRIDGE' : 'RIDGE', at: () => { const w = S.cur.H.word.position; return [w.x + .3, w.y + .65, w.z]; }, r: .72, wide: 2.9, stand: [-1.0, 2.1, -2.3], pal: [-.7, 3.7], look: () => { if (S.is('B')) return 'BRIDGE. It looks much more comfortable.'; S.set('needB'); return S.cyc('rw', word); }, use: async c => { if (S.is('B')) return 'Leave it alone. It’s holding us up.'; S.set('needB'); const q = c.H.word.L[1]; S.shot('word', 2); c.moved = true; c.hero.pose = 'pull'; await S.liftLetter(q); await S.play('H: IDGE.\nQ(cross): That’s a *sneeze*. Put it back. It’s got too few letters, not too many.'); await S.dropLetter(q); },
      items: { B: bridge, S: 'RIDGES. That would be *more* ridge.', E: 'RIDGEE. No.', pole: 'It’s already got an I. It’s the *front* it’s missing.', string: 'I can’t tie a letter on that isn’t there.', any: 'It’s a letter it wants, not that.' } },
    { id: 'gap', name: 'A square of clean paper', at: () => { const w = S.cur.H.word.position; return [w.x - 1.95, w.y + .1, w.z + .15]; }, r: .34, wide: 1.5, stand: [-5.4, 2.6, 2.6], pal: [-6.2, 3.8], when: () => !S.is('B'), look: () => { S.set('needB'); return 'It’s whiter than the rest. Something stood here, in front of the R. Something with a flat bottom.'; }, items: { B: bridge, any: 'That isn’t what stood here.' } },
    { id: 'wall', name: 'The ridge', at: [1.4, 1.9, 2.4], r: 1.5, wide: .9, stand: [-.8, 2.7, 1.5], when: () => !S.is('B'), look: 'Straight up, in steps as high as my shoulder. There’s no way over, and it goes on for ever in both directions.', use: 'I’m a courier, not a goat.' },
    { id: 'legend', name: 'The Legend', who: 'legend', dy: 1.25, r: .78, wide: .8, stand: [-5.5, 2.5], look: 'It’s a map’s legend, up on two legs, with a castle for a hat.', talk: legend, items: { B: 'L(amazed): Is that a *B*? Put it away! People will think I’m a “*bledgend*”.', any: 'L: I have no symbol for that.' } },
    { id: 'rub', name: 'Grey curls', at: [-1.9, .15, 3.1], r: .36, wide: 2.6, stand: [-2.9, 3.4], look: async () => { S.set('sawrub'); await S.play('H: Little grey curls, all over the ground. They’re soft, like pencil shavings.\nQ(worried): Come away from those.'); } },
    { id: 'lane', name: 'One, two and three', at: [6.6, 2.6, -6], r: 1.1, wide: 2, stand: [5.6, 1.9, 2.8], when: () => S.is('B'), look: 'Numbers one, two and three, Folding Lane. All their curtains are shut on this side.' },
    { id: 'plot', name: 'Number four', at: [7.9, 2.1, .4], r: 1.6, stand: [6.5, 2.7, 1.9], pal: [5.3, 3.8], when: () => S.is('B') && !S.is('drawn'), look: () => S.is('need3') ? 'Number four, Folding Lane. It’s waiting for a bakery.' : 'This is it. Number four, Folding Lane. There’s not so much as a doorstep.', use: plot, items: { letter: plot, E: 'There’s nothing to put it on yet.', any: '“You can’t fill a blank with *things*. You fill it with *facts*.”' } },
    { id: 'shopsign', name: 'BAK RY', at: () => S.letterAt(S.cur.H.sign.L[3], .16), r: .5, wide: 2.2, stand: [7.3, 2.6, 2.7], when: () => S.is('drawn') && !S.is('E'), look: 'BAK RY. It’s so *nearly* a bakery.', use: 'It wants an E.', items: { E: finish, S: 'BAKSRY. No.', any: 'It’s a letter it wants.' } },
    { id: 'shop4', name: 'The Bakery', at: [8.4, 2.4, .2], r: 1.4, stand: [7.3, 2.6, 2.4], when: () => S.is('drawn'), look: () => S.is('E') ? 'Every brick of it. Well done, us.' : 'It’s all there, but it’s only ink. It hasn’t got its colour in yet.' },
    { id: 'gully', name: 'Over the edge', at: [2, .2, 3.6], r: .5, wide: 1.6, stand: [1.8, 2.7, .3], when: () => S.is('B'), look: 'It goes down a long way, and then it goes down some more, in a darker colour.' },
    { id: 'south', name: 'South, to the first sheet', at: [-9.9, 1.0, 2.8], r: .9, wide: .7, stand: [-9.0, 2.8, -1.6], exit: async () => { await S.goto('sheet', { spot: 'ridge' }); } }
  ]
});
}
