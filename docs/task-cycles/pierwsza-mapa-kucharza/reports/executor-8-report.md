# Report — executor of slice 8

**Status:** done

## Commits and files

`7fcd024a02c37fcc1a64b15c67b7629a35f2c511` — feat: :sparkles: add the condition on the satiety of the wanderers and the walk to them (base `6215d0a32`)

| File | Added | Removed |
| --- | --- | --- |
| src/browser/sim/action-price.ts | 1 | 0 |
| src/browser/sim/activity-start.ts | 8 | 1 |
| src/browser/sim/data/action-nouns.ts | 1 | 0 |
| src/browser/sim/data/actions.ts | 11 | 0 |
| src/browser/sim/data/conditions.ts | 16 | 0 |
| src/browser/sim/fed.ts (outside Change) | 19 | 5 |
| src/browser/sim/program-check.ts | 7 | 4 |
| src/browser/sim/program.ts | 7 | 0 |
| src/browser/sim/rule-conditions.ts | 1 | 0 |
| src/browser/sim/types.ts | 3 | 0 |
| src/browser/sim/walk-targets.ts (outside Change) | 14 | 2 |
| tests/sim/fed-condition.test.mjs (new) | 134 | 0 |

## Adaptations of the plan

- `fed.ts` and `walk-targets.ts` are not in *Change*. `fed.ts` got `fedTile` (now also used by `standsOnFedTile`) and `walkToFedRefusal`, since the rules of a mechanic stand in its own file; `walk-targets.ts` got `fedTarget` beside `furnaceTarget`, and `WalkView` now also reads `fed` and `mapId`.
- "A wrong value in a saved program is refused as at Sytość": as at „Sytość”, the load refuses what is not a finite number and takes any finite number as stored (D-213); the range and the step are refused by the editor's `checkProgram`. The test holds both. The first form of the test expected the load to refuse -1; that expectation contradicted D-213 and was corrected before the code.

## Checks

