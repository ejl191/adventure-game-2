# The Unfinished Map

A 3D story adventure for phones, drawn in paper and ink like a moving graphic novel. Hattie Vole, a courier, inherits a map whose blank spaces are eating the real world, and steps inside to finish drawing it.

**Where it is now:** an art sample, waiting for approval. There is no story or game to play yet.

Open `index.html` through any web server, for example `npx serve .`. Drag to turn a scene, use the slider to rub it out or draw it in, and compare three looks for the courier and three for the ink creature.

| File | What it does |
| --- | --- |
| `js/ink.js` | the paper and ink renderer: flat colour, hatching, pen lines, and how finished each place is |
| `js/kit.js`, `js/letters.js` | modelling tools, and capitals that stand up as solid things |
| `js/people.js` | the courier, the creatures, moods |
| `js/sets.js` | the town, the inside of the map, and the stages for the cast |
| `js/look.js`, `css/look.css` | the sample page |
| `tools/look.js`, `tools/check.js` | pictures of each scene, and a test that presses every control at five screen sizes (needs Playwright) |

Every model and texture is made in code. three.js is MIT (`js/lib/three.LICENSE.txt`). Londrina Solid and Shantell Sans are under the SIL Open Font License (`fonts/`).
