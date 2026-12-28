FAIL 95b5d16d35b22df58423790053d30cb124942942

Range reviewed: 67c7b423..95b5d16d, slice 2.

## Findings

### Critical

None.

### Important (blocking)

**1. The load refuses a well-formed camp because its action under way is off the list in the data, with no change of the decision that forbids this.**

- **Place:** `src/browser/sim/saved-game.ts`, `campAction`: `if (!programTakesAction("camp", doing.kind)) refuse();`. The test row that fixes it is "an action of no camp program" in `tests/sim/saved-game-camp.test.mjs`.
- **What is wrong:** `{ kind: "explore" }` or `{ kind: "wander" }` is a well-formed `Action`, and the data hold it. The check compares it with `CAMP_ACTIONS`, a list of the game's data (`src/browser/sim/data/camp-programs.ts`).
  - D-213: the load "loads as it stands a well-formed game state that today's rules and data of the game would not make", and "a further such refusal takes a change of this decision". Its *Verification* lists as a violation "a new refusal of a well-formed game state that the load gains with no change of this decision".
  - D-992, the entry that narrows D-213, covers only "a document with a camp program that holds an action or a condition outside these lists". The action under way is a separate field.
  - `guidelines/coding-saved-game.md`, "Odmowa zamiast wyjątku": the next such exception needs a change of D-213, "nie osądu autora zmiany". Its list of what the load compares with the data ends with "Niczego innego z danymi gry nie porównuje". `guidelines/testing.md`, "Trust boundaries", says the same.
  - The same file already takes the opposite course for map runs: the comment of `currentActivity` says that whether a pick would start the activity is not compared, since a change of the data "would otherwise refuse a save the game wrote (D-120, D-213)".
- **Why it matters:** if an action is later taken off the camp list, the load refuses a save the game wrote with that action under way, even where no camp program holds it any more. The reader then ends the map run and every earning loop.
- **Evidence:** a probe put `{ action: { kind: "wander" }, minutes: 5, minutesLeft: 2 }` in the camp entry of character 1 of `DOCUMENT`. The load answered `{ ok: false, reason: "shape" }`. The reader's report had `outingEnded: true`, `run` was null, and the earning loop of character 2 was gone.
- **The plan mandates it** ("an action outside the closed list of a camp program"). It is still a defect against a binding entry, the same kind of conflict the orchestrator settled by D-386 for the caps.
- **Ways to fix (a choice for the orchestrator or the human):**
  - (a) Drop the check, keep `action()`, turn the test row into a case that loads as it stands, and have the later slices bear such an action.
  - (b) Keep the check and record the exception first: D-992 (or D-213) names the action under way at the camp, and the sentences of the two guidelines follow.

### Minor

**2. No test holds the canonical-number check of the reader's character keys.** `carriedCamp` in `src/browser/sim/carried-save.ts`, `String(id) !== key`. With that part removed, all 10 tests of `saved-game-camp.test.mjs` pass (I did not finish `carried-save.test.mjs` on this mutant). Without the check, a key "01" or "1e0" in a damaged document would overwrite the entry of character 1. One key "01" in the reader's damaged-camp case would hold it.

**3. The `decision: D-22` line in `saved-game-camp.test.mjs` quotes more than its test holds.** The test holds the seeding of the two generators. It does not hold "moves no draw of a map run" or any draw of the work. The executor's report says so, but the line itself reads as coverage of the whole sentence. The case that comes with the work at the camp should hold the rest, and D-22's *Verification* ("No invariant and no test checks the generators of the work at the camp") needs a look then.

**4. `camp-state.ts` has no row in the file table of `guidelines/coding-simulation-module.md`.** Sibling modules such as `camp-programs.ts` have one. The executor named this and left it.

**5. `byItem` repeats the loop inside `chest`.** Both are in `saved-game.ts`; `chest` could call `byItem(read.pieces, count)`. Structure below the size threshold.

## Checked and found sound

