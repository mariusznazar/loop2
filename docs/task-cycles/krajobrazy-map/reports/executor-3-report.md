# Report — executor of slice 3, task krajobrazy-map

- **Status:** done
- **Commits:** `e467f76839f430f005af6ee3c3a56e598c2eafc8` "refactor: :recycle: hold the landscapes as tables of kinds and layouts" (base 1c0f191e, not pushed)

## Files changed (added / removed)

- `src/browser/sim/data/scene-landscape.ts` 84 / 19
- `src/browser/drawings/drawings-list.ts` 46 / 23
- `src/browser/view/scene-host.ts` 3 / 6
- `src/browser/view/stage.ts` 6 / 2
- `tests/view/scene-landscape.test.mjs` 120 / 1
- `tests/view/drawings-list.test.mjs` 71 / 10
- `guidelines/coding-content-data.md` 6 / 0

## Checks

All exit 0 unless said otherwise.

- `npm test -- tests/view/scene-landscape.test.mjs` (15 pass, run again after the lint fix)
- `npm test -- tests/view/drawings-list.test.mjs` (15 pass)
- `npm test -- tests/view/scene-host.test.mjs` (45 pass)
- `npm test -- tests/view/scene-stage-landscape.test.mjs` (4 pass)
- `npm test -- tests/forest-scene.test.mjs` (5 pass)
- `npm test -- tests/sim/map-landscapes.test.mjs` (7 pass)
- `npm test -- tests/sim/content-identifiers.test.mjs` (6 pass)
- `npm test -- tests/invariants/test_simulation_isolation.py` (6 pass)
- `npm test -- tests/quality/test_function_and_file_size.py` (2 pass)
- `npm test -- tests/quality/test_quality_invariants.py` (8 pass)
- `npx eslint` on the six changed code and test files: first run exit 1 (`'_' is defined but never used` in `scene-landscape.test.mjs:142`), fixed, then exit 0.
- `npx prettier --check src tests`: exit 0. `npx prettier --check` on `guidelines/coding-content-data.md`: exit 1; the base version of the file fails the same way, so it was left as it is.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, 18 errors after the change against 19 before it (the removed one is the old D-314 quotation). No line names a file of this slice other than `tests/view/scene-host.test.mjs:530` (a D-316 quotation that this slice did not touch; it stands on the base).
- The same check without the switch: exit 1, 21 errors against 22 before.
- Not run: the full gate (rule of this session); mutation tests (no simulation logic changed, only data and types).

No test was written to fail first: the three layout checks are shown to fail on made-up faults inside their own cases (another kind; the same elements reordered with other plaques; a layout shared and a layout unused).

## Own-work check

Requirement most likely unmet: "The list still holds every picture that the scene may load, of every kind", since the list now reads layouts and not the picture exports. Check: the case "every picture the scene loads is on the list" in `tests/view/drawings-list.test.mjs`, which compares `SCENE_PICTURES` with the list's loads. It passed.

## Walk

The change alters no behaviour a user sees in the running product: the host gives the stage the same 22 trees and tile, and the drawings list has no page on this branch.

## Observations and choices

- **The drawings page branch is not merged here.** `task/strona-przegladu-rysunkow` is not in this branch, so no file of it was changed. Read without writing (`git diff HEAD...task/strona-przegladu-rysunkow`): it adds `kind` to `DrawingRow` in `drawings-list.ts`, including in the row `landscapeGroup` returns. Whoever merges second must add `kind: "landscapes"` to the rewritten row. Its `drawing-unit.ts` uses `StageLandscape`, whose shape is unchanged.
- **Host's landscape.** `scene-host.ts` builds it from the exports `SCENE_FOREST` and `SCENE_SNOW`. Rejected: the first entry of `SCENE_LAYOUTS`, which with partial tables needs a non-null assertion and rests on the order of the data. Slice 7 replaces it. Cost if wrong: one line.
- **Partial tables.** `SCENE_KINDS` and `SCENE_LAYOUTS` are typed `Partial<Record<…>>`. Slice 21 makes them whole.
- **A map of a drawn kind whose layout is not drawn** gets no cell in the list, with no gap shown. Rejected: a "missing" cell, whose shape is for the files a variant lacks. Cost if wrong: one branch in `landscapeGroup`. No test requires every map of a drawn kind to have its layout.
- **Variants** need every picture of the kind (`kind.pictures`), as before every tree picture; for the forest these are the six trees. They replace only standing things, the only elements the stage shape holds until Slice 5.
- **D-314 quotation.** The old sentence is gone; the case of the six tree pictures now quotes the start of the first binding sentence, and a D-622 line beside it holds "holds no size". New cases quote D-314 and D-622.
- **Guidelines.** `coding-content-data.md` got a paragraph on the two tables and the file `landscape-<kind>.ts` of each further kind. Each new such file needs a row in its table.
- **Commit amended** once, before anything was pushed, to take in the lint fix.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, the part on the line `decision:`, for how a quotation must stand.
- `foundations/decisions.md`, D-622 whole, to quote it.
- `src/browser/sim/data/maps.ts` (exports and `composeMaps`), `landscape-words.ts`, `stage-landscape.ts`, `scene-pictures.ts`, `scripts/forest-scene.mjs`, `tests/sim/map-landscapes.test.mjs`: readers of the changed data.
- `git diff` and `git show` of the drawings page branch, for the merge.

## Other places that state what changed

Searched with `\s+` between words over the files git tracks (without `.the-way`): `SCENE_LANDSCAPES`, `SceneLandscape`, "list of landscapes", "lista krajobrazów", "landscape list", "landscapes of the scene", `scene-landscape.ts`; also "krajobraz|landscape" in the `loop2-scene-art` skill and `README.md`. No place left states the old list. `foundations/decisions.md:5555` ("The landscapes of the scene …", D-271) speaks of where the drawings come from and does not change. Code taken over: none.

## Working copies

`.runs/executor-3/` (the edit script, logs, a base copy of the guideline file): removed.

## Unread material

none

## Searches not found or unclear

none
