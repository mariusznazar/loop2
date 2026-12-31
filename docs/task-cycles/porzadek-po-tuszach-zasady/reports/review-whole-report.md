PASS 7235ea965ba9de749d1612d6f955c4c81f43ece8

Range `9f21e54c9..7235ea965`, the whole change. No spec, no plan, so no slices.

## Findings

### Critical

none

### Important

none

### Minor

1. **`src/browser/sim/combat.ts:699-701` (`strikes` of `firstDefenceTurn`): no test holds that the creature gets no strike where the character's first turn ends the fight by flight („Podmuch”).** Within the task: To do 3 makes this function the one place that says whether the creature gets to strike. The two tests the task asks for, and the older "no defence wins where…" tests, use only a creature beaten by a blow or by fire. There the second half of the condition (`creatureHealth > 0`) answers alone, so the first half, `outcomeOf(after) === "creatureDeparted"`, can be removed unseen. The player would then see „Odskocz” marked as the winning defence after a „Podmuch” that ended the fight, against D-309 and D-146. The code is right today, and the two lines are unchanged from the base, so this is a gap of coverage and no defect.
   - Evidence: the mutant `true && underEffects(…)` survived StrykerJS. With the same break made by hand in the built `dist/browser/sim/combat.js`, every test file of `tests/sim` and `tests/view` that names `ruleSigns`, `faultInSight` or `nowAndNext` still passed (exit 0).
   - Probe, appended to a copy of `tests/sim/rule-signs.test.mjs`: `winners(ruleSigns(asMage(foxFight([rule(11, ALWAYS, DODGE), rule(12, ALWAYS, act("gust"))]), 100)))`. It gives `[12, null]` on the head and `[12, 11]` with the break. As an assertion of `[12, null]`, that line closes the gap.

### Out of scope

none

## The task, item by item

1. Carcass: met. `wantedFromLoot` and `carcassNotBrought` stand in `dressing.ts`; `loot.ts` and `rule-faults.ts` only call them. The bodies are the old `wantedOf` and `notBrought`; the check that the action is a dressing stays with the caller. `leftOnMap` has two users, so its own file `map-loot.ts` is justified.
2. In sight at once: met. `inSightAtOnce` is the only list of the two reasons; both former places read it.
3. Defence turn: met. `firstDefenceTurn` cuts the program to the repertoire itself. I read both old routes: `programOf(state, …, run.character.id, skills, suppressedHere(run))` and `reachOf(state).repertoire` end in the same `repertoireThrough` call with the same archetype, skills and suppressed skills. The difference the task keeps (`bothTurns` judges on, `judgedIn` says no) is kept.
4. Recipe: met. `withRecipe` and `isRecipe` stand in `map-recipe.ts`; `game.ts` and `status-row.ts` only call them. The condition is the old one.

Acceptance: the two tests stand in `dd9c51109`, before the move in `7235ea965`. The save's files, game data and numbers are not in the diff. Both new files have their row in "Files of this kind". The one changed existing test keeps its assertion. No decision is written or changed, and none needs to be. No reserved choice is taken, and no code is made to suit a test.

The same-seed proof is the author's `sweep`: 74 programs identical. I did not repeat it, as the handoff says; no finding turns on it. Its script gives the flags the balance skill asks for. The author's own-work check fits the weakest requirement, and its judgment that no user-visible behaviour changes agrees with the diff.

## The author's surviving mutants

- `game.ts:820` (`map.teaches !== undefined`): closed. In the new code the check is `dish === undefined` in `map-recipe.ts`. Its mutant is killed once `tests/sim/completion.test.mjs` is among the files.
- `rule-faults.ts:243` (the early return for an action that is no dressing): the check is now `addsBy(action, "dresses")` in `judgeRuleFault`, and all its mutants are killed.
- `understanding.ts:973` (a made-up entry in the empty `items`): survives in `map-recipe.ts:36`. Equivalent, since the list is rebuilt from the items of the data.

My own run left two more groups:

- `combat.ts:701` (`underEffects(after, true)`): equivalent. That argument changes only the count of stunned turns, never the health read here.
- `map-recipe.ts:11-13` (`isRecipe`, 7 mutants with no coverage): the tool reads no `tests/view`. Broken by hand to `true`, `tests/view/status-row.test.mjs` fails; to `false`, `tests/view/fed-end-window.test.mjs` fails ("a recipe the completion brought stands in a sentence of its own…"). Held.

