# Executor 12: the tests of the scene hold the look of the four orders

**Status:** done

## Commits and files

Base `be9bbaa4`. One commit:

- `5d35d263` test: hold the frost and the backgrounds of the four order maps
  - `tests/view/scene-frost-contrast.test.mjs` +7 / -3: four rows of measured ground, and the date in the comment
  - `tests/view/drawings-list.test.mjs` +25 / -6: the background cells of the four kinds that got an order map; the variant cell of the forest moved from index 1 to 2
  - `tests/view/scene-look.test.mjs`: not changed. The four pairs of the new maps (morning/clear, sunset/clear, noon/overcast, dawn/clear) already stand in `JOINED`, and the file passed on the base of the slice.

No layout, time, weather or token changed: the frost stands out by at least 3:1 on every one of the four maps.

## Measured worst ground (streak 0, full streak, completion, death of cold)

| Map | Colours | Lowest ratio |
| --- | --- | --- |
| forestGlade | #87919d #a18c87 #b4893d #718dcb | 3.117 |
| slopeScree | #b38196 #c27d78 #be833b #8d89c4 | 3.086 |
| slopePass | #888fa3 #a38989 #b3883e #738ecf | 3.086 |
| forestWolfTrail | #9b8a9b #ae8585 #b58740 #768cd7 | 3.086 |

Each is the worst over both sizes of the scene (computer and phone layout, density 1), without a campfire (2 shots) and with one in full flame (6 shots, 130 ms apart). Renderer: `ANGLE (NVIDIA, NVIDIA GeForce RTX 3070 Ti Laptop GPU ... Direct3D11)`, headless Chromium of playwright-core; the still picture was absent in every shot.

## How it was measured, and where it differs from the words of the test's comment

The built game on the server of `npm run local` (through `tests/browser/local-game.mjs`), a state composed with the simulation's functions and put by the save request. The probe is `reports/executor-12-probe-measure.test.mjs`.

- **Frost taken out** by setting the body temperature to 37 in the composed state (the frost follows the temperature alone), not by removing its drawing from the page.
- **Clock:** the browser's clock was not held with `page.clock`. The map run was stopped (the player's pause, a completion or a death), so no game minute passed; the pause's CSS grey (`.scene-picture[data-paused]`) was switched off in the page, and every page element other than the canvas was hidden. None of the four maps has falling snow, fog or dust.
- **Phone size:** the screenshot of the canvas is 336 x 153, so the lower band of the mask starts one scene line lower there; the computer size covers that line. No reported worst pixel of a phone shot stands in the bottom rows.

## Control of the method on maps the test already held

Command: the probe with `MAPS_TO_MEASURE=forestEdge,wasteland,slope` (`reports/executor-12-probe-controls.json`), exit 0.

- `wasteland`: all four colours equal the recorded ones.
- `slope`: completion and death of cold equal; streak 0 `#8b8f9f` against `#8c8e9f`, full streak `#a48988` against `#a38988`.
- `forestEdge`: full streak, completion and death of cold equal; streak 0 `#948d95` against the recorded `#8490a3`. The ratio measured, 3.086, is above 3. Cause not verified (a guess: a landscape changed after the measure, or two grounds tie near the minimum). The recorded row was not changed: it is not a map of this slice.

## Checks

| Command | Before the change | After |
| --- | --- | --- |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 1 (3 pass, 1 fail: every cooling map has its ground) | 0 (4/4) |
| `npm test -- tests/view/scene-look.test.mjs` | 0 | 0 (11/11) |
| `npm test -- tests/view/drawings-list.test.mjs` | 1 (29 pass, 3 fail) | 0 (32/32) |
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 | 0 (27/27) |
| `python -B .the-way/elements/common/foundation_check.py` | not run | 0 (0 errors) |
| `npx prettier --check` and `npx eslint` on the two changed files | not run | 0 and 0 |

"Before" is the head of the slice's start, `be9bbaa4`. The three failures of `drawings-list` come from the data of the earlier slices (the forest has a second map), not from this slice; this slice repairs them.

