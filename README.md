# The Unfinished Map

A 3D story adventure for phones, drawn in paper and ink like a moving graphic novel. Hattie Vole, a courier, inherits a map whose blank spaces are eating the real world, and steps inside to finish drawing it, with an ink cat called Quibble for company.

**Where it is now:** chapter one, "Number four, Folding Lane", can be played from start to finish. More chapters are planned.

**Don't read `docs/STORY-SPOILERS.md` or `tools/route.js` before playing.** The first holds the story of the whole game, the second the answers to chapter one.

## Playing

Open `index.html` through any web server, for example `npx serve .`. There is nothing to build. Hold the phone sideways.

- Tap the ground to walk, and tap a person or a thing to deal with it. Tap to move the talk along.
- Satchel, bottom right: take something out, then tap where to use it.
- Map, bottom left, once you have it: steps into the map and back out.
- The lamp, top left, shows what can be touched. The menu, top right, has hints, sound, text size and picture quality.
- The game saves by itself.

## Files

| File | What it does |
| --- | --- |
| `js/ink.js` | the paper and ink renderer: flat colour, hatching, pen lines, and how finished each place is |
| `js/kit.js`, `js/letters.js` | modelling tools, and capitals that stand up as solid things |
| `js/people.js`, `js/cast.js` | bodies, faces, moods and movement |
| `js/sets.js` | the places |
| `js/game.js` | walking, cameras, conversations and scene changes |
| `js/scenes/` | what happens in each place |
| `js/sketch.js` | drawing with a finger |
| `js/ui.js`, `js/items.js`, `js/audio.js`, `js/core.js` | buttons and menus, things to carry, sound and music, saving |
| `js/main.js` | goals and hints, title, end card and main loop |

## Testing

These need Node and Playwright.

- `node tools/play.js [width height] [--from step] [--only step] [--shots folder]` plays the chapter with real taps. `--moments` takes a picture of every line.
- `node tools/monkey.js state.json [seconds] [seed]` tries everything on everything at random. `play.js` writes the state files into its pictures folder.

Every model, texture, sound and tune is made in code. three.js is MIT (`js/lib/three.LICENSE.txt`). Londrina Solid and Shantell Sans are under the SIL Open Font License (`fonts/`).