## Structure

`change_file_sizes.py`: `understanding.ts` 1087 to 1052, `rule-faults.ts` 476 to 464, `loot.ts` 77 to 57, `game.ts` 973 to 970, `run-readouts.ts` 267 to 265, `status-row.ts` 144 to 138, `fault-marks.ts` 333 to 333, `combat.ts` 838 to 842, `dressing.ts` 60 to 110; new `map-recipe.ts` 53 and `map-loot.ts` 11. The size test names nothing on the head. I found no code left without a user, no repeated code, no name that stopped being true and no comment against `### Comments`. The move is not made because of a size threshold, so WAY-365 was not read.

## Declined to judge

none

## Parts neither checked nor named

none (the range alters no binding sentence and no invariant)

## Checks the product gives this review

- Mutation testing (`### Mutation testing`, D-94): run, below.
- "Where does the value come from" (`### Where the expected value comes from`): run on both new tests. The fox of 24 health is the one `small-fox-fixture.mjs` lays, the blows are 1 and 100, and the outcomes follow D-309 and D-1263.
- Changed existing tests (`### Changing an existing test`): run; no expectation changed or weakened.
- Choice of level and behaviour over implementation: run; both are unit tests of the simulation's rule.
- Reviews of trust boundaries: not run, the change touches none.
- Return conditions of `## Not tested on purpose`: run; none is met.

## Checks run

| Check | Result |
| --- | --- |
| `git rev-parse HEAD` | the head given |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, no warning |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/task-cycle/change_file_sizes.py 9f21e54c9 7235ea965` | exit 0 |
| `npm ci`, `npm run build` in the head worktree (queue) | built |
| `npm run typecheck` | exit 0 |
| `node --test --test-concurrency=2` on `tests/sim/` rule-signs, rule-faults, fault-marks, fight-turns, loot, carcass-runs, map-recipe, completion, import-cycles and `tests/view/status-row` | exit 0, 271 pass |
| StrykerJS on `map-recipe.ts`, `map-loot.ts`, `dressing.ts:24-61`, `rule-faults.ts:297-301,367-373,417-419`, `combat.ts:682-704`, `fault-marks.ts:270-277`, with loot, carcass-runs, rule-faults, fault-marks, rule-signs, map-recipe, completion (queue) | exit 0, about 7 min; 119 mutants: 109 killed, 3 survived, 7 no coverage |
| `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py` (queue) | exit 0 |
| Break: `bothTurns` skips the defending rules where the creature does not strike, `rule-signs` | fails as meant, on the new test only |
| Break: `bothTurns` passes a repertoire with no actions, `rule-signs` | fails as meant |

A first start of the focused tests exited 1 only because the build had not finished: `dist` was missing (`ERR_MODULE_NOT_FOUND`). The row above is the run on the finished build.

`run-readouts.ts`, `game.ts` and `loot.ts` were not in the mutation run, as what is left there is calls; `run-readouts.ts` was broken by hand instead.

Not run: the whole `npm test` and the gate (CI runs them after this review); the `sweep` (above); a browser walk (not needed, by the handoff).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `the result of the review of the code after the carcass stage, kept outside git`: the source the task names, to compare the task's items with its findings.
- `.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation": to judge the author's proof.

## Working copies

`.runs/review-whole/` held a worktree of the head (`head\`), the decision index and logs. All removed.

## Unread material

10 decisions read whole: D-135, D-305, D-309, D-425, D-480, D-1006, D-1040, D-1070, D-1263, D-1315. The index lists 98 decisions in full, which I read there, and 542 by heading.

- Topical sections of the log taken in full: combat, discovery, rule panel, code rules. The other sections were run through by heading.
- D-146, D-1311 and D-1313, which bear on the change, were read in the index and not whole.
- `guidelines/styleguide-browser-view.md` was not read: the one changed view file loses a helper and gains an import, and no user interface changes.
- The glossary was read by its headings and the lines on the Understanding, since the change brings no term.

## Searches not found or unclear

none
