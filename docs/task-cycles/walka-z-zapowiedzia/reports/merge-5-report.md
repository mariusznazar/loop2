# Report: merge-5

**Status:** done

**Commit:** `91352a38a`, a merge commit of `origin/main` (`089ac980d`, PR 316 and PR 317) into `task/walka-z-zapowiedzia` (parents `c051d3b14`, `089ac980d`). Not pushed, no rebase. 65 files changed against `c051d3b14`, 5105 lines added and 548 removed.

## Conflicts and what was edited by hand

1. `foundations/decisions.md`: D-1263 of the branch and D-1230, D-1231 of `main` were added at one place. All three stand, D-1263 first, each word for word.
2. `src/browser/sim/carried-programs.ts`: `main` moved the elements of a program to `src/browser/sim/carried-elements.ts`; the branch had changed them. The block left this file.
3. `src/browser/sim/carried-elements.ts`: the branch's four changes were made at the new place: the field `move` of an element in its type, its reading and its form of today, and a condition with a target of the sort „move” named without it. They stand beside `besides` of „Idź”. This file had no conflict mark; without this edit the build still passes and an old document would lose the kind of „Przeciwnik szykuje”. Seen failing: with the line of `translated` taken out, case 7 of `tests/sim/opponent-prepares.test.mjs` fails; restored, 9 of 9 pass.
4. `tests/sim/carried-versions.test.mjs`, the new case of version 45: it expected „Kopnij w łapę” to stay. It now expects „Kopnij” in its place (D-1244), in the form the cases of 43 and 44 have in the branch. The cause lies in the task, which takes the action out. The check that each older „Idź” holds one thing stays.

The other 11 files that both sides changed merged by themselves; I read both sides' changes to each (of `foundations/invariants.md`: `program-rule-pick` of the branch, `walk-target` and `walk-feasibility` of `main`). The saved-game version is 46.

## Tests

`node --test --test-concurrency=2`, through the queue, the same 93 files in each tree (those that exist there): the test files `main` changed or added, all `carried-*`, those that use the full document of the saved game, those of functions, variables, conditions, reference-program faults, the pick and the sentence of a rule, the weather and the stage, `balance/trace` and `balance/cli`.

| Tree | Tests | Pass | Fail |
| --- | --- | --- | --- |
| Merged, before edit 4 | 1358 | 1321 | 37 |
| `c051d3b14` | 1315 | 1279 | 36 |
| `origin/main` | 1333 | 1333 | 0 |

- The names of the failures differ by one: the case of version 45, corrected by edit 4. After it `tests/sim/carried-versions.test.mjs` passes 90 of 90. The 93 files were not run again after that edit, which touches this one test file.
- **Failures the merge added and left: none.** No case of `main` is owed to a later slice.
- `combat-discovery`, `combat`, `completed-understanding`, `fight-turns`, `program-rule-pick` (`tests/sim`): 95 of 95 in the merged tree and at `c051d3b14`.
- `node scripts/build.mjs`: exit 0 in the three trees.
- `test_function_and_file_size.py`, `test_guideline_tables.py`, `test_styleguide_length.py` of `tests/quality`: exit 0.
- `foundation_check.py`: 16 errors, the same as at `c051d3b14` but for line numbers. `check_instructions.py`: 0 errors, 0 warnings.
- Not run: the other test files and the other files of `tests/quality`, the full gate, the game in a browser. So the stars together with the look of a fight were not looked at.

## Decision numbers

`main` bears none of D-1240 to D-1264. Its new ones are D-1230, D-1231, D-1232 and D-1300.

## What of PR 317 Slices 18 to 21 must cover

- **All four:** the plan says 46; it is 47, raised from 46. The branches „where 45 is not on `main`” fall away, the exception in `carried-fields-versions` among them. „Older than the new fight” means older than 47.
- **Slice 18:** `SAVED_GAME_VERSION` 46 to 47, and `version: 46` twice in `tests/sim/saved-game-fixture.mjs` (`DOCUMENT` and `HEADQUARTERS`). The „Idź” with three things (`besides`) in `DOCUMENT` has to stay. `src/browser/sim/types.ts` moved by 4 lines from the type of „Idź” on; the plan's range `300-445` for the record of a fight was stale before (`CombatExchange` is at 509). The ranges of `saved-game.ts` hold.
- **Slice 19:** `main` set 46 as the current version in `saved-game`, `saved-game-spells`, `saved-game-pieces`, `saved-game-functions` and `saved-game-dish`; they take 47, and 46 joins the refused ones, also in the list `DOCUMENT_OF_VERSION` of `saved-game.test.mjs`.
- **Slice 20:** `tests/sim/carried-document-45.mjs`, `tests/sim/carried-fields-45.test.mjs` and the case of 45 in `carried-versions` exist: nothing of 45 is to be made. To make: `tests/sim/carried-document-46.mjs`, `tests/sim/carried-fields-46.test.mjs` and a case of 46 in `carried-versions`. The document is `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` at `089ac980d`, not the branch's, which no longer holds „Kopnij w łapę”; it also holds the „Idź” with three things, which has to come through whole. The *Read* `src/browser/sim/carried-programs.ts:225-310` is now `src/browser/sim/carried-elements.ts`, whole (216 lines).
- **Slice 21:** none of its files changed. The game „saved on `main`” of its walk is now one of version 46.

