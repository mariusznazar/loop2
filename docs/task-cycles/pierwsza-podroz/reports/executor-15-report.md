# Report — Slice 15, The picks of a rule speak of the land

**Status:** done with concerns

## Commits and files

Commit `29022f498e5e9ec5d5f083bda9a568c63d8b869b` on the branch of `.runs/slice-15`, base `55c95576e`. Not pushed, not merged.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/rule-picks.ts` | 43 | 26 |
| `src/browser/view/program-editor.ts` | 37 | 9 |
| `src/browser/view/function-picks.ts` | 15 | 11 |
| `src/browser/view/rule-panel-edits.ts` | 8 | 5 |
| `src/browser/view/variable-values.tsx` | 4 | 4 |
| `tests/view/journey-picks.test.mjs` (new) | 186 | 0 |

## What was made

In a journey:

- a thing of a pick reads „leży w odkrytym świecie” or stands greyed „nie ma go w odkrytym świecie”, judged by the revealed tiles (`resourcesOfRun` in `program-editor.ts`; a resource with none left still lies there); the pick of a variable and the resources offered at a switch of an action follow the same set;
- a suppressed skill reads „wygaszone w tej krainie”, through `Reach.suppressedReason`;
- the step of a movement is `JOURNEY.stepMinutes`; prices, times and branches follow the skills on the character's tile;
- the editing of a rule no longer reads the goal of a map that does not exist.

Before the change the journey threw in `offeredResources`, `actionTime`, `variableThingCells` and `editingReadings`.

## Checks

- `npm test -- tests/view/journey-picks.test.mjs`, before the code: the six tests failed (assertion in the first, `TypeError` reading a map that is not there in the other five). The command was piped, so its exit code was not captured. After the code: exit 0, 6 of 6.
- `npm test -- tests/view/rule-picks.test.mjs`: exit 0, 19 of 19
- `npm test -- tests/view/suppressed-pick.test.mjs`: exit 0, 6 of 6
- `npm test -- tests/view/program-editor.test.mjs`: exit 0, 61 of 61
- `npm test -- tests/view/variable-values.test.mjs`: exit 0, 11 of 11
- `npm test -- tests/sim/import-cycles.test.mjs` (`function-picks.ts` now imports `program-editor.ts`): 3 of 3
- `npm test -- tests/quality/test_function_and_file_size.py` (through `heavy.py`): OK, 2 tests
- `npm run typecheck`: 0
- `npx eslint` on the changed files: first exit 1 (`'MapRun' is defined but never used` in `function-picks.ts`), exit 0 after removing the import
- `foundation_check.py`: first exit 1 (two quotations in the new test did not begin a sentence), exit 0, 0 errors after quoting the whole sentences
- `prettier --check src tests/view/journey-picks.test.mjs`: clean
- Not run: the whole suite and whole directories (handoff), the browser (handoff leaves walks to Slice 25). Other view tests that name the map notes (`rule-pick-view`, `walk-fields`, `branch-picks`, `extraction-pick`, `rule-editor`) were not run: they are neither changed nor in *Checks*.

## Own-work check

Requirement most likely unmet: every pick works in a journey, not only those the tests name. A probe called `actionPickGroups`, `actionTargetStep`, `actionFieldValue`, `ruleActionTime`, `switchItems` for every action kind and `conditionPickGroups` for every condition kind on a shown journey: 0 calls threw, and no reason of a cell named a map.

Not covered by a test:

- the suppressed reason of a condition (`closedConditionReason`): the one branch that opens a condition (`vigilance`) belongs to a skill no land suppresses, so no data reach it;
- `chooseFunction` in a journey (inside the hook).

## Walk and screenshot

The change alters what a screen shows. The walk of this slice's requirement in the running game is left to Slice 25: the notes and reasons of a pick, the times and prices on the character's tile. Not checked: rendered appearance and the phone layout at 360 px, where the two new texts are longer than the map's ones. No screenshot: the handoff allows no browser. The kitchen-sink page needs nothing, since no control or state is new.

## Concerns

1. **„Wyczuj — {rzecz}” is greyed for what it is meant to find.** Following the plan, a resource on no revealed tile stands greyed „nie ma go w odkrytym świecie” in every action, „Wyczuj” included. But „Wyczuj” reveals the nearest unrevealed tile that the resource lies on, so on a journey the player cannot pick it for a resource not yet seen (a rule written before on the list of Programy still holds it). On a map the greying means the map has none at all; on a journey it does not. Recommended: ask whether „Wyczuj” (and perhaps „Przywołaj”) should stay open in a journey. Leaving it costs the main use of the spell on a journey; opening it is a small change in `ownCellReason` and `resourcePick`, plus a sentence of D-310 or D-289.
2. **A new use of a function in a journey is not narrowed by the revealed world.** `newUse` (`src/browser/sim/function-uses.ts`, outside *Change*) takes a map run only, so `chooseFunction` passes none on a journey; the first thing of the use may be one the pick then shows greyed.
3. **Cost not measured.** `resourcesOfRun` draws every revealed tile at each call, and the picks call it while the editing is drawn. On a large revealed world this may be felt; a cache keyed by `world.revealed` would remove it.

## Choices

- `resourcesOfRun` lives in `program-editor.ts`, beside `offeredResources`; rejected: a function in `sim/` (outside *Change*). Cost if wrong: one move.
- `absentReason` is exported from `rule-picks.ts` and `PICK_REASONS` got `notInWorld`; rejected: the journey sentence written a second time in `function-picks.ts`.
- The step of a movement is read from `JOURNEY.stepMinutes`; rejected: `groundTile(run, at)`, which draws a tile to give the same constant.
- The resources offered on a journey keep the order of the maps' lists, as outside a run.
- Beyond the Goal's words, `function-picks.ts` `editedFunctions` reads the run through `shownRun` too.

## Reaches beyond the dispatch

- `sim/outing.ts`, `sim/understanding.ts`, `sim/surroundings.ts`, `sim/journey-tiles.ts`, `sim/journey-world.ts`, `sim/ground.ts`, `sim/program-check.ts`, `sim/function-uses.ts`, `sim/types.ts`, `sim/data/lands.ts`: to learn what a journey holds and which functions take a run.
- `view/item-target-pick.ts`, `view/variable-picks.ts`, `view/rule-panel.tsx`: readers and callers of the changed functions.
- `tests/sim/journey-fixture.mjs`, `tests/view/suppressed-pick.test.mjs`, `tests/view/variable-values.test.mjs`: to build the new test.
- `plan.md` first 80 lines and greps of `plan.md` and `task.md` (words „Wyczuj”, „odkrytym świecie”, the file names): to see whether anything says how „Wyczuj” reads in a journey. Only task line 142 (the words were chosen) bears on it.
- Foundation: D-172, D-287, D-310 whole; greps for the sentences of the map notes.

## Other places that state what changed

Searched, with any whitespace between words: „texts of a journey”, „leży na tej mapie”, „nie ma go na tej mapie” over the files git lists except `.the-way`.

- **Named, outside *Change*:** D-310, *Verification* (`foundations/decisions.md:12950`): „No invariant and no test checks the words of the texts of a journey.” is no longer true, since `tests/view/journey-picks.test.mjs` checks the pick texts and cites D-310.
- The sentences of D-289 and D-306 about the map notes (`foundations/decisions.md` near 12607, 12626, 12793) stay true of a map; D-310 covers a journey.
- The tests that quote the map notes hold for a map, unchanged.
- `view/item-target-pick.ts` (outside *Change*) still reads `state.run` and says „map run” in comments; it behaves correctly in a journey at run time.
- Repeats: none added.

## Working copies

Probe, edit scripts and test logs stood in `.runs/slice-15/.runs/executor-15/`; removed. No worktree or clone was made.

## Unread material

`plan.md` beyond the parts above was not read (the handoff gives my section). Every file and passage the handoff names was read whole; `styleguide-browser-view.md` was read in several parts, all of it.

## Searches not found or unclear

- No `view/function-editing.ts` (it is `.tsx`) and no existing `tests/view/journey*`; neither matters.
- Whether „Wyczuj” should be greyed in a journey is settled neither by the task nor by D-310 (concern 1).
