# Report — executor of slice 6

- **Status:** done with concerns (the slice is complete; `src/browser/sim/element-words.ts`, outside the slice, fails Prettier on the slice's base)
- **Commit:** `fb88842e` — feat: pass over a gone part of a program in the simulation (not pushed)

## Files changed (added / removed lines)

`git show --stat`: 9 files, 471 insertions, 16 deletions.

- `src/browser/sim/gone-parts.ts` (new, 84 lines): `isGonePart`, `holdsActionOfToday`, `goneInCondition`, `goneRuleReason`, `workingEntries`, `goneParts` with type `GonePlaces`
- `src/browser/sim/types.ts` (+8): `GonePart`, `GoneEntry`; `Program` not widened
- `src/browser/sim/program.ts`, `understanding.ts`, `trip.ts`, `game.ts`, `loop.ts`
- `tests/sim/gone-parts.test.mjs` (new, 319 lines), `stryker.config.json` (+1)
- `src/browser/sim/run-readouts.ts` stands in the slice's *Change* and was not edited (see Choices)

## Checks

Test written first, run with `gone-parts.ts` present and the other sources unchanged: `npm test -- tests/sim/gone-parts.test.mjs` exit 1, 9 failed, 3 passed. The 3 that passed test only the new unit's own helpers. Of the 9, 2 failed on an assertion (bring list, map warning) and 7 on a `TypeError` thrown by the unchanged code on meeting a gone part.

After the change, all exit 0:

- `npm test -- tests/sim/gone-parts.test.mjs` (12/12)
- `npm test -- tests/sim/joined-program.test.mjs` (12/12)
- `npm test -- tests/sim/rule-signs.test.mjs` (53/53)
- `npm test -- tests/sim/trip.test.mjs` (27/27)
- `npm test -- tests/sim/loop.test.mjs` (47/47)
- `npm test -- tests/sim/program-rule-pick.test.mjs` (10/10)
- `npm test -- tests/quality/test_function_and_file_size.py`
- `npm test --` for `tests/quality/test_mutation_test_selection.py`, `tests/sim/simulation-inputs.test.mjs`, `purity.test.mjs`, `rules.test.mjs`, `simulation-randomness.test.mjs`, `program.test.mjs`, `repertoire.test.mjs`, `tests/invariants/test_simulation_isolation.py`
- `npm run typecheck` on the clean tree; `eslint src/browser/sim tests/sim/gone-parts.test.mjs`; `prettier --check` on the files of the commit

Widening probe (gone part added to `JoinedCondition`, to `ProgramRule.action`, to `TripPlan` entries, then taken back): the first run of `npm run typecheck` exit 1 named `gone-parts.ts` (lines 81, 82: `goneParts` took only `TripEntry[]`). Fixed. The second run, exit 1, names only files of `src/browser/view/`: `condition-field.tsx`, `program-editor.ts`, `rule-editing.tsx`, `rule-panel.tsx`, `rule-row.tsx`, `rule-sentence.ts`, `trip-plan.tsx`, `tutorial-bracket.tsx`. No file of this slice's *Change*. That list is the input for Slice 11.

`python -B .the-way/elements/common/foundation_check.py`: exit 1 both times. The first run had 39 errors, one of them mine (`tests/sim/gone-parts.test.mjs:260`, a quotation not starting a sentence of D-547). Fixed. The second run has 38 errors and no line names a file of this slice's *Change*. The other errors were not compared with the base.

`prettier --check src/browser/sim/element-words.ts`: exit 1 (see Problems).

Not run: `npm test` whole and a full `progression` measurement (the handoff forbids both). Mutation testing is the reviewer's.

## Own-work check

Requirement judged most likely unmet: the rest of a program with gone parts keeps working (sent, ended, looped; task item 6, third point). Probe script: a program with a gone group condition, a gone action and gone positions on both trip lists, chest of 3 sticks. Manual run: the character carried out rule 3, „Potem” named rule 3, the gone rules counted 0 starts, `end` left no run. Earning loop: started, ran to a death at minute 243, `endLoopRun` started run 2, chest `{"stick":1}`. As expected. A loop run ending in a completion with a gone bring position was not exercised.

## Walk

This slice alters no behaviour a user sees: the load and the program check still refuse a gone part, so no game can hold one. All of task item 6 is left to Slice 22, as the slice's *Goal* says.

## Choices

- `ProgramJudgement.winner` and the return of `chooseCombatRule` are typed `ProgramRule & { action: Action }`, through the guard `holdsActionOfToday`. So `run-readouts.ts`, `combat.ts` and `run.ts` need no narrowing when `Program` is widened. Rejected: narrowing in each reader (more files), or a cast. Cost if wrong: a type annotation.
- The gone check in `judgeRule` stands before the `reach` check, so a pick without a reach passes such a rule over too. Rejected: relying on the program being reduced first; an unreduced „którykolwiek” list would then act.
- `goneRuleReason` returns the whole reason text; no separate „first gone part” function is exported.
- `holdsRuleWith` does not count a rule whose action is gone. A rule „Eksploruj” with a gone condition still counts, as a rule outside the repertoire does today. So at the first chill the game would not write its own rule then. Cost if wrong: one condition in that function.
- `joinedConditionMark` marks a gone part `false`; `undiscoveredConditionPart` names it by its former name.
- The filters in `sendTake` and `loop.ts` change no result (a gone position has no item, so `clipTrip` already takes 0 of it). They are there for the types, and no test can fail without them. The filters of the frozen bring list and of `tripEntryCut` are observable and tested.

## Other places that state what changed

Searched the tracked files (without `.the-way`) for the names of sibling simulation modules, `chooseCombatRule`, „a map cuts”, „already reduced to”; read `bring.length` / `take.length` in the view. Changed: the doc comments in the slice's files. Named only, outside the *Change*:

- `guidelines/coding-simulation-module.md`, table „Files of this kind”: has no row for the new `gone-parts.ts`, nor for `element-words.ts` and `former-names-lookup.ts` of earlier slices.
- `src/browser/view/trip-lines.ts:49`: „Pętla nic nie zarobi do skrzynki” counts `plan.bring.length`, gone positions included. The spec (section 1) says it counts only positions that work. For the view slice that handles gone parts.
- `src/browser/view/trip-plan.tsx:92` counts both lists for „empty”; a gone position is still a row there, so it is probably right.

No code was taken over from elsewhere.

## Problems

- `src/browser/sim/element-words.ts` (the return of `conditionName`) is not in Prettier's layout on the base of this slice, so the invariant `prettier-source-format` would fail in the whole gate. Observed with `prettier --check`. I did not change it: outside the *Change*. The fix is `prettier --write` on that file.

## Reaches beyond the dispatch

- `src/browser/sim/element-words.ts`, `judging.ts` (export list), `tests/quality/eslint-size-rules.mjs` and the fixtures of `tests/sim/`: for the reason text, to see whether the judging uses `sendTake` (it does), for the size threshold and to write the test.

## Working copies

`.runs/executor-6/` (edit scripts, a copy of `types.ts` for the probe, logs, the probe script): removed.

## Unread material

none

## Searches not found or unclear

none
