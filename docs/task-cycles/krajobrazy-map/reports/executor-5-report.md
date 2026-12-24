# Report — executor of slice 5, krajobrazy-map

**Status:** done with concerns (one adaptation outside *Change*; one test and the foundation check fail on the base too)

## Commits and files

- `c5c7636c` refactor: give the stage a whole layout with its kind
- `f2b0dda2` feat: draw every part of a layout on the stage

Added / removed since 9a6283c3: `src/browser/view/stage-landscape.ts` 187/62, `src/browser/view/stage-light.ts` 32/11, `src/browser/view/stage.ts` 3/7, `src/browser/view/scene-host.ts` 16/4, `src/browser/drawings/drawings-list.ts` 37/20, `tests/view/drawings-list.test.mjs` 63/4, `tests/view/scene-stage-landscape.test.mjs` 314/7, `tests/view/scene-host.test.mjs` 5/5 (outside *Change*, see Adaptations).

## Checks

Final code, each exit 0: `npm test -- <file>` for `tests/view/scene-stage-landscape.test.mjs`, `tests/view/scene-stage-shader.test.mjs`, `tests/view/scene-host.test.mjs`, `tests/view/scene-view.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/invariants/test_design_token_sources.py` (all the slice's *Checks*).

Also exit 0, run before the last edit of `scene-stage-landscape.test.mjs` alone (its comments and one test's columns): `scene-host-failures`, `scene-host-page`, `tests/sim/content-identifiers.test.mjs`, `tests/forest-scene.test.mjs`, `tests/quality/test_function_and_file_size.py`; ESLint on every changed file; the typecheck.

Failing run of the tests written first, after `c5c7636c`: `npm test -- tests/view/scene-stage-landscape.test.mjs` exit 1. Of the twelve new tests eleven failed: eight on an assertion, and the three of marks on a missing mesh (`TypeError`, no mark was drawn), so those three were not seen failing on an assertion then; the breaks below did that for two of them. The twelfth, of what the landscape gives back, passed already. The new test of `drawings-list.test.mjs` was written after its code and not seen failing.

Breaks tried by hand, each making the landscape test exit 1: the shadow floor at line 122 and at 119; marks unsorted; fog on strips; the ground's end ignored; a mirrored mark not mirrored. The first form of the test of the bush's shadow did NOT fail with the floor at 122, so it was strengthened (see Problems).

Failing on the base too, measured in a worktree of 9a6283c3:

- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 1 before and after, the same two findings at line 340 of `src/browser/drawings/drawings-list.ts` (the key names "grey" and "mark" in `Pick<Stands, …>`). Not of this slice and not in its *Checks*, but it guards `browser-view-token-values`, so CI will be red until someone settles it.
- `foundation_check.py`: 21 errors before and after, none in a file of this slice's tests of the landscape.

Not run: the full `npm test` (the handoff forbids it).

## Own-work check

Requirement most at risk: "the forest draws as before", and the new parts really drawn by the graphics card, which no Node test shows. Check: a page that opens the real stage in a browser, at the base and now, and reads the canvas (`executor-5-probe.ts`, `executor-5-probe-server.mjs` beside this report; the server expects `web/`, `base/` and `equal/` as made below).

- Forest with the props and the fire: canvas pixels identical to the base at 672 × 304 (SHA-256 begins 81aee9c8901167c0) and at 336 × 152 (e9cc221889536e9).
- A made-up layout with every part, at both far scales: every part in sight in the right order, shadows over a mark, no GL error, no console message. Pictures: `executor-5-every-perspective.png`, `executor-5-every-equal.png`.
- A layout with nothing standing: the shadow of the bush whole (`executor-5-bare.png`).

The perspective copy was `src` as it stood, `base/` was `git archive 9a6283c3 src`, `equal/` a copy of `src` with `FAR_SCALE` set to `equal`. The images are of a test page, not of the game, and are not for the human.

## Walk

The change alters nothing a user sees: the game still draws the forest alone, pixel for pixel as before. The walk of the new parts, with item 4 of the task's *To do*, is left to Slice 10, as the *Goal* says.

## Adaptations

- `tests/view/scene-host.test.mjs` is in *Checks* but not in *Change*. Its one test of the landscape read `landscape.trees` and `landscape.snow`, which the *Goal* replaces with a whole layout; it now reads `landscape.kind` and `landscape.layout`. Cause: the requirement.

## Choices

- `StageLandscape` is `{ kind, layout }`, the data's own types. Rejected: a flat list of parts with the tile, a second shape for the same thing. Cost if wrong: one type and its readers.
- Strips stand at the farthest distance of the ground, whatever line they end on, and take the daylight but not the fire's light. Rejected: at the distance of their line, where the fire would light a slope that ends near line 110. Cost: one line of code.
- Marks are ordered by their near line. The spec says "from the farthest line" and does not say which of a mark's two.
- On one line things come before walls; the spec gives only the order of the data, and the two are separate lists.
- Walls and things throw shadows and take none on themselves, as trees do today; marks take shadows, as the ground does.
- The floor of the shadows is computed from the props and the fire (their line, height and the sun), which gives line 118 today. Rejected: the number 118 written down, which a new prop would make wrong. Figures are not counted: they stand on line 136, and one 64 pixels tall ends its shadow near line 125.
- `addLandscape` takes the far scale as an optional last argument, as the functions of `scene-depth.ts` do, so tests hold both scales.
- The host names the layout `forest1` until a map finds its own, and a missing one is a fault of the scene at opening, not at import.

## Problems as observed

- Measured: with the floor at line 122 the shadow of today's bush was held all the same, because the picture of the shadows is a rectangle around a slanted ground. A prop as tall on that line in columns 0 to 51 would have lost the end of its shadow. The floor at 118 holds every column whose shadow ends in the frame (19 and on), and the test holds that.
- In the probe a wall at the right side throws its shadow across the whole ground, since the sun stands to the right. For Slice 10 to look at with the ravine's real walls.

## Reaches beyond the dispatch

D-622 (the sentence the new tests quote); `tests/view/layout-rules.mjs`, `tests/view/scene-depth.test.mjs`, `tests/sim/content-identifiers.test.mjs`; `src/browser/view/stage-things.ts` and part of `stage-finish.ts` (draw order, use of `stage-light.ts`); `src/browser/sim/data/scene.ts` (props and fire); `.claude/skills/loop2-scene-art/SKILL.md`; the branches with the drawings page, by search: `drawing-unit.ts` there passes a `StageLandscape` through without reading its fields.

## Working copies

All in `.runs/executor-5/`, removed: scripts, logs, the probe with `base/`, `equal/` and `web/`, and a worktree of 9a6283c3 (`git worktree remove --force`, then prune). The probe's server was stopped and its browser closed.

## Other places that state what changed

Searched for the words of the layers ("niebo, śnieg i drzewa", "snow and the trees") and for `landscape.trees`, `landscape.snow`:

- `guidelines/styleguide-browser-view.md:1731`, the layers of the scene from the bottom: still "niebo, śnieg i drzewa od najdalszego z cieniami", without strips, marks and walls. Outside *Change*, only named.
- `.claude/skills/loop2-scene-art/SKILL.md:25` and `:152` with their copies in `.agents/`: they speak of the still picture of the forest, and stay true.

Code taken over: none.

## Unread material

- `guidelines/testing.md`: read from *Levels* to *Behaviour, not implementation*, *Mutation testing*, and from *Test files in the gate* to the end, with long lines cut; not read: *Trust boundaries*, *AI in tests*, *Flaky tests* and its register, *Tests on a document imitation*.
- `guidelines/coding-browser-module.md`: read to the example of the game on the page, not to its end.
- `src/browser/view/scene-host.ts`: read in the passages around the landscape and the opening of the stage; `tests/view/scene-host.test.mjs`: its imports and the test changed.
- `guidelines/styleguide-browser-view.md:1715-1758`: read but for lines 1721 to 1724.

## Searches not found or unclear

- none

## Fix after the slice: scene-marks.test.mjs

Commit `cf88ad1f`, on top of d21a508b; only `tests/view/scene-marks.test.mjs` changed (outside *Change*, on the orchestrator's word).

- What broke: "a full and a small flame under a made-up address light the snow, and the grey one does not" stopped with a `TypeError` in `fitShadows`, since its made-up landscape had the old shape `{ trees, snow }`. My slice changed that shape and I missed this reader: my search for the old shape looked for `landscape.trees` and `landscape.snow`, not for objects built with those keys, and I ran only the tests the slice named and some near them.
- Fix: the made-up landscape has the new shape, with the same tree at the same place and the same tile. No assertion and no product code changed.
- Checks: `npm test -- tests/view/scene-marks.test.mjs` exit 1 before, exit 0 after; then `node --test --test-concurrency=3 "tests/view/*.test.mjs" tests/forest-scene.test.mjs` exit 0, 3370 tests, none failed or skipped. ESLint and Prettier on the file: exit 0.
- Search again, for `trees:` and `snow:` as keys in `src`, `tests`, `scripts`, `balance` and `.claude`: every hit left is the skill trees of a character's knowledge, none a landscape.
- Working copy: `.runs/executor-5/` with a script and logs, removed.
