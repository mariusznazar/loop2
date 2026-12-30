# Report — executor of slice 16

**Status:** done with concerns

## Commits and files

Commit `d8b0add03` — feat: give the wanderers their pictures and their place in the data of the scene (base `93fa6694f`).

| File | +/- |
| --- | --- |
| `assets/sprites/fed-old-man.png` (new, 2 frames of 21 x 34) | binary |
| `assets/sprites/fed-girl.png` (new, 2 frames of 21 x 28) | binary |
| `assets/sprites/fed-log.png` (new, 45 x 10) | binary |
| `src/browser/sim/data/scene.ts` | +36 / -0 |
| `src/browser/view/scene-pictures.ts` | +3 / -0 |
| `tests/view/fed-pictures.test.mjs` (new) | +83 |
| `tests/view/icons.test.mjs` | +3 / -0 |
| `tests/view/scene-pictures.test.mjs` | +4 / -1 |
| `README.md` | +1 / -1 |

`SCENE_FED` holds `log`, `people.oldMan`, `people.girl` (each `{ picture, place }`), `frames: { fed: 0, hungry: 1 }`, `mageAt: 144`, `mageFaces: "right"`. Places: log x 192, old man x 196, girl x 220, all on `y: SCENE.groundLine`.

## Checks

- `npm run build`: exit 0.
- Written first, failing: `node --test --test-concurrency=2 tests/view/fed-pictures.test.mjs`, exit 1 with `scene-pictures.ts` unchanged: "the scene loads the pictures of those fed" failed on `fed-log.png` (the expected reason). The size case also failed in that run, but for a fault of the test itself (a URL passed to `decodePng`), fixed afterwards; it was not seen failing for a product reason. After: exit 0, 3 of 3 pass.
- `node --test --test-concurrency=2 tests/view/fed-pictures.test.mjs tests/view/icons.test.mjs tests/view/scene-pictures.test.mjs tests/view/scene-furnace.test.mjs`: exit 0, 67 of 67.
- `python -B -m unittest tests.invariants.test_sprite_file_content tests.quality.test_function_and_file_size` (PYTHONPATH=tests/invariants, through the heavy queue): exit 0, 8 tests.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors, both `D-466` quotations (`tests/sim/data.test.mjs:186`, `tests/view/map-lines.test.mjs:83`). The same 2 errors and exit 1 on the base: not this slice's.
- `node --test --test-concurrency=2` of `tests/view/` `drawings-list`, `scene-picture`, `scene-timeline`, `held-things`, `standing-figure`, `scene-marks`, `held-iron-pickaxe-work`, `scene-props`: exit 1, 198 of 201 pass. The 3 failures:
  - `drawings-list.test.mjs`, two cases "every picture the scene loads is on the list" (the three `fed-*` files missing from the page): announced by the Goal, until slice 23.
  - `scene-picture.test.mjs`, "the badge shows the icon of the action ... for each action" (`TypeError ... reading 'name'` in `badgeWords`): **fails on the base too** (87 of 88 there). Not this slice's and not announced in my section; a later slice or a fix has to take it.
- prettier and eslint on the changed source and test files: clean.
- `npm test`: not run (rule of this computer). No check ran over 15 minutes.

## Own-work check

Requirement most likely unmet: the drawings are those of the chosen sketch, at its scale and laid on one another as in it. Check: the three PNGs composed at the places of `SCENE_FED` compared pixel by pixel with `chosen(False)` and `chosen(True)` of the sketch script. Result: 0 differing pixels of 959 (fed) and of 739 (hungry). Also looked at them on `forest-scene.png`; they read as on `wedrowcy-wybrani.png`.

## Walk

No walk: the scene does not draw those fed yet (this slice adds data, files and loading only), so no screen changes. The one effect a user could meet is three more files in the common set of the scene.

## Concerns