Not run: the full gate (the handoff forbids it on this computer).

Measurement runs (`node --test .runs/executor-12/measure.test.mjs`): the four order maps, exit 0 (`reports/executor-12-probe-orders.log`, `...-orders.json`). Earlier runs of the probe failed while I was fitting it (a composed state the loader refused: the run's minute lower than the required streak, no `minutesByAction`; wrong locator of the end window's close button). These were faults of the probe, not of the product. None of the runs took 15 minutes.

## Own-work check

Requirement most likely not met: "measured on screenshots of the built game the way the comment of that file gives, never estimated", since the probe is new. Check: the same probe on three maps with recorded values. Result: above; 9 of 12 equal, 2 within one channel step, 1 (`forestEdge` streak 0) different. A picture of four of the measured states was looked at (`reports/the screenshot of four measured scene states (not kept in the record)`): colour scene, no frost, no grey, campfire burning, cold layer after the death.

## Walk

The change alters no behaviour a user sees: it changes two test files.

## Reaches beyond the dispatch

To compose and capture the states: `src/browser/view/scene-picture.ts`, `scene-timeline.ts`, `stage-overlay.ts`, parts of `src/browser/sim/saved-game.ts` and `types.ts`, `src/browser/sim/data/scene.ts`, `src/browser/run-screen.css` (the pause's filter), `tests/browser/local-game.mjs` and `known-game.mjs`, `.claude/skills/loop2-play/compose-state.mjs`. For the expected names of the backgrounds: the map names in `src/browser/sim/data/maps.ts`. For the search below: line 214 of `src/browser/tokens.css`. The hooks of this computer also gave the author's rules for scripts and for git.

## Choices

- The two existing cases of `drawings-list` take the variant at index 2. Rejected: picking it by its label `a`, which would be tidier but changes more of the assertions. Cost if wrong: a further forest map moves the index again and the test fails loudly.
- The four backgrounds are asserted in the existing case of the names, with the full list of cells of each kind. Rejected: asserting only that the new name is contained, which would not catch a wrong order. Cost: a further map of these kinds edits the list.
- The rows stand in `WORST_GROUND` in the order of the data.
- One changed expectation in an existing test (`["Las"]` to `["Las", "Las — polana"]`, and the cell index): the cause lies in the data, the task adds a second map of the forest.

## Other places that state what changed

Searched: `scene-frost-contrast`, `WORST_GROUND`, `2026-12-24 in screenshots`, `measured ground`, over tracked files without `.the-way` and `assets`.

- `src/browser/tokens.css:214` (outside my Change, only named): the source comment of `--scene-frost-outline` says the ground of each map the test holds was "measured in the built game in a real browser on 2026-12-24"; four of its rows are now of 2026-12-25. It reads as the record of how the token was chosen.
- `guidelines/styleguide-browser-view.md:1906`, `.claude/skills/loop2-scene-art/SKILL.md:578` and its copy `.agents/skills/loop2-scene-art/SKILL.md:578`: they name the test and ask for a new measure after a change; still true.

Repeats of code: none taken over.

## Working copies and limits

- `.runs/executor-12/` held the probe, a helper that tried the composed states, screenshots, logs and a copy of `dist/browser/sim/saved-game.js`; removed. The probe, the log, the two result files and the picture are in `reports/`. To run the probe again, put it back two levels under the worktree's root (its imports are relative).
- For one diagnosis I changed one line of the built `dist/browser/sim/saved-game.js` to print where it refuses, and restored it; later `npm test` runs rebuilt `dist`.
- The local game's directories under `.runs/local-start/` are gone.
- Free memory was read once, before the first run (about 21 GB), not before every run; test runs and browsers went one at a time, outside the shared queue (single test files).

## Unread material

none

## Searches not found or unclear

- The handoff and the test's comment say "the clock held" and name no script or recipe that produced the recorded values, so the probe was written anew.
