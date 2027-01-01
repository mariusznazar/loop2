# Report — executor of Slice 6

**Status:** done

## Files and commit

Commit a8b3aeb3abd7e056b3e8e878f5e3001fd0e4899a, `feat(view): :sparkles: show the lynxes without the log on the scene and the drawings page`.

| File | + | - |
| --- | --- | --- |
| `src/browser/drawings/drawings-list.ts` | 23 | 12 |
| `src/browser/view/scene-picture.ts` | 9 | 4 |
| `tests/view/drawings-list.test.mjs` | 40 | 0 |
| `tests/view/scene-fed.test.mjs` | 23 | 55 |
| `tests/view/scene-pictures.test.mjs` | 2 | 0 |

## Checks

Memory free before the builds and tests was about 10 GB.

Written first, run before the source change:

- `npm test -- tests/view/scene-fed.test.mjs`: exit 1. The new lynx case got `fed-log.png` besides the two lynxes.
- `node --test --test-concurrency=2 tests/view/drawings-list.test.mjs` (on the build of the line above): exit 1. The new two-groups case failed with `no group things/wanderers`. The new lair assertion of "the names of the present data" failed too, on my own wrong expected order and name (`Zbocze — niedźwiedzi jar`). The data give `Las — matecznik`, `Las — wykrot`, `Las — trzy niedźwiedzie`, and I corrected the expectation to that. This assertion is not evidence of a red run for the code: the data already listed „Las — wykrot”.
- `node --test tests/view/scene-pictures.test.mjs`: exit 0, run after I had already added the two lynx files to `COMMON`. I did not run it without that addition.

After the change, each as `npm test -- tests/view/<file>`, all exit 0: `scene-fed` 8/8, `drawings-list` 36/36, `scene-picture` 88/88, `scene-pictures` 14/14, `scene-props` 14/14, `fed-pictures` 5/5, `drawings-page` 13/13.

`python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors. ESLint on the five changed files: exit 0. Prettier applied.

Not run: the full suite and `tests/quality` (left to CI by the computer's rules).

## Own-work check

- Requirement most likely missed: "no reader of `FED_GROUP` left in the files of this slice". `grep -n "FED_GROUP\b"` over the five files: no match (exit 1).
- Second risk, the log lost for the wanderers: held by the existing `scene-fed` frame case (`fed-log.png` first) and the new `wanderers` group case, both passing.

## Walk

The change alters what a user sees: the scene on the lynxes' tile and the drawings page.

Where: Windows 11, headless Chromium of playwright-cli 0.1.22 drawing with the graphics card (`--use-angle=d3d11`; I did not read the renderer name, see below), `npm run local` at `https://127.0.0.1:49878`, and the drawings page built by `node scripts/drawings.mjs --build-only`, served at `http://127.0.0.1:<port>/rysunki/`. Computer layout 1280 × 720 and phone layout 360 × 740 with touch. States were composed with the game's own functions (all accepted by `loadSavedGame`) and sent by the save request.

| Case | By what | Verdict |
| --- | --- | --- |
| Both fed: both lynxes "najedzone", no log | screenshot of the scene, both layouts | passed |
| Lynx hungry, kitten fed | same | passed |
| Kitten hungry, lynx fed | same | passed |
| Both hungry | same | passed |
| Campfire on the same tile, lying clear of the lynxes and the character | same, fire with the kitten hungry | passed |
| Running scene in colour with the fire burning | screenshot after „Wznów”, computer layout | passed |
| Drawings page: „wędrowcy” with „pień”, „rysie” without it, each under its name, „Rysiątko, najedzone” | text of the page and screenshots, 1280 wide | passed |
| Drawings page lists the background „Las — wykrot” | screenshot of „Matecznik” | passed |
| Side observation | | no uncaught line in the console; only the 401 of the signed-out account request and a 404 of `/favicon.ico` on the drawings server |

What I did not check:

- The renderer name was not read from the game's canvas. It was read afterwards from a new WebGL2 canvas in a browser started with the same arguments: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU (0x000024A0) Direct3D11 vs_5_0 ps_5_0, D3D11)`. The scene itself was drawn (no `.scene-still`).
- The running (colour) scene in the phone layout: the phone states were looked at paused (grey).
- The third cell of „Matecznik” („Las — trzy niedźwiedzie”) was not in the screenshot; the `drawings-list` test asserts it.
- The drawings page at 360 px with touch was looked at for „rysie” only (page area and scroll width both 360, no scroll to the side); the full `phone-measure.js` was not run on it.
- The scene of the wanderers in the browser: held by tests only.

