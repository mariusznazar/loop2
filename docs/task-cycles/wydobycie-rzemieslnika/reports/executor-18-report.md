# Executor report — slice 18: the scene of „Odłup” and „Rozłup”

**Status:** done

**Commit:** `99ba2ef6` on `task/wydobycie-rzemieslnika` (one commit, the slice only; no push, no review).

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-actions.ts` | 2 | 0 |
| `src/browser/view/scene-gathering.ts` | 8 | 5 |
| `src/browser/view/scene-picture.ts` | 8 | 1 |
| `tests/view/scene-extraction.test.mjs` (new) | 122 | 0 |
| `tests/view/scene-picture.test.mjs` | 5 | 3 |

`src/browser/view/scene-movement.ts` is not changed: the plays already give „Odłup” and „Rozłup” the pick movement with `turnsToProp: true` and no `walksAcross`, so the craftsman stays at the ore like at „Zbierz”.

## What changed

- `goalOf` (`scene-actions.ts`): `chip` and `split` go to the place at the ore's prop, as `gather` does.
- `doingOf` (`scene-picture.ts`): the doing takes the ore as its target for `chip` and `split`. Without this the turn to the prop (`propSide` in `scene-timeline.ts`) gets no target and the craftsman does not face the ore. See "Reach beyond the Change" below.
- `sceneEffect` (`scene-gathering.ts`): the end of `chip` and `split` counts as a gathering end. A piece in the backpack flies the ore's icon from the prop; a `chip` that puts no piece in shows the dust cloud; a `split` that puts none shows nothing. Neither kind is in `USES_BACKPACK`, so neither counts as taking pieces out of the backpack.

## Checks

All commands ran from the worktree root. Tests ran one at a time through `heavy.py`, with about 15 GB free at the start; no test failed for time or memory, so the process count stayed at 1 (no run of many files).

- First failing test (red, before the code): `npm test -- tests/view/scene-extraction.test.mjs`, exit 1, log `.runs/executor-18/run-1-red.log`. 5 of 6 failed for the expected reasons: the goal was `{kind:"stays"}` instead of the place at x 21; the doing's target was `null`; the effects were `null` where a flight or dust was expected. The guard "„Rozłup” has no miss" passed on the base, as it should: nothing showed there before the change.
- Green, after the change: `npm test -- tests/view/scene-extraction.test.mjs` exit 0 (6 of 6), log `run-5-final-scene-extraction.log`.
- `npm test -- tests/view/scene-picture.test.mjs` exit 0 (88 of 88), log `run-5-final-scene-picture.log`. In the first green attempt one test failed: the badge loop in that file built `{kind: "chip"}` with no resource, which now reaches the ore's prop and throws. I fixed the fixture (see below). Logs of that attempt: `run-3-green-scene-picture.log`, `run-4-green-scene-picture.log`.
- `npm test -- tests/view/scene-timeline.test.mjs` exit 0 (37 of 37), log `run-5-final-scene-timeline.log`.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, "0 errors", log `run-5-foundation.log`. A first run failed on one quotation that did not begin a sentence of D-720; I corrected it in the test and reran.
- `npm run typecheck` exit 0, log `typecheck.log`. An earlier version of `doingOf` failed it (TypeScript narrowing); the fixed form passes.
- `npx prettier --check` on the five changed files: clean after `--write` of three of them.
- `npm test -- tests/quality/test_function_and_file_size.py`: exit 0, log `size-check.log`. The function and file size rules hold; `scene-picture.ts` is 333 lines.
- Not run: the full `npm test`, which the handoff does not ask for. The foundation check ran on its own, as the one command is not run here.
- Invariant tests: none in this slice; no invariant line was added.

## Own-work check

- Requirement: the craftsman who chips or splits ore walks to the ore's prop, faces it, and works there; the end shows the icon of the ore flying from the prop, or the dust for a miss of „Odłup”; „Rozłup” has no miss; neither counts as taking pieces out of the backpack.
- Check: the five tests in `scene-extraction.test.mjs` read the goal, the doing's target, `propSide` for the facing, and the effect of each reading (flight for one piece, one icon for two pieces, dust for a miss, `null` for a `split` with no piece).
- Result: all green in the final run. What is not covered by a test: that the walk and the turn look right on a screen. No map lays ore before slice 20, so no running screen shows it yet.

## Walk and screenshot

- Walk (`walkthrough.md`): the change alters what the scene shows only for the ore prop, which no map holds before slice 20. No user path reaches it in the running product now, so the walk of the ore is left to slice 20 as the plan says. Nothing else is walked.
- Screenshot (`ui_check.md`): not taken, for the same reason. Reason: no screen shows ore before slice 20. The states of the code are checked by the tests above.

## Reach beyond the Change, and the choice behind it

1. `src/browser/view/scene-picture.ts`, function `doingOf`: not in the slice's *Change*. The turn to the prop reads the doing's target, and `doingOf` only set the target for actions that `namesResource` takes; `chip` and `split` are not among them (`takesResource` in `rule-sentence.ts` does not list them). I added the two kinds to the target rule in `doingOf`. This is a one-rule change with no change of shape, which I read as a small mismatch under `slice.md`. The orchestrator should judge that reading.
   - Way rejected: add `chip` and `split` to `RESOURCE_ACTION_KINDS` in `src/browser/view/rule-sentence.ts`. That would change the rule sentence and the program editor's resource pick (`program-editor.ts`, `rule-picks.ts`), which are visible to the player. Cost if wrong: the editor would offer a resource pick for „Odłup” that this slice did not ask for. Not done.
2. `tests/view/scene-picture.test.mjs`, the badge loop (about line 508): not in the slice's *Change*. The loop built `{kind: "chip"}` and `{kind: "split"}` with no resource; the actions take a resource, so the loop now gives them `resource: "ore"`. No assertion changed; the expected badge href is the same. The existing test was correct for the old goal and broke only because `goalOf` now reads the resource.

## Other places that state what changed

- Searched: the comments in the three changed source files that state the miss rule and the „Zbierz”-only miss (`scene-gathering.ts`: the `sceneEffect` doc and the comment above the miss check). Changed: both now name „Odłup” too, and the `USES_BACKPACK` doc is unchanged because chip and split are not in it.
- Not searched repo-wide: I searched by the function names of the change (`goalOf`, `sceneEffect`, `propSide`, `propPlaces`) and read their callers. I did not run a prose search of the repository for "A miss is shown for" or similar wording. Those words are not in the spec, the plan or the decisions I read; if the orchestrator wants that search, it is a separate step.
- Decisions D-365 and D-366 already say the icon and the dust of „Odłup” and „Rozłup”, so nothing in `foundations/` changed.

## Working copies

- I made no worktree, clone or script copy. The logs and the one temporary copy of a base file were in `.runs/executor-18/`; the copy is removed; the logs stay there for the record. Nothing else to remove.

## Unread material

- `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`: not read; the slice section and the handoff gave what the slice needs.
- `foundations/part_map.md:3-35`: not read.
- `guidelines/styleguide-browser-view.md`: read lines 1-861 of 1353; the rest (the screen sections of the map run) not read. The slice does not change a role, a token or a layout.
- `foundations/decisions.md` D-720 and D-365 ranges: read in full. The plan's *Foundation entries* table (rows 32 and 35): not read; the handoff's text for them was used.
- `task.md`: read the item 2 passage (lines 40-52), the Pictures table (lines 116-126) and a grep of the rest.
- `tests/view/scene-picture.test.mjs`: read at the parts that the change touches and the helpers, not whole.

## Searches not found or unclear

- `takesResource` in `src/browser/view/rule-sentence.ts` does not list `chip` and `split`, so the program editor's resource pick may not offer ore for „Odłup” and „Rozłup”. I did not check how the rule for these actions gets its resource; I did not change it. This is a guess until someone reads `program-editor.ts` near line 257 and the rule builder.
- The test file for the slice's Change was not in the tree, so it is new (`tests/view/scene-extraction.test.mjs`); its name is in the plan, so I kept it.

## Choices and adaptations

- The test expectations of the new file are literal values: the ore's place 59 × 132 (17 × 13 px), the craftsman at 21, the ground line 136, the body at 53 and the arc end at 118 (mage middle 32, body up 18). The icon name is read from the data (`RESOURCES.ore.icon`, which is `rock`).
- The `decision:` lines of the new file quote sentences that begin a sentence of D-720 or D-365/D-366, as the foundation check requires.
- No invariant test was changed or added.
