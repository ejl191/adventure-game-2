'use strict';
/* What can go in the satchel, and what to say when it is used on the wrong thing. */
{
const S = window.UM, K = '#1b1a2c', B = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`, svg = p => `<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`;
const letter = c => svg(`<g ${B}><path d="M${{ S: '45 21 41 10 22 9 18 20 22 33 38 36 40 43 34 47 27 41 16 45 21 55 42 57 50 45 46 31 30 27 28 21 34 18 37 23', B: '17 9 38 9 47 18 41 30 50 41 42 55 17 55', E: '17 9 47 9 46 20 29 20 29 27 42 27 42 37 29 37 29 44 48 44 47 55 17 55' }[c]}Z" fill="#c98a1c" transform="translate(3 3)"/><path d="M${{ S: '45 21 41 10 22 9 18 20 22 33 38 36 40 43 34 47 27 41 16 45 21 55 42 57 50 45 46 31 30 27 28 21 34 18 37 23', B: '17 9 38 9 47 18 41 30 50 41 42 55 17 55', E: '17 9 47 9 46 20 29 20 29 27 42 27 42 37 29 37 29 44 48 44 47 55 17 55' }[c]}Z" fill="#f2c765"/>${c === 'B' ? '<path d="M28 19h7v7h-7zM28 37h9v9h-9z" fill="#fbf3dc"/>' : ''}</g>`);
S.icons = {
  letter: svg(`<g ${B}><path d="M7 17 56 13 58 47 9 51Z" fill="#fffaf0"/><path d="m8 18 26 18 22-22" fill="none"/><path d="M44 37h8v8h-8z" fill="#e5452f"/></g>`),
  parcel: svg(`<g ${B}><path d="M8 24 34 14 57 23 56 46 32 56 9 45Z" fill="#d9a55c"/><path d="m8 24 24 9 25-10M32 33v23" fill="none"/><path d="m21 19 24 9v22M44 18 20 28v22" fill="none" stroke="#fbf3dc"/></g>`),
  tube: svg(`<g ${B}><path d="M12 44 42 10 54 20 24 55Z" fill="#33507a"/><path d="m39 13 5-6 13 11-5 6ZM9 41l13 12-4 5L5 46Z" fill="#f3c84b"/><path d="M26 41c-3 5-1 8-5 10" stroke-width="5"/></g>`),
  string: svg(`<g ${B} fill="none"><path d="M20 22c14-14 34 4 22 16S8 44 14 30s32-14 34 2-22 26-30 12" stroke-width="8"/><path d="M20 22c14-14 34 4 22 16S8 44 14 30s32-14 34 2-22 26-30 12" stroke="#fbf3dc" stroke-width="3.5"/></g>`),
  can: svg(`<g ${B}><path d="M22 26h24l2 28H20Z" fill="#6fa7a0"/><path d="M46 46 57 28" stroke-width="7"/><path d="m53 24 8 5" stroke-width="6"/><path d="M21 48C4 50 4 26 21 30M24 26c0-14 20-14 20 0" fill="none"/></g>`),
  S: letter('S'), B: letter('B'), E: letter('E'),
  pole: svg(`<g ${B}><path d="M14 52 46 8l6 4-32 44-9 3Z" fill="#fffdf4"/><path d="m22 41 6 4-7 9-6-4ZM36 21l7 4-8 11-6-4ZM46 8l6 4-3 5-7-4Z" fill="#e5452f"/></g>`)
};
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
S.NO = {
  letter: ['It’s addressed to number four. I deliver to doors, not to that.', 'Wrong address.'], parcel: ['I ought to open it first.'], string: ['It doesn’t need tying up.', 'Save the string.'], tube: ['It’s the lid that wants opening.', 'The cap’s stuck. That won’t unstick it.'], can: ['It doesn’t need watering.', 'It’s wet enough.'],
  S: ['It doesn’t need an S. It’s only got one of itself.', 'I’d be making it plural for no reason.'], B: ['There’s no B in that. I checked.', 'It would only fall off.'], E: ['It’s spelled perfectly well without.', 'No E wanted there.'], pole: ['That doesn’t need measuring.', 'It’s straight. That isn’t. We’ll leave it there.']
};
}
