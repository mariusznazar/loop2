# Report: executor of Slice 3

- **Status:** done with concerns (three files outside *Change* touched by a few lines each; decision entries to update; gaps left to Slices 4, 5 and 13, listed below)
- **Commit:** 8458ed089c9d1b97aa1fcf4e19fecb9f47a1964a `feat: :sparkles: play a program whose rules use functions` (base 2e799e9fc)

## Files (added, removed)

| File | + | - |
|---|---|---|
| src/browser/sim/types.ts | 1 | 1 |
| src/browser/sim/program-functions.ts | 129 | 2 |
| src/browser/sim/game.ts | 25 | 11 |
| src/browser/sim/program-check.ts | 123 | 13 |
| src/browser/sim/understanding.ts | 14 | 4 |
| src/browser/sim/camp-pick.ts | 9 | 4 |
| src/browser/sim/camp-programs.ts | 6 | 2 |
| src/browser/sim/waited-things.ts | 2 | 2 |
| tests/sim/program-functions.test.mjs | 749 | 0 |
| outside *Change*: src/browser/sim/gone-parts.ts | 4 | 2 |
| outside *Change*: src/browser/sim/first-rule.ts | 6 | 1 |
| outside *Change*: src/browser/sim/tutorial.ts | 1 | 1 |

### Why the three files outside *Change*

- `gone-parts.ts`, `holdsActionOfToday`: it is a type guard that said "an action" for anything not gone, so a use would have been judged as an action and thrown in `program.ts` and `rule-faults.ts` (the start of a map run reads the raw copy through `fault-marks.ts` until Slice 4). It now answers no for a use.
- `first-rule.ts`, `withFirstRuleWritten`: it reconciled the counts with the program as written, which dropped the counts of all inner rules at the first chill. It now reconciles the expanded programs. No slice of the plan names this file.
- `tutorial.ts`: `holdsRuleWith` now takes the copy (program and its functions), so its second caller passes `copy` in place of `copy.program`. No slice names this file either.

## What later slices take from here

- `program-functions.ts`: `expandedProgram(program, functions)`, `innerRuleId({ user, inner })`, `innerRuleOf(id)` (null for a plain number), `functionsOfCopy(program, functions)` (the fields `functions` and `baseFunctions` of a copy, or none), `COMPOSED_NUMBER_BOUND` (2^26: both numbers must be below it).
- The expansion is remembered per program object for the last list of functions given, so the same content gives the same object; `fault-marks.ts` compares programs by identity and needs that.
- `program-check.ts`: `checkProgram(..., programKind, functions)` and `checkStoredProgram(value, programKind, functions)` take the functions a use may name; without them every use is refused. `checkFunctionContent` and `checkStoredFunctionContent` check the rules and `nextRuleId` of a function.
- The using rule has no count of its own; only its inner rules do.

## Gaps left, none reachable by the player before Slice 9

- `programs.ts` (Slice 5): `withCopyProgram`, `switchProgram`, `saveCopyAsNewProgram`, `discardCopyChanges` and `editProgram` know nothing of functions. An edit of the copy in a map run reconciles the counts with the program as written, so the counts of inner rules are lost there; `editProgram` refuses every use; a switch takes no functions.
- `setProgram` in a map run takes only uses of functions the copy already holds. A use of one picked from the list is refused until Slice 5 puts it into the copy.
- `fault-marks.ts` (Slice 4): `startedFaults` and `judgedNow` read the program as written, while `game.ts` already gives the expanded one to `faultSearch` and `faultsAfterMinute`. Until Slice 4 the marks differ from those of the twin; the pair test therefore leaves `ruleFaults` out of the comparison. Slice 4 should compare them.
- `loop.ts` and `judging.ts` (Slice 4) give `programOf` the program as written, so a use there is passed over.
- `saved-game.ts` (Slice 13) refuses a negative number, so a map run with a function cannot be loaded yet.

## Checks

The test was run red with the real files in place and `expandedProgram` returning the program as it is.

| Command | Exit |
|---|---|
| `node --test tests/sim/program-functions.test.mjs`, `expandedProgram` returning its argument | 1: 10 of 17 fail on assertions, both invariant pairs among them (`forest, 1000, 0`; `minute 0`) |
| `heavy.py -- npm run build` | 0 |
| `npm run typecheck` | 0 |
| `heavy.py -- node --test --test-concurrency=2` with program-functions, program, program-rule-pick, program-closed-lists, program-world-reference, program-counts | 0 (66 pass) |
| `heavy.py -- node --test --test-concurrency=2` with camp-pick, camp-programs, waiting-loop, waited-things, map-run-repeatability, completed-understanding, joined-program, import-cycles | 0 (113 pass) |
| the same with repertoire, gone-parts, gone-part-check, tutorial, discovery, fault-marks, rule-faults, simulation-inputs, copy and tests/view/tutorial-first-run-steps | 0 (247 pass) |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `eslint src/browser/sim tests/sim/program-functions.test.mjs` | 0 |
| `prettier --check` of the changed files | 0 |

