# Executor report, slice 6 (krajobrazy-map)

**Status:** done

## Commit and files
Commit d21a508b "feat: :sparkles: find the landscape of a map and take the plaques' points from its layout" (not pushed). Added/removed lines:
- guidelines/coding-browser-module.md 1/0
- src/browser/sim/data/scene.ts 4/7
- src/browser/view/map-landscape.ts 33/0 (new)
- src/browser/view/scene-moments.ts 16/5
- src/browser/view/scene-timeline.ts 2/2 (comments only)
- tests/view/map-landscape.test.mjs 45/0 (new)
- tests/view/scene-landscape.test.mjs 5/4
- tests/view/scene-picture.test.mjs 1/5

## Checks
- Failing run first (stub unit): `npm test -- tests/view/map-landscape.test.mjs` exit 1, 0 pass, 4 fail.
- `npm test -- tests/view/map-landscape.test.mjs` exit 0 (4 pass)
- `npm test -- tests/view/scene-picture.test.mjs` exit 0 (83)
- `npm test -- tests/view/scene-landscape.test.mjs` exit 0 (25)
- `npm test -- tests/view/scene-timeline-moments.test.mjs` exit 0 (25)
- `npm test -- tests/sim/content-identifiers.test.mjs` exit 0 (6)
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` exit 1, 18 errors (lost quotations of D-316, D-551, D-552, D-553); output identical (`diff` exit 0) to the run on the base f2b0dda2, so no new line.
- `npx eslint` on the changed TS and test files: exit 0.
- `npx prettier --write` on the changed view and test files and the guideline: all unchanged.
- Extra: `node --test --test-concurrency=3` over the tests/view files that mention discovery, scene-picture, scene-timeline, scene-host or sceneDrawing: 1051 pass, 1 fail. The failure is `tests/view/scene-marks.test.mjs` "a full and a small flame under a made-up address light the snow, and the grey one does not". It fails on the base too: `npm test -- tests/view/scene-marks.test.mjs` on f2b0dda2, exit 1, 8 pass, 1 fail, same case. Not this slice's; not touched.
- Not run: full `npm test` (rule of the session).

## Own-work check
Requirement most likely missed: "view code names no kind and no map" and the content-identifiers invariant, since the stand-in is the forest and `forest` is a map's identifier. Check: content-identifiers test, exit 0. The unit names only the layout key `forest1` and takes the kind from the layout.

## Walk
Alters no behaviour a user sees: the only drawn kind is the forest, every other map gets the stand-in forest with the same two points (120, 50) and (265, 50), so every plaque moves as before. No walk, no browser.

## Choices
- `mapLandscape(map, tables = the data's tables)` answers `StageLandscape` (type from stage.ts, type-only import). The tables parameter lets the stand-in test hold after later slices draw more kinds; rejected: testing against real tables only, which breaks when the kind used as "not drawn" is drawn.
- The stand-in is chosen by the kind alone. A drawn kind whose layout is missing throws rather than showing the forest, as the sentence of the task limits the stand-in to a kind with no landscape. Cost if wrong: an error on such a map instead of the forest; the data tests ("every drawn layout used by exactly one map") do not by themselves rule that case out.
- The plaques' use of the layout's points is held only for the forest (the one layout drawn, and also the stand-in): no test can tell it from two points written in scene-moments.ts. I did not mutate the shared tables in a test to force it. A slice that draws a second layout with other points can assert it.

## For later slices
- Slice 21: remove `STAND_IN_UNTIL_THE_LAST_KIND`, its use, and the test "a map whose kind has no landscape..."; the made-up `ridge` case goes with it.

## Other places that state what changed
Searched src, tests, scripts, guidelines, README.md, .claude/skills and foundations for `SCENE_MOMENTS`, `plaques`, "from the forest", "out of the forest", "from the left one", "wrong pine", "two points".
- Changed: comments in scene.ts, scene-moments.ts, scene-timeline.ts; scene-landscape.test.mjs and scene-picture.test.mjs uses of `SCENE_MOMENTS.discovery.from`.
- Named only, still true for the forest: the test title "the plaques of a discovery come out of the forest one after another" in tests/view/scene-timeline-moments.test.mjs:67 (outside Change); the comment about the left and right pine in tests/view/scene-picture.test.mjs (around line 1185).
- Repeat: `landscapeShown()` in src/browser/view/scene-host.ts:113-119 (outside Change) does the same lookup with the same error sentence, fixed on `forest1`. Not merged; the plan's Slice 7 replaces it with `mapLandscape`.

## Reaches beyond the dispatch
- tests/sim/content-identifiers.test.mjs read, to see whether the stand-in may name the forest.
- `StageLandscape` in src/browser/view/stage.ts and `MapDef` in src/browser/sim/data/maps.ts, for the unit's types.

## Working copies
`.runs/executor-6/base` (worktree of f2b0dda2, with `.the-way` and a junction to the worktree's node_modules), logs and an edit script under `.runs/executor-6-*`: all removed, `git worktree prune` run; the junction was removed alone, the real node_modules stayed.

**Unread material:** plan.md and spec.md beyond the passages the handoff names (plan.md searched for the lines of slices 6, 7, 11 and 21, which printed those sections' Goals); guidelines/coding-browser-module.md read only in parts (header, file table, the rules on TypeScript and on names from data), not whole; tests/view/scene-picture.test.mjs (imports, head, lines 1180-1450) and tests/view/scene-landscape.test.mjs (lines 1-110 and 440-530) changed after reading those ranges only, the changes made by exact search.

**Searches not found or unclear:** none
