# Report: executor of Slice 5

**Status:** done

**Commit:** fbc3037db (base b97ce3007)

## Files (added / removed)

- `guidelines/coding-simulation-module.md` 2 / 0
- `src/browser/sim/function-acts.ts` 455 / 0 (new)
- `src/browser/sim/function-copy.ts` 287 / 0 (new)
- `src/browser/sim/game.ts` 21 / 36
- `src/browser/sim/kept-copy.ts` 13 / 4
- `src/browser/sim/programs.ts` 142 / 60
- `src/browser/sim/reset-scope.ts` 11 / 3
- `tests/sim/function-acts.test.mjs` 390 / 0 (new)
- `tests/sim/function-copy.test.mjs` 525 / 0 (new)
- `tests/sim/function-fixture.mjs` 70 / 0 (new; beyond the plan's *Change*: the helpers the two test files share)

## What later slices call

- `function-acts.ts`: `makeRefusal(group)` ("empty" | "usesFunction" | "goneElement"), `makeFunction(state, programId, groupId)`, `makeFunctionInCopy(state, groupId)`, `unfoldRefusal(program, ruleId, functions)` ("goneCondition" | "goneFunction" | "tooDeep"), `unfoldUse`, `unfoldUseInCopy`, `editFunction(state, id, {rules, nextRuleId})`, `editFunctionInCopy`, `renameFunction`, `functionUsers(programs, id)` (places as `groupIndex` and `ruleIndex`, which `ruleNumber` of the view takes), `deleteRefusal(state, id)` ({kind: "programs", count} | {kind: "endedRun"}), `deleteFunction`. The refusals are codes; the sentences are the screens' to write.
- The name field of a function: `programName(state.functions, text, ownId)`.
- `function-copy.ts`: `usableInCopy(copy, state.functions)` is the pick of an action in a map run; `setProgram` takes in by itself a function picked there. `saveOutcome(copy, programs, functions)` gives `changes` (the other programs a save changes), `lost` (the fixes lost) and `outside` (functions changed outside the map run, `replaced` where the save replaces that change).

## Checks

| Command | Exit |
|---|---|
| tests first, over stubs of the two new files: `node --test --test-concurrency=2 tests/sim/function-acts.test.mjs tests/sim/function-copy.test.mjs` | 1: 32 of 33 fail, 26 by an assertion (one of them a precondition), 6 by an error the missing behaviour raises; „a use the base has comes back in the version of the map run” passed already |
| `heavy.py -- npm run build` | 0 (the run before it stopped on two type errors, corrected) |
| first test group of *Checks* (8 files) | 0, 112 pass |
| second test group of *Checks* (7 files) | 0, 119 pass |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_guideline_tables.py"` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 at first (7 quotations in the new tests did not begin a sentence of their decision), 0 after the correction |
| beyond the plan: ESLint and Prettier on the changed files | 0 |
| beyond the plan: `simulation-inputs`, `purity`, `simulation-randomness`, `carried-programs`, `fault-marks`, `program-functions-reading` of `tests/sim/` | 0, 66 pass |

After the seven comment lines were corrected, only the two new test files (33 pass), Prettier and the foundation check ran again. Not run: the full suite, which is the cycle's run. No check ran over 15 minutes.

## Own-work check

The requirement most at risk: the save, the discard and the new program agree on one base, and no other program changes without a sign. The check: `reports/executor-5-fuzz.mjs`, run as `node .runs/task-cycles/funkcje-w-programach/reports/executor-5-fuzz.mjs` from the worktree's root over the build. It plays 1500 random games of up to 25 acts, with edits on Programy and resets among them, and asserts after the acts that every use names a function held, names and numbers are unique, the counts match the rules, other programs change exactly where `saveOutcome` says so, a save as a new program changes no old program or function, an unfolding leaves the same conditions and actions, and nothing is unsaved after a save or a discard. Its first run stopped on a number the script itself wrote out of the range of a condition (exit 1); with that corrected it passed (about 18 500 acts, exit 0). A deletion was reached 64 times only.

## Walk

The slice alters no behaviour a user sees: no screen calls the acts yet. The requirements are left for the walk of the slices that build the screens.

## Choices

- **A function made in a map run takes its number from the player's counter at once**, and „Porzuć zmiany” does not give it back. Rejected: a temporary number exchanged at the save. Cost if wrong: gaps in the numbers.
- **Rules moved into a function are numbered from 1**, so large rule numbers of a program do not stop it. The acts refuse with `ProgramCheckError` a using rule or a rule of a function numbered 2^26 or more; no refusal code stands for it, since play does not reach it. Cost if wrong: a button that throws in a crafted save.
- **A group whose name is blank gives a function named „Funkcja”** (first free „(n)”). The task does not say. Cost if wrong: one word.
- **`setProgram` in a map run takes in a function picked from the list** and puts it in the base too. Rejected: a separate act before the edit. A use taken out and added again takes the version saved by then, unless the base program uses the function or the map run changed it.
- **Whether a function is changed is read from its rules alone**, not from its name or its rule counter. A save writes the rules and keeps a name given on Programy meanwhile.
- **A changed function no longer used still counts as an unsaved change**, so „Porzuć zmiany” can undo it; a function made in the map run and no longer used stands in `lost` as well. Cost: in a rare case (program put back exactly, function still changed) the closing of a map run keeps a program „(z wyprawy)” equal to its source.
- **„Zapisz jako nowy program” gives every function it makes a new number**, one made in the map run included; the name is the one the list holds now, with „(n)”.
- **A map run going on counts in „Nie usuniesz” as the program its copy belongs to**, once; an ended one adds nothing to the number and gives its own reason only where it alone uses the function.
- **Deleting a function takes it out of a copy that holds it unused**, so a fix made to it there cannot bring it back.
- **A rule switched to another function starts its counters anew**, also for a rule both functions share.
- **`withCopyProgram` became `withCopyReplaced`** and takes the whole copy.

## Reaches beyond the dispatch

`src/browser/sim/fault-marks.ts`, `gone-parts.ts`, `first-rule.ts`, `carried-save.ts` and `src/browser/view/program-editor.ts` (callers of the changed functions, what `groupHoldsGone` counts as gone, the shape `ruleNumber` takes); D-93 in `foundations/decisions.md` (when the counts start anew).

## Other places that state what changed

- Searched `withCopyProgram`, `reconcileCounts`, `KeptCopy` and the callers of the changed functions in `src`, `tests`, `balance`, `scripts`, `guidelines`, `foundations` and `.claude`. Changed: the table of files in `guidelines/coding-simulation-module.md`.
- Outside my *Change*, only named: in `foundations/decisions.md` the *Verification* of D-1142, D-1143, D-1144, D-1145, D-1146 and D-1150 says that no test checks any part of them, and that of D-131, D-164, D-165, D-169, D-171, D-172 and D-442 says so of their part on functions. The new tests now check much of it.
- Outside my *Change*, only named: `src/browser/sim/carried-save.ts`, `withCopyKept`, calls `keepCopy` without the player's functions, so the slice of the saved game has to pass them. The saved game has also to take `functions: []` beside a `nextFunctionId`: a deletion of the last function, a reset of „Programy” and a function made in a map run leave it.
- Repeats merged: the literal of a fresh copy (`send`, `switchProgram`, `saveCopyAsNewProgram`) into `unchangedCopy`; the write of a saved program with its counts (`setProgram`, `editProgram`) into `withSavedProgram`. Named, not merged: `groupHoldsGone` in `src/browser/view/program-editor.ts` holds the same test as the last one of `makeRefusal`; `src/browser/sim/first-rule.ts` still reconciles the counts over expanded programs by itself, which there gives the same result.

**Working copies:** `.runs/executor-5/` (edit scripts, outputs of runs), removed; the random check is kept beside this report.

**Unread material:** read in part: `guidelines/testing.md` (its long table rows cut, and what follows the first part of the table of server access not read), `guidelines/coding.md` (its last section not read to the end), `src/browser/sim/types.ts` beyond the program's types; the *Rationale* and *Rejected* of D-131, D-165, D-166, D-171, D-172, D-439, D-440, D-442 and D-1150 not read. `foundations/decisions.md` *Scope*, *Based on*, *Relations* and *Origin* lines of the named entries were left out.

**Searches not found or unclear:** none