1. **D-1097 Verification is now stale.** It says "No invariant and no test checks any part of this decision", while `tests/view/fed-pictures.test.mjs` carries two `decision: D-1097` lines (a picture for fed and one for hungry in the data; a place of their own beside campfire and props). `foundations/decisions.md:15271-15285` is not in my Change. The rest (only on their tile, each by its own satiety) stays unchecked.
2. **`scene-picture.test.mjs` badge case is red on the base** (above).
3. **For the slice that lays `forest4` and draws the fed:** they take columns 192 to 241 of the frame, up to line 136. The layout must keep them clear; `tests/view/layout-rules.mjs` holds such a rule for the furnace only. Draw the log first. The girl and the man share the frame numbers of `SCENE_FED.frames`.
4. **Room against the props.** The place clears the campfire, sticks, bush and moss (the resources the task gives this map). It covers the columns of the herb (192 to 210) and the mushroom (233 to 249), so a later map with those fed and either resource would need another place; no free stretch among the eight prop places is 49 columns wide.

## Choices

| Choice | Rejected | Cost if wrong |
| --- | --- | --- |
| One picture per person with two frames (fed, hungry), as the furnace's cold and burning | Four files | the data's shape changes before the drawing slice |
| The log a picture of its own, drawn first | Baked into each person | it would be drawn twice and the Change names three files |
| All three reach to the same line, `SCENE.groundLine` (the Goal: "on the ground line"; the sketch sets them on the cook's line); the log and the man carry transparent rows below (3 and 1) | A line of its own for each, which the far scale would pull apart; line 132 of the furnace | one number per spot |
| "The depth" is the line `place.y`, as for the furnace; no separate field | A `depth` field | a field added |
| `mageAt: 144` (the clearing's middle), facing right | Standing on their right | two numbers |

## Adaptations

- `tests/view/scene-pictures.test.mjs` is not in the slice's Change but holds the written-out common set and is in the slice's Checks: the three files added to it. Cause: the Goal has the scene load them with the common set.
- No invariant test changed. In `icons.test.mjs` the lists of icons already held the four icons (`feed` and `walkToWanderers` in `PLATE_OF`; the rest come from the data), so only `PACK_OF_SPRITE` changed.

## Other places that state what changed

Searched: `SCENE_FURNACE`, `furnace.png`, `SCENE_PICTURES`, `picturesOfScene`, `createScenePictures`, `held-iron-pickaxe`, `fire-small`, "common set", "both flames" (with `\s+`).

- Changed: `README.md` point 2; `tests/view/icons.test.mjs` `PACK_OF_SPRITE`; `tests/view/scene-pictures.test.mjs` `COMMON`.
- Named only, outside my Change: `foundations/decisions.md` D-1097 Verification (concern 1); `guidelines/testing.md`, recipe "integration test", field Files (about line 545), which lists the `tests/view/` files that read picture files of the game and does not name `tests/view/fed-pictures.test.mjs`.
- `.claude/skills/loop2-scene-art/SKILL.md` about line 593 gives the layout rule of the furnace and none for those fed; not stale, a candidate for the layout slice.
- Code taken over: none. `SceneFedPlace` is a `Pick` of `SceneSpot`, which itself requires `mageAt` for each spot, where those fed have one for the group.

## Reach beyond the dispatch

`.claude/skills/loop2-scene-art/SKILL.md:586-597`; `tests/view/scene-pictures.test.mjs`, `scene-furnace.test.mjs`, `layout-rules.mjs`, `png-pixels.mjs`; `src/browser/view/stage-light.ts`, `scene-picture.ts` (where a line becomes depth); `.the-way/elements/decisions/template.md` (the form of a `decision:` line); task lines 27-50 (the map's resources); D-550, D-552 (what the common set holds).

## Working copies

`.runs/executor-16/` (the composing script, preview pictures, logs, and a detached worktree `.runs/executor-16/base` of the base, made twice and removed each time): all removed. The composing script is kept as `reports/executor-16-compose.py` (it reads the sketch scripts, outside the repository, and writes the three PNGs). The sketch directory was only read; nothing written there.

## Unread material

None of the files the Read list names was left unread in the ranges it gives. `task.md:30-33` as the handoff quotes it. The plan was not opened.

## Searches not found or unclear

- The Goal says the lists of the icons in `icons.test.mjs` hold the four new icon files as if to be added; they already did.
- "The place on the ground line ... and the depth" does not say which line; see Choices.
