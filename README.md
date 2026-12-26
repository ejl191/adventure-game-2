# The Unfinished Map

A 3D story adventure for phones, drawn in paper and ink like a moving graphic novel. Hattie Vole, a courier, inherits a map whose blank spaces are eating the real world, and steps inside to finish drawing it, with an ink cat called Quibble for company.

The whole story is here, in four chapters, from start to finish.

**Don't read `docs/STORY-SPOILERS.md` or the `tools/route*.js` files before playing.** The first holds the whole story, the others the answers to the puzzles.

## Playing

Open `index.html` through any web server, for example `npx serve .`. There is nothing to build. Hold the phone sideways.

- Tap the ground to walk, and tap a person or a thing to deal with it. Tap to move the talk along.
- Satchel, bottom right: take something out, then tap where to use it.
- Map, bottom left, once you have it: steps into the map and back out.
- The lamp, top left, shows what can be touched. The menu, top right, has hints, sound, text size and picture quality.
- The game saves by itself. Chapters you have reached can be played again from the title.

## The Android app

`android/` wraps the same files as an app: one small Java activity showing them in a full-screen web view. It asks for no permissions and works with no connection. `android/build.sh out.apk` builds it with the Android build tools and a JDK, without Gradle. The top of the script says what it needs. The signing key is not in this repository, and an update only installs over an older copy if it is signed with the same key.

`node tools/icon.js out.png` takes the picture for the icon.

## Files

| File | What it does |
| --- | --- |
| `js/ink.js` | the paper and ink renderer: flat colour, hatching, pen lines, and how finished each place is |
| `js/kit.js`, `js/letters.js` | modelling tools, and capitals that stand up as solid things |
| `js/people.js`, `js/cast*.js` | bodies, faces, moods and movement |
| `js/sets*.js` | the places, by chapter |
| `js/game.js` | walking, cameras, conversations and scene changes |
| `js/scenes/` | what happens in each place |
| `js/sketch.js`, `js/spell.js` | drawing with a finger, and spelling a word out |
| `js/ui.js`, `js/items.js`, `js/audio.js`, `js/core.js` | buttons and menus, things to carry, sound and music, saving |
| `js/main.js` | title, end card and main loop, and the hints for chapter one (the others are in their chapter's scenes) |

## Testing

These need Node and Playwright.

- `node tools/play.js [width height] [--ch 1 to 4] [--from step] [--only step] [--shots folder]` plays a chapter with real taps. `--moments` takes a picture of every line.
- `node tools/monkey.js state.json [seconds] [seed]` tries everything on everything at random. `play.js` writes the state files into its pictures folder.

Every model, texture, sound and tune is made in code. three.js is MIT (`js/lib/three.LICENSE.txt`). Londrina Solid and Shantell Sans are under the SIL Open Font License (`fonts/`).
