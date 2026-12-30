PASS 8458ed089c9d1b97aa1fcf4e19fecb9f47a1964a

Review of Slice 3, range 2e799e9fc..8458ed089. Blocking: 0. Minor: 3. Out of scope: 3.

## Findings

### Critical
none

### Important
none

### Minor

1. **The check of a function's content takes rule numbers too large to compose.** `src/browser/sim/program-check.ts`, `checkFunctionContent` and `checkStoredFunctionContent`. Only `checkFunctionUse` holds the bound 2^26. Probe: both take a function rule numbered 2^26 and above, and a counter `nextRuleId` of 2^53-1; past the bound `innerRuleId({user: 1, inner: 2^26+1})` equals `innerRuleId({user: 2, inner: 1})`, so two uses share a number. A crafted save whose used function is empty with a huge counter passes the check of its program; the first rule added to it then passes `checkFunctionContent`, and the program using it is not checked again at that act. Why it is not blocking: a use of such a function is refused wherever a program is checked, the load included; no caller of the function check exists yet; no play reaches 2^26 rules; only the author of the crafted save is touched. Mend before Slices 5 and 13 call these functions: refuse in the content check a rule number at or above the bound, and a `nextRuleId` above it, with a case in the test. Evidence: `reports/review-slice-3-probe-pairs.mjs`.
2. **The *Verification* fields of D-23, D-126, D-1140, D-1146, D-990, D-991, D-992 and D-164 no longer agree with the tests.** They say that no invariant and no test checks the parts that `tests/sim/program-functions.test.mjs` now checks, most of them with a line `decision:` (D-23 by the pairs, D-990 by the case with a thing the map lacks, for the passing over only). The author names six of the eight, not D-23 and D-990. The error is on the safe side: an agent compares by hand what a test holds already. In the plan passages I read (table rows on lines 40-43, Slices 3 to 5) no slice owns this correction, so the orchestrator should give it to one before the review of the whole change.
3. **The comment of `programOf`**, `src/browser/sim/game.ts:139`, is one line of 176 characters beginning "The program `program`, with the rules of its functions in their places", where the comment is wrapped near 105. Rewrap it.

## Beyond this slice (out of scope, for the slices named)

- **Slices 4 and 13: depth of an expanded program.** A use under a condition 100 lists deep joined with a rule's own condition is 101 deep, and `checkStoredProgram` refuses the expanded program (probe: "lists of conditions stand more than 100 deep"). It plays rightly in this slice. But Slice 4 is to store a loop's program expanded, so a save with such a loop would be refused at its load. The loop has to be kept in a form the load takes.
- **Slice 5: an edit of the copy in a map run loses the counts of inner rules.** `withCopyProgram` in `programs.ts` reconciles with the program as written. Probe `reports/review-slice-3-probe-edit.mjs`: `{-67108865: 5}` becomes `{1: 0}` after an edit that changes no rule, and 20 further minutes count nothing. The author reports it, `programs.ts` is in Slice 5's *Change*, and no player reaches it before Slice 9. The Goal of Slice 5 does not say outright that an edit elsewhere keeps the counts of a use; its test should.
- **Slice 13: two functions with one number.** `checkFunctionUse` judges the first function of a number, `expandedProgram` plays the last. The reader of the list has to refuse duplicates.

## Checks against the task, foundation and guidelines

- To do, items 1 to 4: met for the simulation of this slice (a map, a fight, the camp). Item 14: the check holds the kind. Item 17: a use is an object with `use`, so other fields can join.
- D-1141 and `program-functions-as-rules`: hold, by the tests and by my random pairs. No invariant test was changed. The rest of D-1141, the readers of rules, is Slice 4's.
- D-1143's joining: „wszystkie” flattened, „którykolwiek” bracketed, „Zawsze” gone only where whole. D-1146, D-992: refusals hold. D-164: the copy and base take only the used functions, restart keeps the copy, a new entry takes the saved version.
- The three files outside *Change* are needed: without them a use would be read as an action, the first chill would drop counts, or the code would not compile.
- Hostile input at `program-check.ts`: a missing function, one of the other kind, a use of a non-number (deep object and a text of 1 MB included), a use inside a function, a condition 100 000 lists deep and a list of rules that is no list all end in `ProgramCheckError`. A use is rebuilt from the found function's number, so no extra field passes. A value with `use` and `gone` becomes a gone part, one with `use` and `kind` a use.
- No reserved choice, no irreversible operation, no code made to pass a test, no screenshot in the range.
- Tests: expected values are written by hand, not by the product. Each of my 12 breaks of the code is caught by the right test, the refusals the author had not seen failing among them.
- Own-work check of the author: it fits the weak spot (the game writing into the program) and would catch it. Walk: the judgment that nothing the player sees changes is right, since a program without a use comes back as the same object and no act makes a function.

## Checks run

| Check | Result |
|---|---|
| 150 random programs with functions against twins unfolded by the probe's own code, 200 minutes and a restart with 30 more each, on `forest` and `forestDeep`, comparing the run, understanding, team, events and counts (`reports/review-slice-3-probe-pairs.mjs`, run from `tests/sim/` of a copy) | exit 0; 932 starts and 7 combat actions by inner rules |
| crafted input at the program check, same file | as above |
| 12 breaks of the built code, each with `tests/sim/program-functions.test.mjs` (`reports/review-slice-3-mutate.mjs`) | unbroken exit 0; each break exit 1 |
| `heavy.py -- node --test --test-concurrency=2` with program, program-rule-pick, program-closed-lists, program-counts, camp-pick, camp-programs, waited-things, map-run-repeatability, import-cycles, fault-marks, tutorial, copy, simulation-inputs | 165 pass, 0 fail (exit code hidden by a pipe) |
| `npm run typecheck` | no error printed |
| `eslint` of program-functions.ts, program-check.ts, game.ts and the new test | 0 |
| `python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: a new build (I used the `dist/` standing in the worktree, built after the last change of the sources), random pairs at the camp (only the author's test covers it), the full suite and `sweep` (not this review's). No check ran longer than 15 minutes.

## Declined to judge

- `ruleFaults` left out of the author's pair test, and `fault-marks.ts`, `run-readouts.ts`, `loop.ts`, `judging.ts` reading the program as written: Slice 4 changes them.
- `editProgram` refusing every use, and a switch taking no functions: Slice 5.
- `saved-game.ts` refusing negative numbers and functions: Slice 13.

## Reaches beyond the dispatch

- `plan.md` lines 40-53 and Slices 3 to 5: which slice owns each gap.
- `foundations/decisions.md` D-1142: read with its neighbours.
- Code read for callers: `fault-marks.ts`, `programs.ts`, `first-rule.ts`, `tutorial.ts`, `waited-things.ts`, `program.ts`.

## Working copies

`.runs/review-slice-3/copy` (a copy of `dist/`, `tests/sim/` and `package.json`): removed with its parent. The two probes and the script of breaks are kept beside this report.

## Unread material

- `foundations/invariants.md`: `map-run-repeatability`, `program-rule-pick` and `program-closed-lists`, named in the plan's *Read*, were not opened; their tests were run.
- `src/browser/sim/types.ts:899-980`, `program-lookup.ts` and `tests/sim/camp-fixture.mjs`: not opened.

## Searches not found or unclear

none
