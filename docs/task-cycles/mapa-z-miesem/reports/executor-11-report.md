# Executor report — Slice 11

- **Status:** done with concerns
- **Commit:** 8c3a30818b659b6766d026a983e8ae8ba58c0a55 (on 8ab2a66dd)
- **Concern:** `tests/view/maps-who.test.mjs` stands in the slice's *Checks* but not in its *Change*; it fails 11/13 on the base and still does. See "Failing tests".

## Files changed (added / removed: 36 / 27 in total)

| File | Lines changed (git diff --stat) | What |
|---|---|---|
| `tests/view/map-catalog.test.mjs` | 40 | counts 7→8 waiting, 50→51, Las 24→25, empty places 22→23 (48→49), dimmed 9→10, names 11→12, „Las — wykrot” in lists and hrefs |
| `tests/view/map-lines.test.mjs` | 13 | `forestUprooted` in the data's order and behind „Las — wataha”; „gulasz” among what „Las — rozstaje” keeps out |
| `tests/view/maps-screen.test.mjs` | 4 | Las 24→25 |
| `tests/view/scene-frost-contrast.test.mjs` | 4 | `forestUprooted: ["#86909f", "#9e8b88", "#ba8538", "#7a8dcb"]` and the comment |
| `tests/view/knowledge-card-facts.test.mjs` | 2 | „Las — wykrot” in the wolf's „Skąd” |

No assertion weakened, removed or skipped. Causes of the changed expectations are in the requirement: To do, 1 (the map), and To do, 7 with D-1092 (the stew does not enter a map with those fed, „Las — rozstaje” too).

## Checks

Before the runs: 11.0 to 11.7 GB of memory free.

| Command | Base (8ab2a66dd) | After |
|---|---|---|
| `npm test -- tests/view/map-lines.test.mjs` | fail, 25/27 | exit 0, 27/27 |
| `npm test -- tests/view/map-catalog.test.mjs` | fail, 9/16 | exit 0, 16/16 |
| `npm test -- tests/view/maps-screen.test.mjs` | fail, 4/5 | exit 0, 5/5 |
| `npm test -- tests/view/maps-who.test.mjs` | fail, 11/13 | exit 1, 11/13 |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | fail, 3/4 | exit 0, 4/4 |
| `npm test -- tests/view/knowledge-card-facts.test.mjs` | fail, 13/14 | exit 0, 14/14 |
| `npm test -- tests/view/knowledge-card.test.mjs` | pass, 7/7 | exit 0, 7/7 |
| `npm test -- tests/view/knowledge-view.test.mjs` | pass, 15/15 | exit 0, 15/15 |

`npx eslint` on the five changed files: exit 0. `npx prettier --check` on them: exit 0. No check command ran longer than 15 minutes.

## Failing tests

`tests/view/maps-who.test.mjs`, two cases, failing on the base as after the change, so by `slice.md` no failing check of this slice:

- line 170, „with a character picked a map only somebody else solved says so on its strip and in the lists…”: expects „Kuba: 1 z 24”, gets „Kuba: 1 z 25”.
- line 463 (comment at 449, „twenty-four maps”), „with a character picked the bar of a region and the counter of a region in „Postęp”…”: expects „· Kuba: 1 z 24”, gets „· Kuba: 1 z 25”.

The cause is the new map in „Las”. Slice 5's *Goal* does not name this file among those it leaves failing, and a search of `plan.md` for `maps-who` finds it only in this slice's *Checks*: no slice holds it in its *Change*, so the CI run will fail on it unless the orchestrator sends someone to it. The fix is 24→25 at lines 170 and 463 and „twenty-five” at line 449. I did not make it.

## Measurement of the ground

- Way: the latest one the test's comment gives. Built game (`scripts/local-start.mjs` through `tests/browser/local-game.mjs`), one headless Chromium, density 1, the graphics card (`ANGLE (NVIDIA GeForce RTX 3070 Ti Laptop GPU, Direct3D11)`, no still picture), both sizes (computer 1280 × 720, canvas 672 × 304; phone 360 × 740, canvas 336 × 152), with and without a campfire, 4 screenshots each, body at 38 °C (no frost), everything but the canvas hidden (badge and end window included), outer 16 scene pixels (32 screenshot pixels at the double size).
- The four states were composed as saved games and accepted by `loadSavedGame`, not played. „Wznów” was pressed where the page offered it; the completed and dead runs stand. The full streak has the fed count at 0 so that the run does not complete.
- Worst colour and its better contrast: streak 0 `#86909f` 3.086; full streak `#9e8b88` 3.086; completion `#ba8538` 3.085; death of cold `#7a8dcb` 3.085. All at least 3:1.
- Probe kept beside this report: `executor-11-measure.mjs` and its output `executor-11-measured.json`. To rerun, copy the script as `.runs/<dir>/measure.mjs`, set its output paths, and run `node --test` on it from the worktree root after a build.

## Own-work check

Requirement most at risk: the four colours are those of the new map's scene and not of a hidden or wrong picture. Check: the renderer and `still: false` read from the canvas at each screenshot, and two of the saved screenshots looked at (computer completion with fire; phone after a death of cold): the scene of the hollow under the roots with gold, and with the cold layer, nothing over the canvas. The lynxes do not show in them, since the character stands away from their tile.

## Walk

The slice alters no behaviour a user sees: it changes only tests.

## Adaptations and choices

- The measure script replaces `chromium.launch` to start the helpers' browser with the graphics card's arguments (rejected: the helpers' default headless drawing, which the play skill says proves nothing of the look). Cost if wrong: the colours differ from a software drawing.
- States composed rather than played (rejected: 360 minutes of play for each). Cost if wrong: a state the game would draw differently after real play.

## Reaches beyond the dispatch

- `plan.md`: search for `maps-who` and slice headings, then the sections of Slices 5 and 12 — to tell whether the `maps-who` failure was announced and whose it is.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`, `tests/browser/local-game.mjs`, `tests/browser/known-game.mjs` — to run the game and compose the states.
- `src/browser/sim/saved-game.ts` (the load of a map run), parts of `types.ts`, `scene-moments.ts`, `scene-timeline.ts`, `scene-picture.ts`, `data/scene.ts` — for the fields of the four states.
- `task.md` read whole, where the handoff named lines 27-30.

## Working copies

`.runs/executor-11/` of the worktree (measure script, state check, logs, screenshots): removed. The local game and the browser ended with the script, which removes its database under `.runs/local-start/`.

## Other places that state what changed

Searched the tracked files (without `.the-way` and `assets`) for „z 24”, „z 50”, „twenty-four maps”, „fifty maps”, „50 maps”, „fifty of the data”. Changed only in the files of *Change*. Named only, outside my *Change*:

- `tests/view/maps-who.test.mjs:170`, `:449`, `:463` (above; in no slice's *Change*).
- `tests/view/catalog-lines.test.mjs:126,138,139,423,424,453,533,542` and `tests/view/region-strips.test.mjs:182,196` (Slice 12).
- `.claude/skills/loop2-balance/SKILL.md:481,983` and `.agents/skills/loop2-balance/SKILL.md:481,983`, „50 maps” (the first is a quoted output of a check; for Slice 14 or the slice that measures to judge).

## Unread material

`guidelines/styleguide-browser-view.md`: read lines 1-1118; lines 1119-1428 not read.

## Searches not found or unclear

- The slice's *Checks* holds `tests/view/maps-who.test.mjs`, which is in no slice's *Change* and is not among the failing files Slice 5 names.