Nothing fell wrong. No requirement of the task is left to a later slice by this walk. No error outside the task's scope seen.

Screenshot that can be shown (running scene with the fire, the fed lynx and the hungry kitten):

![„Las — wykrot”: rysica najedzona, rysiątko głodne, ognisko, bez pnia](https://github.com/mariusznazar/screenshots/blob/0ca62227b568e5e7143d008c809f9e6f849eedaa/loop2/mapa-z-miesem/wykrot-scene-lynxes.png?raw=true)

## Choices

- The drawings page has one group per group of those fed, with the group ids `wanderers` and `lynxes` as identifiers (in place of the one group `fed`). Rejected: one group with sub-headings, which would show one name only. Cost if wrong: the identifiers would need renaming; no variant files hang on them.
- Both groups are cropped round the middle of the log's place, which all those fed share. Rejected: a middle computed per group.
- The log's group is read from the data (`SCENE_FED.log.group`) both on the scene and on the page.
- The page's test of those fed moved from `scene-fed.test.mjs` to `drawings-list.test.mjs` and now holds both groups. The second test of `scene-fed.test.mjs`, "every picture the scene loads is on the drawings page", was a repeat of "every picture the scene loads is on the list" in `drawings-list.test.mjs` and stood in the removed block, so one copy remains.
- `scene-pictures.test.mjs`: the two lynx pictures added to the written-out common set.

## Reach beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`, `.the-way/task-cycle/change/ui_check.md`: to run the walk.
- `scripts/drawings.mjs`: to serve the drawings page.
- `src/browser/sim/hex.ts`/`saved-game.ts` parts, `sim/fed.ts`, `data/map-rows-*.ts`: to compose the saved states and to read the lair maps' names.
- `tests/view/layout-rules.mjs:66-82`: a place that states the log with those fed; it takes the union of all spots, so nothing to change.

## Other places that state what changed

Searched (rg over tracked files, without `.the-way`): `log first`, `their log`, `with the log`, `wanderers' log`, `without the log`, plus `FED_GROUP`.

Changed: the two doc comments in `scene-picture.ts` and the one of `fedGroup` in `drawings-list.ts`.

Named only, outside my Change:

- `src/browser/view/scene-timeline.ts:249` — "still pictures, the log first" (holds only where the group has the log).
- `src/browser/view/stage-things.ts:2` and `src/browser/view/stage-light.ts:57` — "those fed with their log".
- `tests/view/fed-pictures.test.mjs:112` — "those fed and their log" (about loading, still true).
- `FED_GROUP` readers left for later slices: `catalog-lines.ts`, `fed-lines.ts`, `map-lines.ts`, `status-row.ts`, `terrain-picture.ts`, `tile-list.ts` (all in `src/browser/view/`).

## Working copies

`.runs/executor-6/` (composed states, browser settings, send and serve scripts, screenshots, and a clone of `mariusznazar/screenshots` for the push): removed. `.playwright-cli/` and `dist/drawings/`: removed. The local game was stopped (`npm run local:stop`), the drawings server stopped and the browser closed.

The screenshot was pushed to the branch `loop2/mapa-z-miesem` of `github.com/mariusznazar/screenshots`, as `loop2-play` gives (D-418, D-419).

## Unread material

none of the guideline files: `coding.md`, `coding-browser-module.md`, `testing.md` and `styleguide-browser-view.md` were read whole, but after the commit and the walk, not before the change; nothing in them asked for a change of the code. Of the foundation: D-1097 and `scene-picture-coverage` whole, `part_map.md` the head of `browser-view` (lines 3-35 in part, the output was cut).

## Note for a later slice

`src/browser/drawings/drawings-list.ts` stands at about 796 of the 800 counted lines of D-425 (counted by dropping blank and comment lines; `node tests/quality/eslint-size-rules.mjs` reports nothing over a threshold). The next change that adds to it will need a move first.

## Changed tests, with the source of each change

- `scene-fed.test.mjs` to `drawings-list.test.mjs`: the page case of one group became the case of two groups, because the task (To do, 2, as the plan's Goal gives it) puts both groups on the page, each under its name. The labels, files, frames and places of the wanderers are unchanged; the places of the lynxes are those of `SCENE_FED`, and „najedzone” follows the neuter gender.
- The removed copy of "every picture the scene loads is on the drawings page": the same check stays in `drawings-list.test.mjs`.

## Searches not found or unclear

none
