PASS eb1f5bce0144005b5da402a17d79bb1597a6f417

Range reviewed: `d821bdc4..eb1f5bce` (`44a6f902`, `eb1f5bce`), computed by the reviewer; `git rev-parse HEAD` is the head given.

## Findings

### Critical

none

### Important

none

### Minor

1. **D-483, *Verification*, names no unchecked part, though two parts have no test** (`foundations/decisions.md:15223`).
   - What is wrong: `invariants: balance-instrument-threads.` alone says that nothing is left unchecked. No test checks that `check-map` writes the line of the threads, or the warning, on standard error: the one test that runs the command as a process runs `progression`. No test checks that the default is taken from the parallelism and the free memory of the computer: the tests give `threadPlan` both numbers.
   - Evidence: probes A and B below, green with each part broken. The return report's "Each described part has a test with a `decision:` line" is therefore not right for these parts.
   - Rule: `.the-way/elements/decisions/template.md`, "Verification": a part that no invariant and no test checks is named there, and the writer who removes a description moves such a part to it.
   - Why it matters: a later reviewer who reads the field believes the gate would stop a `check-map` that lost the line.
   - Suggested text: `invariants: balance-instrument-threads. No invariant and no test checks that the default is counted from the parallelism and the free memory of the computer the command runs on, nor what check-map writes on standard error.`

2. **D-429, *Verification*, leaves out that no test checks the write itself** (`foundations/decisions.md:15141`).
   - What is wrong: the field names as unchecked only commands other than `sweep`, `programs` and `progression`. For those three the tests read the list of files `runCommand` returns, with its paths; no test runs any command with `--out` and looks at the disk. That `main` writes to the path of the flag (`balance/cli.mjs:896-899`) is held by nothing. The removed description claimed "with `--out` writing to the path given and to no other".
   - Evidence: probe F below, green with `main` writing every result to a fixed file. Without `--out` the part is held: probe W fails at the test that gained the line `decision: D-429`.
   - Why it matters: as in finding 1; the violating example, a result written to a fixed path, passes the gate when it is made in `main` for `--out`.
   - Suggested text of the first sentence: `No invariant and no test checks that no result is committed, that a result is written on disk to the path the flag gives, nor how a command other than ... gives its result.` One small process test with `--out` would do instead.

**Why Minor and not Important.** The range changes no binding sentence of either decision and takes no invariant and no test away, so the case WAY-419 makes Important does not arise; both gaps in the tests are older than the range; the instrument does what both decisions say. What is missing is a statement of coverage. Both are cheap to fix and the range writes exactly these two fields, so I recommend fixing them.

## What was checked and holds

- **D-981, the three added or replaced lines `decision:`.** Each test holds the part the report gives it for; each was seen to fail when that part was broken (probes S, T, P, C). The sentence taken off the test in `quick-progression.test.mjs`, "What the fingerprint does not cover is counted anew.", is not what that test checks, and two tests of `lines.test.mjs` still hold it.
- **D-429, the added line.** The test runs the command in an empty directory, full and quick, and finds no file; it fails under probe W.
- **D-429, the pair of examples.** Unchanged word for word.
- **`guidelines/coding-balance-instrument.md`, "Odmowa wiersza poleceń".** Agrees with `balance/cli.mjs`: `writeSaved` (677) is called during the count (741) and for the hint file after it (747), and `main` (886) writes the rest. The invariant `balance-instrument-file-writes` still agrees: all of it is in `balance/cli.mjs`.
- **47 programs.** 47 rows for Las in the measured file of `0af24ea2`; `REFERENCE_PROGRAMS` and `REFERENCE_PROGRAM_MAPS` hold 47 each, and the file has not changed since that commit. The 45 in the *Rationale* of D-980 is right for its own measurement: 45 rows for Las in `progression-po.txt`. The two copies of the skill are the same to the byte.
- **Settlements.** Rows 1 and 2 stand in D-980 and D-981. Row 4 fell with item 9.
- **The author's search, repeated.** "45" near programs, and who writes files, over the guidelines, the skills, the foundation, `balance/` and its tests: no other place states the old thing.
- **The author's own-work check** names the fit weak point for D-981; the same check was not made with a probe for D-429 and D-483, which gave the two findings.
- **The walk.** "No behaviour a user sees changes" is right: the diff touches comments of tests and text only.
- **Reserved choice, code made for a test, screenshot in the range:** none.