| Command | Result |
| --- | --- |
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/fed-condition.test.mjs`, written first | first run: failed on missing definitions (TypeError), not counted. With the types, data rows and inert stubs: exit 1, 4 of 5 failing on assertions; one of the four was the wrong expectation above. After that correction, still on the stubs: exit 1, 3 failing (condition, walk, refusals). The program-check test passed there, since the types' `case` lines came with the stubs, so it was not seen failing against a missing range check. The test "neither direction" passes on the stub by its nature. Final: exit 0, 5 pass |
| `node --test --test-concurrency=2` on fed-condition, fed, import-cycles, conditions, camp-programs, condition-contradictions, walk-target, walk-feasibility, actions | exit 0, 141 pass |
| `python -B -m unittest tests.invariants.test_new_mechanic_entries` (with `PYTHONPATH=tests/invariants`) | OK |
| `python -B -m unittest tests.quality.test_function_and_file_size` (heavy queue) | OK; run before the last comment edit of program-check.ts, which keeps its line count |
| prettier `--check` and eslint on `src/browser/sim` and the new test | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 2 errors, both also on the base: `tests/sim/data.test.mjs:186` and `tests/view/map-lines.test.mjs:83` quote `D-466` outside a binding sentence |

`node --test tests/sim/furnace-walk.test.mjs`: "a saved walk to the furnace holds the target tile of its step" fails, on the base too (a test of the current document, left until slice 24).

Comparison of head and base (same build and file set, each in its own tree): sim tests data, former-names, program-closed-lists, rule-pick-data, condition-directions, rule-conditions, rule-faults, rule-faults-reference, action-targets, fed, saved-game, saved-game-camp, saved-game-dish, saved-game-moves, furnace-walk, understanding-order; view tests action-coverage, action-suggestion, end-window, end-window-lines, icons, program-editor, rule-fault-words, rule-fault, rule-pick-view, rule-picks. Base: 55 failing names; head: 74; none fixed. The 19 new ones all lie in files the *Goal* announces:

- sim `data` (5), `program-closed-lists` (1), `rule-pick-data` (2): until slice 10;
- view `program-editor` (3), `rule-picks` (2): until slice 15; `icons` (3): until slice 16; `action-coverage` (1): until slice 18; `rule-pick-view` (2): until slice 23.

Not run: `npm test` and the whole `tests/sim`, `tests/view` (rules of this computer). No check ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: „Sytość wędrowców” stands right after „Sytość” in „Ciało”. It shares `place: 2` with „Sytość” and the tie keeps the data order, so no other place number changes. Sorting the group `body` of the built data by place gave `temperatureBelow satietyBelow fedSatietyBelow healthBelow natureEnergyBelow emptyPlace dishBelow`.

## Walk

The change alters no behaviour a user sees in the running product: no map of the data holds those fed and nothing yet makes the event `fedEntered` happen (slice 9), so neither element is revealed to a player.

## Other places that state what changed

Searched, over the files git lists without `.the-way`: `Idź\s+—\s+piec|walkToFurnace|furnaceLeftBelow|Czas\s+palenia\s+pieca` (lists of kinds that the furnace pair stands in) and `ON_THE_WAY|„W drodze”`.

- Changed: the comment in `checkKind` of `src/browser/sim/program-check.ts` (kinds that name nothing), and in `checkAction` there (walks and furnace actions that name nothing); the doc of `WalkView` in `src/browser/sim/walk-targets.ts`.
- Named only, outside *Change*:
  - `src/browser/view/end-window-lines.ts:49` `ON_THE_WAY` lacks `walkToWanderers`; the task, item 3, counts it in „W drodze”. My section assigns it to no slice.
  - `src/browser/view/scene-actions.ts:84` — the walks listed there play at the right edge; `walkToWanderers` falls to `default: STAYS`. No slice named in my section (movement is slice 18).
  - `src/browser/sim/data/skills.ts:396` — „Długi krok” lists the walks; slice 10.
  - `src/browser/sim/data/movements-doings.ts:809` — the movement; slice 18.
  - `guidelines/styleguide-browser-view.md:1321` and `.claude/skills/loop2-scene-art/SKILL.md:302` (copy in `.agents/skills/`) — say „Idź”, „Idź — ognisko” and „Idź — piec” go in the ordinary step; to extend with „Idź — wędrowcy” when its movement is made (slice 18).

Repeats of code: `fedTarget` has the shape of `furnaceTarget` and both use `nearestByWalking`; nothing merged.

## Choices

- `fedTarget` in `walk-targets.ts`; rejected: in `fed.ts` with `nearestByWalking` exported. Cost if wrong: one function moves.
- The refusal is decided by the tile, not by `target.minutes > 0` as at the furnace; rejected: the latter, which needs a path search for the same answer. Cost if wrong: small.
- `place: 2` tie for the condition; rejected: renumbering the group, which changes existing test expectations. Cost if wrong: renumbering later.
- Descriptions, written by me since the task gives none: „Porównuje najniższą sytość wędrowców z liczbą.” and „Idzie do wędrowców na mapie.”

## Reaches beyond the dispatch

`src/browser/sim/fed.ts` and `walk-targets.ts` whole, `action-kinds.ts`, `data/map-defs.ts` (the `fed` field), `data/fed-people.ts`, `data/revelations.ts`, `tests/sim/fed.test.mjs`, `laid-map.mjs`, `program-fixture.mjs` (to build the cases); passages of the view files and of `data/skills.ts`, `movements-doings.ts` found by the search above.

## Working copies

`.runs/executor-8/` held the edit scripts, the comparison script, the TAP outputs and the worktree `.runs/executor-8/base` of the base commit. The worktree was removed with `git worktree remove --force` and pruned, and the directory removed. Nothing remains.

## Unread material

- `guidelines/testing.md`: read from the start into the section on trust boundaries; the rest not read.
- Changed files not read whole before the change, only the passages at the places changed: `src/browser/sim/types.ts`, `program.ts`, `program-check.ts`, `data/actions.ts`. The others changed were read whole.

## Searches not found or unclear

none
