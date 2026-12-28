# Stage: the review of the whole change

You are a fresh reviewer who made none of this change. Method: read .the-way/task-cycle/review/SKILL.md whole and .the-way/task-cycle/review/whole_change.md whole, and follow them ("review-change", the whole change). Read-only: you change no tracked file and commit nothing.

- Worktree: the task's worktree, branch task/praca-w-obozie. Run everything from there; do not cd to the main checkout.
- Range: 0fb06f6e..cc456451. Read the full diff of it.
- Frozen task, whole: .runs/task-cycles/praca-w-obozie/task.md
- Plan, whole: .runs/task-cycles/praca-w-obozie/plan.md. No spec.
- Your report: .runs/task-cycles/praca-w-obozie/reports/review-whole-report.md
- Your directory for working copies: .runs/review-whole/ (remove it at the end).
- Trust boundary: yes — src/browser/sim/saved-game.ts reads the save document from the server; check crafted input there, and carried-save.ts that reads older versions. Irreversible operation: none.
- Intended for later steps, so not findings by themselves: the branch does not yet hold main's newest commits; the decision numbers D-1002..D-1009 and the saved-game version 36 are set one above main's before the merge; the *Verification* parts of foundation entries that a test now holds are corrected at the return step (check them there is not yours; a wrong sentence elsewhere in an entry is).

## Slices

Slice 2 alone had a review of its own (FAIL with 1 Important, fixed in 49b0885f, the fix PASS). Judge the Foundation entries and every other slice.

| Slice | Range | Report |
|---|---|---|
| Foundation entries | 0fb06f6e..ee947987, and 739eab8b (D-1007 corrected) | .runs/task-cycles/praca-w-obozie/reports/entries-report.md |
| 1 | ee947987..67c7b423 | .runs/task-cycles/praca-w-obozie/reports/executor-1-report.md |
| 2 | 67c7b423..49b0885f | reviewed: reports/review-slice-2-report.md, review-slice-2-fix-report.md |
| 3 | 49b0885f..fc871607 | .runs/task-cycles/praca-w-obozie/reports/executor-3-report.md |
| 4 | fc871607..81e76d5d without 739eab8b | .runs/task-cycles/praca-w-obozie/reports/executor-4-report.md |
| 5 | 81e76d5d..8e4bfdea | .runs/task-cycles/praca-w-obozie/reports/executor-5-report.md |
| 6 | 8e4bfdea..e6db9e88 | .runs/task-cycles/praca-w-obozie/reports/executor-6-report.md |
| 7 | e6db9e88..3835a648 | .runs/task-cycles/praca-w-obozie/reports/executor-7-report.md |
| 8 | 3835a648..b40b1456 | .runs/task-cycles/praca-w-obozie/reports/executor-8-report.md |
| 9 | b40b1456..a357f94b | .runs/task-cycles/praca-w-obozie/reports/executor-9-report.md |
| 10 | a357f94b..e43c3543 | .runs/task-cycles/praca-w-obozie/reports/executor-10-report.md |
| 11 | e43c3543..478b8812 | .runs/task-cycles/praca-w-obozie/reports/executor-11-report.md |
| 12 | 478b8812..b35cf337 | .runs/task-cycles/praca-w-obozie/reports/executor-12-report.md |
| 13 | b35cf337..f94fd527 | .runs/task-cycles/praca-w-obozie/reports/executor-13-report.md |
| 14 | f94fd527..7627faf2 | .runs/task-cycles/praca-w-obozie/reports/executor-14-report.md |
| 15 | 7627faf2..cc456451 | .runs/task-cycles/praca-w-obozie/reports/executor-15-report.md |

## Minor findings of the review of slice 2 (grade each as a finding of yours)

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

## Passed on by the mechanical checks

- Mutation ranges over the human's limit of 25 mutants: slice 5 (27, 28, 31), slice 7 (35, 28, 41).
- Slice 9: src/browser/sim/carried-save.ts closes a completed run waiting for „Zakończ” without writing satiety and nature energy to the camp (the executor says no such save can exist yet).
- Slice 10: after mending 2 failures of a run of all tests/view, that set was not run again.