## Other unmade slices made out of date

- **Slice 26:** five files of its *Change* changed. In `rule-panel-edits.ts`, `changedProgram` and `choose` take `nth`, which thing of „Idź” is changed, and the edits gain `onRemoveThing`. In `rule-pick.tsx`, `ActionPickView` (473) draws the targets through `targets` and `WalkFields`; `ConditionPickView` (296) changed in nothing but its place. In `rule-picks.ts`, `actionTargetStep` takes `nth`. `rule-panel.tsx:155-245` holds. „Version 45, not yet on `main`” is out of date. `rule-picks.ts` has 626 lines and `rule-pick.tsx` 600: mind the rule of size.
- **Slice 27:** `rule-sentence.ts` has new pieces for the things of „Idź” (`walkThingPieces` 211, `walkPieces` 225); `conditionParts` is at 162. `placeKey` of `variable-choice.tsx` holds `nth`. An action's sentence may now have several pieces of variables.
- **Slice 43:** `program-panel.css` has a new block after line 1147 and one in the rules of the phone; its ranges hold. The longest sentence of a rule is now an „Idź” with three things, to be looked at beside the caption at 360 px.
- **Slice 25:** a clear night now shows stars (D-1300), still pixels behind all that is drawn, so its walk by night has them behind the signs over the creature.
- **Slice 30:** its three test files did not change; `tests/view/walk-fields.test.mjs` is new and passes.
- **Slice 33:** in the styleguide the section of the rule editor has two new points and the list of the layers of the scene names the stars. In `foundations/decisions.md` lines above 9900 stand as before, D-833 is at 15698, D-791 at 16725, D-547 (Slice 20) at 10299. Most of the slice's ranges there were stale before this merge, so its entries are to be found by number.
- The simulation now reads the resources of an action by `namedResources` of `src/browser/sim/walk-things.ts`; code of a later slice that reads `action.resource` of „Idź” alone would miss the second and the third thing.

## Working copies

`.runs/merge-5/ours` (worktree of `c051d3b14`) and `.runs/merge-5/main` (worktree of `origin/main`), each with `.the-way` populated and `npm ci`: both removed with `git worktree remove --force` and pruned. Logs, lists and the two small scripts of the edits stay in `.runs/merge-5/`.

## Other places that state what changed

Searched the files git tracks for `kickPaw` in what `main` brought and for `carried-programs`: the tables of `guidelines/coding-saved-game.md` and `guidelines/coding-simulation-module.md` name `carried-elements.ts` already. Nothing else was altered by hand that another file states.

## Unread material

`plan.md`: read the slices 18 to 21, 25 to 27, 30, 31, 33, 42 and 43 without their checks, and the first part of each row of the foundation entries. `task.md`: only its row on the saved game. Of `guidelines/coding.md`, `guidelines/testing.md`, `src/browser/AGENTS.md`, `coding-saved-game.md` and the diffs of the scene (`stage*.ts`, `scene-look.ts`, `tokens.css`), the output was cut to its start and I did not read the rest; the scene files were changed by `main` alone.

## Searches not found or unclear

The handoff's „Given by the requester” says this task takes version 46 and `main` holds 44; its own section above says 47 and 46. I followed the section above, which the row on the saved game in `task.md` confirms.

## Choices, reaches, problems

- Corrected the case of version 45 here and did not leave it to Slice 20, since the branch holds the same correction for 43 and 44; rejected: a failing test left on the branch. Cost if wrong: one assertion.
- Ran more files than those in conflict; cost: time only (about 15 minutes, three trees at once).
- Reach: `merge-4-report.md`, for the form of the report.
- Problems: none.