- The code stood before the test file, and the red run was made by taking the expansion out, not before any code. The red run did not cover the check's refusals, whose tests passed in it; they were not seen failing.
- With the real code, several cases first failed on my own test data (a food and a thing not in the game's data, preconditions that a use was not carried out). I corrected the data and the programs of the cases; both programs of the map pair matched from the first run with the real code, the assertions were not weakened.
- No long check: the whole set took under 2 minutes.
- Not run: the full suite (not mine), `sweep` before and after (the plan gives the proof on the reference programs to Slice 4), tests/balance.

## Own-work check

Requirement most likely missed: "exactly as the same program" also where the game itself writes into the program, at the first chill. Test "the first chill reads the rules of a function and keeps their counts": a function holding „Eksploruj” stops the game from writing its own rule, and the counts of inner rules stay after the write. It passes with the changes in `understanding.ts` and `first-rule.ts`.

**Walk:** none. The change alters nothing a user sees, since the player has no way to make a function before Slice 9 and a program without one comes back as the same object.

## Other places that state what changed

Searched: callers of `holdsActionOfToday`, `holdsRuleWith`, `programOf`, `campProgramFor`, `fitsCamp`, `checkProgram`, `checkStoredProgram`; readers of `.groups` and `.rules` in `src/browser/sim`; the *Verification* fields of the entries of my Read.

- Named, not changed (`foundations/decisions.md`, outside *Change*): the new tests carry lines `decision:` for D-1140, D-1146, D-991, D-992, D-126 and D-164, while the *Verification* of each still says that no invariant and no test checks that part. To correct: D-1140 (the use inside a function), D-1146 and D-991 (the kind), D-992 (what a camp function holds), D-126 (a rule outside the repertoire in a function), D-164 (the functions a map run takes; a saved change acting at the camp at once).
- D-1143's joining of conditions is tested through the expansion, without a line `decision:`, since the decision speaks of the act „Rozwiń na reguły”, which Slice 5 makes.
- No code was taken over.

## Choices

- Composition with a fixed bound of 2^26 for each number. Rejected: a pairing formula without a bound of its own, harder to read back; cost if wrong: only `program-functions.ts` changes, until Slice 13 puts the numbers into a saved game.
- A use whose function is missing expands to no rule. Rejected: an error, which would stop a map run; the program check refuses such a use anyway.
- `chillRuleGroupName` stays on the program as written: it names the group where the game wrote its own plain rule, and the game never writes into a function. Rejected: reading the expanded program, which could name a group in which the game wrote nothing.
- A value with both `use` and `kind` is read as a use, as one with `gone` is read as a gone part.
- `camp-minutes.ts` is unchanged: within one pass a frame keeps the program it read, and a saved change acts from the next pass, as a change of a program does.

## Reaches beyond the dispatch

- `plan.md`: lines 40-53, the *Goal* of Slices 4, 5 and 13, and Slice 5's *Change* and *Read*, to see which slice owns `fault-marks.ts`, `programs.ts`, `first-rule.ts` and the lines `decision:`.
- Read for the callers: `programs.ts`, `fault-marks.ts`, `gone-parts.ts`, `first-rule.ts`, `tutorial.ts`, and parts of `camp-minutes.ts`, `loop.ts`, `rule-faults.ts`, `rule-conditions.ts`, `run-readouts.ts`.
- `.the-way/elements/decisions/template.md`, *Verification*, for the form of a line `decision:`.

## Working copies

None under `.runs/executor-3/`. Contrary to the handoff, small scratch files (edit scripts, outputs, for a moment a copy of `program-functions.ts`) stood directly in the worktree's `.runs/`, one probe stood as `tests/sim/zz-tmp.mjs`, never tracked, and two edit scripts (`e.py`, `e2.py`) were written to Git Bash's `/tmp`. Those in the worktree are removed, and so are the two in `/tmp`.

## Unread material

- `guidelines/testing.md`: the table of trust boundaries, *AI in tests*, *Flaky tests*, *Register of flaky tests*, *Tests on a document imitation* and the end of *Test files in the gate* were read in part or not at all.
- `src/browser/sim/types.ts`: only the passages named and the types met.

## Searches not found or unclear

- No slice names `first-rule.ts` or `tutorial.ts`, though both read or write a program that may use a function.

## Problems observed

none beside the gaps above