## Answers and choices that bind (from the cycle's record; the advisor's answers stand for the human, not confirmed by the human)

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| Q1 | Acceptance case "all in the camp": a real chest runs out, so it measures standing (probe report) | Measure both: supplies topped up, and a real chest; loops on Skraj lasu; a computer with no other work. The request gives both, and for the second the naive and the guarded time | day's advisor for the human, not confirmed by the human, 2026-12-28, "1 a" | only endless supplies | the limit is shown for a case the game does not have | planner |
| Q2 | Several characters light the dead fire in one minute | The losers' time is no stop and the report says nothing; no sticks, flint use or energy is spent, held by a test | the same, "2 a"; task To do 6 | a stop with its own reason | a report line missing | planner |
| Q3 | A lighting rule holds but the fire already burns | The next rule is checked; no stop | the same, "3 a" | a stop with a reason | a wrong reason on the card | planner |
| Q4 | Test of the guard against the naive form | A test compares both on several seeds and mixed teams (camp, loops, standing): chest, fire, characters, practice and report identical; a pick is made again after any change of what a condition or action reads | the same message | — | the guarded form drifts from the open game | planner |
| P1 | How to make it (plan) | The camp stands in one field `GameState.camp`, with an entry of a character made only when needed | plan.md, Choices; go-ahead provisional | fields on `Character` — each camp minute would replace the team and draw Siedziba anew | another version of the save | the slices |
| P2 | How to make it (plan) | The camp seed is derived from the game's making time and the character's number, then kept | plan.md, Choices; go-ahead provisional | a new source of randomness | none known | the slices |
| P3 | How to make it (plan) | The reader of older saves carries satiety, energy, fire and the setting, and starts the seed, the action and the report anew | plan.md, Choices; go-ahead provisional | carrying all | an action's minutes lost at a version change | the slices |
| P4 | How to make it (plan) | New camp files beside `program.ts` (792 of 800 lines) and `landing.ts` (`landUse` 195 of 200) | plan.md, Choices; go-ahead provisional | a move slice first | one more file to join | the slices |
| P5 | How to make it (plan) | „Zasil” starts only at a burning fire, as on a map (D-69) | plan.md, Choices; go-ahead provisional | starting it at an extinguished one, as one reading of "To do" 5 allows — a stick would light the fire for free | one condition in slice 5 | the slices |
| P6 | How to make it (plan) | A stop exists only where a rule held and was refused; a hungry character none of whose rules holds shows „W obozie” | plan.md, Choices; go-ahead provisional | hunger always a stop | one condition and its texts | the slices |
| P7 | How to make it (plan) | A making that ended in nothing counts its own length under its reason in the report; the card shows a reason only while the character stands | plan.md, Choices; go-ahead provisional | no time in the report — the task wants the reason there | the numbers of one line | the slices |
| P8 | How to make it (plan) | Words of the reasons and of an action other than making, which the task does not give | plan.md, Choices; go-ahead provisional | asking the human now — cheap to change at the request | texts in one file | the slices |
| P9 | How to make it (plan) | A long catch-up is cut into parts over one unchanged state, blocking the game under the notice | plan.md, Choices; go-ahead provisional | showing the game half caught up — acts would meet a past state | slice 11 anew | the slices |
| P10 | How to make it (plan) | „Przeliczam zdarzenia” only after a load, not after a computer's sleep | plan.md, Choices; go-ahead provisional | cutting every reading into parts | a page still for up to 5 s after a long sleep | the slices |
| P11 | How to make it (plan) | No seam for a test in the pass: one-minute passes are the plain form | plan.md, Choices; go-ahead provisional | a flag that switches the comparison off | none known | the slices |
| P12 | How to make it (plan) | All entries, the two invariants too, are written before slice 1, with the lines `decision:` of existing tests that quote them | plan.md, Choices; go-ahead provisional | an invariant with its test and code in one slice, which WAY-69 allows — tests that stand cite both already | a sentence the code cannot make true is corrected at the return step | the slices |
| Q5 | The plan has the load refuse a camp number above its cap; D-386 keeps balance limits out of the load (executor 2) | Kept as committed: only lower bounds refused, a value above a cap reads as full | D-386, "The simulation keeps the limits of the balance data at the move that would pass them, not the load" | refuse above the cap, as plan slice 2 says | a later lowered limit would refuse saves the game wrote | slice 2, later slices |
| Q6 | How to fix the blocking finding of slice 2: drop the check of the camp action under way, or record an exception in D-213 (review of slice 2) | (a) drop the check; later slices bear an action under way that is no camp action | D-213 allows no new refusal without its change | (b) narrow D-213 by D-992 | an action taken off the camp list runs to its end once | slice 2 fix, slices 6, 7 |
| Q7 | How long does a lighting burn at the camp: D-1007 gives 12 times the map, 720 minutes; the task gives 8 hours (executor 4) | 480 minutes; D-1007 corrected | task To do 4, "Rozpalenie daje 8 godzin" | 720 minutes | the fire burns 4 hours longer than the human set | slice 4, D-1007 |
| Q8 | An action that ends in nothing while another starts at once, or no rule holds: the card shows the next thing, the reason only in the report (executor 7, To do 6 names the card too) | Kept: the card shows one thing, the current action or the reason of a standing character (To do 9); named in the request | task To do 9; planner choice on the card | a reason held on the card beside an action | the player misses a lost making until the report | slice 7, the card slice |

## Limits of this computer

## Running on this computer (the human's limits; they bind every agent)

- Before any test run or build, check that at least 5 GB of memory is free. Tests run in 6 processes only when at least 10 GB is free (`heavy.py --free 10`), otherwise in 2.
- `tests/quality`, `npm ci` and larger test batches always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- Wait for a result with a loop that checks for it, never with one fixed sleep.
- Do not run the full gate (`npm test`) on this computer; CI on the request runs it.
- Stryker runs on small fragments, at most 25 mutants at once.
- A browser: one at a time, only with at least 6 GB free, headless.
- Another session builds and tests on this computer at the same time.

Another session uses this computer. A Stryker run holds at most 25 mutants; count them before you run. Do not run the full gate.