- Refusing only the lower bounds of satiety, energy and `leaveAtLeast` agrees with D-386 and with the orchestrator's answer.
- The other rules of the strict load in the slice are in the code. `REFUSED` breaks each one alone.
- The altered sentence of D-206 ("Carried are ...") says what the code does. The case "the reader carries of a refused camp..." holds each of its new parts. The `decision: D-206` lines in `camp-programs.test.mjs` and `carried-versions.test.mjs` quote only the unchanged start of the sentence.
- The version went up with the shape. Version 35 has its document and its own field test. The skipped fields are listed with reasons.
- The change of `camp-programs.test.mjs:448` from 35 to 36 follows from the raised version.
- No reserved choice is taken. I found no code made only for a test.
- No walk was due: nothing shows or changes the camp yet. The executor's judgment agrees with the change.
- The own-work check names the right weak point, agreement of the load and the reader. My probe below repeats it.
- Invariant tests: the range changes no existing test marked with an invariant, apart from the fixtures those tests read. New cases carry `save-version` and `saved-game-reader`.

## Declined to judge

- `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` still assert version 35: the plan leaves them to slice 3. I did not run them.
- How the simulation bears a satiety, energy or number to leave above its cap: no code reads them yet; later slices.
- Two old item names that become one item: the chest adds their pieces, `leaveAtLeast` keeps the last. No such rename concerns this slice.

## Checks run

- `git rev-parse HEAD`: the head of the range; the tree was clean before and after.
- `npm run -s typecheck`: exit 0.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- ESLint on `src/browser/sim` and `tests/sim`: exit 0. Prettier check on the changed files of `src` and `tests`: exit 0.
- `node --test` in a working copy of the built simulation, on `saved-game-camp`, `saved-game`, `carried-save`, `carried-fields`, `carried-fields-35`, `carried-fields-versions`, `carried-versions`, `camp-programs`, `reset-scope`, `simulation-randomness`, `over-limit`: 249 passed, 1 failed. The failure is the case of `simulation-randomness` that checks the simulation's source; I put it down to my copy, which had no `src`. In the worktree itself that file passes, 8 of 8, exit 0.
- Hostile values: 24 values at each of the 61 places of the camp in `DOCUMENT`, 1464 documents, through the load and the reader. No throw, every document carried. Only values of the right type and range loaded.
- Ten hand-made faults in the built code, each run against `saved-game-camp.test.mjs`: nine caught, one survived (finding 2). Three of them (the camp action list, `minutesLeft` above `minutes`, the sum of the stops) also ran with `carried-save.test.mjs`. I stopped that wider run after about 9 minutes because each fault took minutes, and repeated all ten on the camp file alone.

Not run: the full `npm test` and `tests/quality` (the handoff leaves the gate to CI); Stryker (`guidelines/testing.md` gives it to the reviewer of the whole change).

Checks longer than 15 minutes: none.

## Reaches beyond the dispatch

- `foundations/decisions.md`, whole: D-213, D-386, D-992, D-1004, D-1007, D-1008, D-1009. D-213, D-386 and D-992 to judge what the load may refuse; the others to see whether one of them allows the refusal of finding 1.
- `src/browser/sim/`: `camp-programs.ts` and `data/camp-programs.ts` whole; parts of `program-check.ts`, `carried-team.ts`, `document-checks.ts`, `former-names-lookup.ts`, `body.ts` and `data/actions.ts`: code the change calls.
- Search of `foundations`, `guidelines`, `src`, `tests` and the project skills for version 35 and the list of what is carried: no further stale place besides the two test files of slice 3.

## Working copies

`.runs/review-slice-2/` (a copy of the built simulation and of `tests/sim`, two probe scripts): removed.

## Unread material

None of the dispatch's files. `tests/sim/saved-game-fixture.mjs` I read only by its diff.

## Searches not found or unclear

- No decision found that lets the load refuse an action under way at the camp (finding 1).
