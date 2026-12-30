# Fix of the findings of the review of slice 16

**Status:** done

## Findings

1. **The place of those fed lies over the herb and mushroom props, against D-1097.** Fixed by the reviewer's second option, as the orchestrator chose it: the place stays.
   - D-1097 now reads "so that a campfire and the props of the resources that their map holds may stand there with them", written by `.the-way/elements/decisions/skill/SKILL.md`.
   - The comment of `SCENE_FED` says the same and that a map of those fed holds neither herb nor mushroom.
   - `tests/view/fed-pictures.test.mjs`: the second test is renamed and its `decision:` quotation follows the new sentence; it also checks, over `MAPS`, that no map with `fed` holds a resource whose prop takes a column of those fed (no map holds `fed` yet, so the list is empty today). The new third test lays `fed` with stick, herb and mushroom on `forest` and finds `forest herb` and `forest mushroom`, not the stick: the same function fails for such a map. The file header says the same.
2. **D-1097's Verification says no test checks any part.** Fixed: it now names as unchecked that those fed are shown only while the character stands on their tile, and that each shows the picture its own satiety gives. The pair of examples is unchanged.

## Foundation entry

- D-1097, marked `the cycle's` (the narrowing is the fix's, not a row's).
  - English: a campfire and the props of the resources of their map may stand on the tile with those fed, so a map of those fed holds no herb and no mushroom.
  - Polish: Z wędrowcami na kafelku mogą stać ognisko i przedmioty zasobów ich mapy, więc mapa z wędrowcami nie ma ziół ani grzybów.
- The search for other places of the old wording ("may stand there with them", "props may stand") over `foundations/`, `src/`, `tests/`, `guidelines/`, `.claude/` found the decision and the one test line only.

## Files and commit

Commit `62685f781`: `foundations/decisions.md` (+2 -2), `src/browser/sim/data/scene.ts` (+4 -3), `tests/view/fed-pictures.test.mjs` (+45 -11).

## Checks

All on the committed content, unless said otherwise.

- `npm run build`: exit 0.
- `node --test --test-concurrency=2 tests/view/fed-pictures.test.mjs tests/view/scene-pictures.test.mjs`: 18/18 pass.
- `npx prettier --check` on the test (and on `scene.ts` before the header of the test was rewrapped): clean. `npx eslint` on the two files: exit 0.
- `python -B -m unittest tests.quality.test_function_and_file_size` (through `heavy.py`, `PYTHONPATH=tests/invariants`): 2 tests OK, exit 0.
- `python -B .the-way/elements/common/foundation_check.py` (after the commit's content was final): exit 1, only the two D-466 errors (`tests/sim/data.test.mjs:186`, `tests/view/map-lines.test.mjs:83`).
- Not run: `npm test`, the other tests.

## Own-work check, reach, copies

- Read the diff against the two findings; no code of the product changed beyond a comment.
- Nothing beyond the dispatch.
- Working copies: `.runs/fix-16/` held one log, removed.

## Other places that state what changed

The comment of `SCENE_PROPS` ("every prop has a place no other takes ... so that a new map is a change of data alone (D-18)") speaks of the props among themselves and was left. For a map of those fed with herbs or mushrooms D-18 no longer holds by data alone: that is the accepted cost of the second option, and `SCENE_FED`'s comment states it.

## Unread material, searches

- Unread: none needed beyond the findings file, `fix.md`, the decisions skill and the files it names, and D-622, D-1090, D-1097. The examples' other entries: WAY-03 only, the one `examples.md` names.
- Searches not found or unclear: none.

## Choices

- The test checks columns only, not lines: the props and those fed stand on the same lines, so columns decide. A check of opaque pixels was rejected as costing picture decoding for no different answer today.
- D-622 was not edited: its "in the way of the place of a furnace" says what a layout keeps clear, not over which props the place may lie.

**Defects left uncorrected:** none
