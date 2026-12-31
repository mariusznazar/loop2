# Report — executor of Slice 16

**Status:** done with concerns

Concern: until Slice 17 adds the words, `ruleFaultWords` (`src/browser/view/rule-fault-words.ts`) throws `no words for the fault notBrought` when a mark of the new reason is explained. The plan's *Goal* accepts this.

## Commit and files

Commit `d7fe94448` on `task/tusze-i-mieso`, base `4d79a390f`. Not pushed. Added / removed lines:

| File | + | - |
|---|---|---|
| `src/browser/sim/rule-faults.ts` | 41 | 11 |
| `src/browser/sim/fault-marks.ts` | 8 | 4 |
| `src/browser/sim/types.ts` | 3 | 2 |
| `src/browser/sim/saved-game.ts` | 1 | 0 |
| `tests/sim/rule-faults.test.mjs` | 43 | 3 |
| `tests/sim/fault-marks.test.mjs` | 31 | 0 |
| `tests/sim/fault-marks-fixture.mjs` | 15 | 0 |
| `foundations/decisions.md` | 5 | 4 |

`tests/sim/fault-marks-fixture.mjs` is outside the slice's *Change*: it got the helper `toWolves`.

**Foundation:** `foundations/decisions.md`, D-1315, field *Verification*. The tests now carry `decision:` lines for it, so only the content of the explanation stays unchecked (Slice 17). The pair of examples was narrowed to that part.

## What was made

- `notBrought`: a rule „Opraw” in play, whose carcass a creature of the map leaves, which neither `take` nor `bring` of the program names, with none in the backpack.
- It is in sight at once, at the start and at the change that made it, as a contradiction is.
- The saved game reads the reason at version 48.

## `putsIn` for „Opraw”: not changed

Checked first. `comesAnotherWay`, the one caller of `putsIn`, is reached only after `supplyOf` finds a live rule that gathers the lacking item. The gathered resources (`src/browser/sim/data/resources.ts`) are stick, berry, moss, fiber, stone, mushroom, herb and ore. Meat and dried meat are not among them, so no program reaches `putsIn` for meat. No code change and no test, as the *Goal* gives for this case.

## Checks

Written first, on the old code (assertion failures for the expected reason):

- `npm test -- tests/sim/rule-faults.test.mjs`: exit 1 (the new test: „neither list” and „„Wynieś” names the other carcass”).
- `npm test -- tests/sim/fault-marks.test.mjs`: exit 1 (marks `{}` where `notBrought(0)` was expected).

Failures after the code, both faults of my test setup, then fixed:

- `rule-faults.test.mjs`: exit 1, because the test's character was not a cook, so „Opraw” was outside its reach.
- `fault-marks.test.mjs`: exit 1 twice. First the same cause (`archetype` written where the field is `archetypeId`). Then the strict load refused the document because `toWolves` listed `forestEdge` twice in `solvedMaps`.

Final:

| Command | Exit |
|---|---|
| `npm test -- tests/sim/rule-faults.test.mjs` (66 of 66) | 0 |
| `npm test -- tests/sim/fault-marks.test.mjs` (17 of 17) | 0 |
| `npm test -- tests/sim/fault-marks-kept.test.mjs` (18 of 18) | 0 |
| `npm test -- tests/sim/rule-faults-reference.test.mjs` (76 of 76) | 0 |
| `npm test -- tests/sim/saved-game.test.mjs` (107 of 107) | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` (through the heavy queue) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `npx eslint` and `npx prettier --check` on the changed code files | 0 |

`fault-marks-kept`, `rule-faults-reference` and `saved-game` ran before the fixture and test fixes; no product code changed after them. The fixture change only adds `toWolves`, which `fault-marks-kept` does not use.

A direct call of the size lint (`npx eslint -c tests/quality/eslint-size-rules.mjs <files>`) exited 2 (“No files matching the pattern”); the test above covers that check.

Not run: the full gate (by the handoff).

## Own-work check

Requirement judged most at risk: the mark goes at once when the carcass is written on a list also after „Zakończ”, not only during the map run. A throwaway probe (`end`, then `setProgram` with the carcass on „Wynieś”) showed the mark `notBrought` standing after the end and `{"rules":{},"outing":null}` after the listing. A first version of the probe built the ended state by hand without `countsProgram` and showed no mark; that was the probe's fault.

## Walk

The change alters behaviour a user sees (a new mark). The *Goal* leaves its walk to Slice 18, since the mark has no words before Slice 17 (To do, 3). No walk here. Left to Slice 18: the mark in a manual map run, its going at the listing, and its explanation.

## Choices

- Order of reasons: contradictory, covered, `notBrought`, threshold. Rejected: threshold first, which would hide the list behind a stock number. Cost if wrong: one moved branch in `judgeRuleFault`.
- The mark stands only where a creature of the map leaves the carcass, by D-1315. The task (To do, 3) does not state this condition. On a map without that creature the list would not help.
- `notBrought` is judged also for a rule with more than 256 alternatives, since it does not rest on the conditions.
- `withContradictions` in `fault-marks.ts` renamed to `withInSightAtOnce`.
- The loot test of `comesAnotherWay` moved to `leftOnMap`, which `notBrought` shares.

## Problems observed

- A search made with an empty backpack records the reason `notBrought` for a rule that, with a carcass held, has only a threshold fault. A count begun then could carry the reason `notBrought` until the next change of the program. `standingMarks` shows the fault as judged now, so no wrong explanation follows. Read from the code, not reproduced.

## Reach beyond the dispatch

- `src/browser/sim/dressing.ts`, `data/items.ts`, `data/item-rows-meat.ts`, `data/actions.ts`, `action-kinds.ts`: how a dressing and its carcass are written.
- `data/maps.ts`, `data/creatures.ts`, `data/resources.ts`: which map has a wolf, and what is gathered.
- `understanding.ts` (`reachOf`, `runnerArchetype`), `game.ts` (`setProgram`, `end`): why the test rule was outside reach, and where marks are judged anew.
- `view/rule-fault.tsx` (`causeOf`): whether the view compiles with the new reason.
- `.the-way/elements/decisions/template.md`, „Verification”.

## Working copies

`.runs/executor-16/` held test logs and a probe script; removed. No worktree or clone.

## Other places that state what changed

Searched: `contradictory`, `ruleFaults(`, `faultInSight`, `rejudgedFaults` in `src/`, `balance/`, `guidelines/`, the glossary, the part map and `.claude/skills`. Changed: the header and doc comments of `rule-faults.ts`, the comment of `RuleFaultReason` in `types.ts`, the comment of the renamed function in `fault-marks.ts`.

Named only, outside my *Change*:

- `src/browser/view/rule-fault.tsx`, doc comment of `causeOf`: says null is for a contradictory rule. It is now null for `notBrought` too. For Slice 17.

## Unread material

`docs/task-cycles/tusze-i-mieso/plan.md` and `task.md` were not opened; I worked from the passages the handoff copies.

## Searches not found or unclear

none
