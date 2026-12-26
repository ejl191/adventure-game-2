'use strict';
/* What can go in the satchel, and what to say when it is used on the wrong thing. */
{
const S = window.UM, K = '#1b1a2c', B = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, svg = p => `<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`;
/* a letter for the satchel, from the same outlines as the ones that stand about in the map */
const letter = c => { const [w, d] = S.GLYPHS[c], k = 66, x = 32 - w * k / 2, p = (dx, dy, f) => `<path transform="translate(${(x + dx).toFixed(1)} ${56 + dy}) scale(${k} -${k})" d="${d}" fill="${f}" fill-rule="evenodd" stroke="${K}" stroke-width=".05" stroke-linejoin="round"/>`; return svg(p(3, 3, '#c98a1c') + p(0, 0, '#f2c765')); };
S.icons = {
  letter: svg(`<g ${B}><path d="M7 17 56 13 58 47 9 51Z" fill="#fffaf0"/><path d="m8 18 26 18 22-22" fill="none"/><path d="M44 37h8v8h-8z" fill="#e5452f"/></g>`),
  parcel: svg(`<g ${B}><path d="M8 24 34 14 57 23 56 46 32 56 9 45Z" fill="#d9a55c"/><path d="m8 24 24 9 25-10M32 33v23" fill="none"/><path d="m21 19 24 9v22M44 18 20 28v22" fill="none" stroke="#fbf3dc"/></g>`),
  tube: svg(`<g ${B}><path d="M12 44 42 10 54 20 24 55Z" fill="#33507a"/><path d="m39 13 5-6 13 11-5 6ZM9 41l13 12-4 5L5 46Z" fill="#f3c84b"/><path d="M26 41c-3 5-1 8-5 10" stroke-width="5"/></g>`),
  string: svg(`<g ${B} fill="none"><path d="M20 22c14-14 34 4 22 16S8 44 14 30s32-14 34 2-22 26-30 12" stroke-width="8"/><path d="M20 22c14-14 34 4 22 16S8 44 14 30s32-14 34 2-22 26-30 12" stroke="#fbf3dc" stroke-width="3.5"/></g>`),
  can: svg(`<g ${B}><path d="M22 26h24l2 28H20Z" fill="#6fa7a0"/><path d="M46 46 57 28" stroke-width="7"/><path d="m53 24 8 5" stroke-width="6"/><path d="M21 48C4 50 4 26 21 30M24 26c0-14 20-14 20 0" fill="none"/></g>`),
  pole: svg(`<g ${B}><path d="M14 52 46 8l6 4-32 44-9 3Z" fill="#fffdf4"/><path d="m22 41 6 4-7 9-6-4ZM36 21l7 4-8 11-6-4ZM46 8l6 4-3 5-7-4Z" fill="#e5452f"/></g>`)
};
for (const c of 'SBEGNLMTHD') S.icons[c] = letter(c);
S.items = {
  letter: { name: 'Mr Crumb’s letter', on: 'Mr Crumb’s letter', desc: '“Mr B. Crumb, the Bakery, 4 Folding Lane.” It can’t be delivered until there’s a door to put it through.' },
  parcel: { name: 'Parcel', on: 'the parcel', desc: '“For Hattie Vole. Not to be delivered until she’s late.”', act: 'Open it', run: c => S.openParcel(c) },
  string: { name: 'Good string', on: 'the string', desc: 'First rule of the post: never waste good string.' },
  tube: { name: 'Map case', on: 'the map case', desc: () => S.is('tubetried') ? 'The cap’s stuck fast with old, dry ink. Something in there knocked.' : 'Great-Aunt Ottoline’s map case. Something slides about when you tip it.', act: 'Open it', run: c => S.openTube(c) },
  can: { name: 'Watering can', on: 'the watering can', desc: 'Half full. It belongs to Mrs Frank’s geraniums.' },
  S: { name: 'A letter S', on: 'the S', desc: 'Tall, curly, and surprisingly light. It came off the woods.' },
  B: { name: 'A letter B', on: 'the B', desc: 'Second-hand. One careful owner.' },
  E: { name: 'A letter E', on: 'the E', desc: 'It fell out of a BE.' },
  pole: { name: 'Measuring pole', on: 'the measuring pole', desc: 'Red and white, dead straight. “O.V.” is scratched on it.' }
};
/* chapter two */
Object.assign(S.icons, {
  pencil: svg(`<g ${B}><path d="M12 46 44 10l9 8-32 36-13 4Z" fill="#f3c84b"/><path d="m12 46 9 8-13 4Z" fill="#fbf3dc"/><path d="m44 10 5-4 8 7-4 5Z" fill="#e5452f"/><path d="m17 50 32-36" fill="none" stroke-width="2"/></g>`),
  bun: svg(`<g ${B}><path d="M9 38c0-18 46-18 46 0 0 14-46 14-46 0Z" fill="#a9623a"/><path d="M13 32c4-14 34-14 38 0-8 7-30 7-38 0Z" fill="#d18a4a"/><path d="M24 26h.1M32 23h.1M40 26h.1M33 30h.1" stroke="#fff3d2" stroke-width="4"/></g>`),
  notice: svg(`<g ${B}><path d="M13 7h38v50H13Z" fill="#fffaf0"/><path d="M20 30h24M20 38h24M20 46h15" stroke-width="2.4"/><path d="M18 13h28v9H18Z" fill="#e5452f"/></g>`),
  bucket: svg(`<g ${B}><path d="M13 22h38l-6 34H19Z" fill="#e5452f"/><path d="M13 22c4-6 34-6 38 0-4 6-34 6-38 0Z" fill="#a92c33"/><path d="M14 20C16 2 48 2 50 20" fill="none"/></g>`),
  inkb: svg(`<g ${B}><path d="M13 22h38l-6 34H19Z" fill="#e5452f"/><path d="M13 22c4-6 34-6 38 0-4 6-34 6-38 0Z" fill="#1b1a2c"/><path d="M14 20C16 2 48 2 50 20" fill="none"/><path d="M44 25c-1 8 4 9 1 15" stroke-width="5"/></g>`),
  sail: svg(`<g ${B}><path d="M17 8c28 8 34 24 34 42H20c4-14 2-28-3-42Z" fill="#f0b04a"/><path d="M33 40c-6 0-6-8 1-9 9 0 11 13 0 15-13 1-16-14-7-20" fill="none" stroke="#a8644a"/><path d="M15 6v52"/></g>`)
});
Object.assign(S.items, {
  pencil: { name: 'Pencil', on: 'the pencil', desc: 'It’s been in the bottom of the satchel all along. It’s got my teeth marks in it.' },
  bun: { name: 'A small brown one', on: 'the bun', desc: 'Still warm. Mr Crumb has got four hundred of them.' },
  notice: { name: 'Overdue notice', on: 'the notice', desc: '“OVERDUE: one night. To be collected, or explained. F. Frank, Postmistress.”' },
  bucket: { name: 'A bucket', on: 'the bucket', desc: 'Red. No hole in it. The only one of its kind.' },
  inkb: { name: 'A bucket of ink', on: 'the ink', desc: 'Black as your hat. It isn’t saying anything.' },
  sail: { name: 'A sail', on: 'the sail', desc: 'It’s warm, and it’s looking at me.' },
  G: { name: 'A letter G', on: 'the G', desc: 'It’s got a dent in it, where somebody’s been leaning.' },
  N: { name: 'A letter N', on: 'the N', desc: 'Small and slow, but it stretches.' },
  L: { name: 'A letter L', on: 'the L', desc: 'Dead straight. Done with a ruler. I don’t know what I’d want it for.' }
});
/* chapter three */
Object.assign(S.icons, { dletter: svg(`<g ${B}><path d="M7 15 57 15 57 49 7 49Z" fill="#cfc4dd"/><path d="m8 16 24 19 24-19" fill="none"/><path d="M20 42h24" stroke-width="2.4"/><path d="M44 21h8v8h-8z" fill="#5d4a7a"/></g>`) });
Object.assign(S.items, {
  dletter: { name: 'A dead letter', on: 'the dead letter', desc: '“To whoever finds this. *Nobody in particular.*” That’s me, this morning.', act: 'Read it', run: c => S.readDead(c) },
  M: { name: 'A letter M', on: 'the M', desc: 'It came off a lake. It’s *still* a bit pleased with itself.' },
  T: { name: 'A letter T', on: 'the T', desc: 'A plain, tall T. It’s used to standing at the front.' },
  H: { name: 'A letter H', on: 'the H', desc: 'H. As in Hattie. I’d know it anywhere, even if it doesn’t know me.' }
});
/* chapter four */
Object.assign(S.icons, {
  hat: svg(`<g ${B}><path d="M4 43c12-9 44-9 56 0-10 10-46 10-56 0Z" fill="#5d4a7a"/><path d="M18 40c0-26 28-26 28 0-8 4-20 4-28 0Z" fill="#6b5590"/><path d="M18 40c8 4 20 4 28 0l-1-7c-8 3-18 3-26 0Z" fill="#e9a24c"/><path d="M44 45h13v11H44Z" fill="#fffaf0"/></g>`),
  conker: svg(`<g ${B}><path d="M31 6c5 6-4 9 1 17" fill="none"/><path d="M14 40c0-24 37-24 37 0 0 22-37 22-37 0Z" fill="#8a4326"/><path d="M23 29c4-6 16-6 20 0-5 5-15 5-20 0Z" fill="#d9b48a"/><path d="M21 44c1 4 4 6 7 7" stroke="#e0a07c" fill="none"/></g>`)
});
Object.assign(S.items, {
  hat: { name: 'A hat, to be delivered', on: 'the hat', desc: '“O. Vole, the Middle. *Get a signature.*” It’s the last thing left to deliver.' },
  conker: { name: 'Pip’s best conker', on: 'the conker', desc: 'A forty-sixer. It’s never been beaten. I’ve got to bring it *back*.' },
  D: { name: 'A letter D', on: 'the D', desc: 'It’s only *borrowed*.' }
});
S.NO = {
  letter: ['It’s addressed to number four. I deliver to doors, not to that.', 'Wrong address.'], parcel: ['I ought to open it first.'], string: ['It doesn’t need tying up.', 'Save the string.'], tube: ['It’s the lid that wants opening.', 'The cap’s stuck. That won’t unstick it.'], can: ['It doesn’t need watering.', 'It’s wet enough.'],
  S: ['It doesn’t need an S. It’s only got one of itself.', 'I’d be making it plural for no reason.'], B: ['There’s no B in that. I checked.', 'It would only fall off.'], E: ['It’s spelled perfectly well without.', 'No E wanted there.'], pole: ['That doesn’t need measuring.', 'It’s straight. That isn’t. We’ll leave it there.'],
  pencil: ['I’m not writing on that. It’s not mine.', '“If you’re going to *scribble* on things, I’m leaving.”'], bun: ['It’s a waste of a bun.', 'It hasn’t got a mouth.'], notice: ['It isn’t *that* that’s overdue.', 'I’d only be serving it on the wrong party.'], bucket: ['There’s nothing there to put in it.', 'It doesn’t need bailing out.'], inkb: ['No! It’d never come out.', '“Careful. That’s *relatives*.”'], sail: ['It’s a bit big for that.', 'It wants to be at *sea*.'], G: ['It doesn’t need a G.', 'I’d only make it sound as if it was clearing its throat.'], N: ['There’s no N in that.', 'It’s spelled quite well enough.'], L: ['No L wanted.', 'It’d look *corrected*.'], M: ['Mm. No.', 'It’s got quite enough *mmm* already.'], T: ['It doesn’t need a T.', 'I had mine at breakfast.'], H: ['No. That’s nearly *mine*.', 'It’d only make it breathe out.'], hat: ['It’s addressed to O. Vole. That isn’t.', 'I’m not allowed to leave it with a *neighbour*.'], conker: ['I promised I’d bring it back.', 'I’m not wasting a forty-sixer on that.'], D: ['That’s borrowed. I’m not leaving it lying about.', 'No D wanted there.'], dletter: ['It’s not addressed to that.', 'It’s for me. I signed for it.']
};
}