## Declined to judge

- Item 9 of *To do* and row 4 of the settlements: withdrawn, as the handoff gives.
- The tests behind D-980 and the binding sentences of D-980 and D-981: written before this range. I read the tests of D-980 and saw nothing contrary, without probes.

## Checks

| Command | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `python -B -m unittest tests.agent_workflow.test_loop2_balance_skill` | 3 tests OK |
| `npx prettier --check tests/balance` | all files pass |
| `git diff --check d821bdc4..HEAD` | 0 |
| `cmp` of the two copies of the skill | same |
| `git -C .the-way rev-parse HEAD` against the gitlink | same, `41f4444b` |
| Probes: `node --test --test-concurrency=2` on `lines`, `fingerprint`, `saved-progression`, `threads`, `cli`, `campaign`, `check-map` of `tests/balance`, at the head | 108 pass, 0 fail |

Probes, each one edit of the code in the working copy, undone after its run:

| Probe | Edit | Tests run | Result |
|---|---|---|---|
| S | `balance/lines.mjs`: `runSeeds: { nameOf: () => "x"` (the seed ignored) | `lines` | fails, "a line gives from its record..." among them |
| T | `balance/fingerprint.mjs`: `tables` out of `lineMaterial` | `fingerprint` | fails, "a changed number of another table..." among them |
| P | `balance/fingerprint.mjs`: `textOf({ ...args, program: null }` | `quick-progression` | fails, "a second measurement counts the lines..." among them |
| C | `balance/fingerprint.mjs`: `textOf({ ...args, skills: null, practice: null }` | `quick-progression` | fails, the same test among them |
| W | `balance/cli.mjs`, `main`: also writes `printed` to `fixed-result.txt` | `saved-progression` | fails at "--full and a run without --saved..." |
| A | `balance/cli.mjs`, `withThreadPlan`: `if (command !== "check-map")` before the loop that writes the lines | `threads`, `cli`, `check-map`, `campaign`, `saved-progression` | **78 pass** (finding 1) |
| B | `balance/cli.mjs`, `withThreadPlan`: `processors: 2` for `availableParallelism()` | `threads`, `cli`, `check-map`, `saved-progression` | **59 pass** (finding 1) |
| F | `balance/cli.mjs`, `main`: `writeFileSync("fixed-result.txt", file.content, "utf8")` | those of A and `loop` | **87 pass** (finding 2) |

Free memory before the probes: 23.0 GB. The probes ran directly, two processes at most, not through the shared queue. ESLint was not repeated: the range changes only comments in code. Not run: `npm test` (forbidden here, CI runs it); map measurements (no code changed). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/invariants.md`: the three invariants of the instrument, for what they hold of D-429 and D-483.
- `balance/cli.mjs`, `balance/lines.mjs`, `balance/fingerprint.mjs` in part, and the test files of `tests/balance` that carry the lines: to compare the entries with the code.
- `f25affc4..d821bdc4` for `cli.test.mjs` and `threads.test.mjs`: to see that the change touched tests of D-429 and D-483.
- `<main checkout>/.runs/pomiary/full/progression-0af24ea2.txt` and `<main checkout>/.runs/pomiary/progression-po.txt`: the number of programs.
- `.claude/skills/loop2-balance/SKILL.md`, "Timing" and the lines before it.

## Working copies

A detached worktree of the head stood at `.runs/review-return/head`, with a copy of `dist/`. It was removed with `git worktree remove --force` and `git worktree prune`, and `.runs/review-return/` with it.

## Unread material

- `guidelines/testing.md`: read lines 1-20 and 46-155 (choosing the level, a lower test, expected values, inputs, changing a test, behaviour) and its headings; the rest not, chiefly "Trust boundaries", which this range does not reach.
- `.the-way/elements/decisions/template.md`: "Verification" whole and most of the rest.

## Searches not found or unclear

none
