# Slice 5 — the command: quick by default, `--full` and `--saved`

**Status:** done

## Files and commit

Commit `0af24ea2` "feat: :sparkles: make progression quick by default, with --full and --saved" (base `65a2fe3e`).

| File | Added | Removed |
|---|---|---|
| `balance/cli.mjs` | 142 | 19 |
| `balance/progression-text.mjs` | 22 | 2 |
| `guidelines/testing.md` | 2 | 2 |
| `tests/balance/cli.test.mjs` | 35 | 6 |
| `tests/balance/saved-progression.test.mjs` (new) | 228 | 0 |
| `tests/balance/threads.test.mjs` | 13 | 7 |

## What the command does now

- `progression` makes the quick measurement. It writes the two fingerprint lines on standard error before it counts.
- `--full` makes the full one; the two lines stand under the result, after a blank line.
- `--saved <dir>`: records are read and written there (each to `<name>.<pid>.tmp`, then renamed). The best programs stand in `<dir>/last-best.json`. One line on standard error says what was taken and counted.

## Changed existing tests (cause: the requirement)

- `cli.test.mjs`, four cases of the command that expect a row for every program or compare with `measureProgression` (the full one): they now ask `--full` (D-980) and compare the text before the two fingerprint lines, whose form the helper asserts (spec 10).
- `threads.test.mjs`, the process case: two fingerprint lines now follow the line of the threads on standard error (spec 10). The command case on one and two threads now runs both the quick and the full measurement (added, nothing weakened).

## Checks

| Command | Exit |
|---|---|
| `node --test --test-concurrency=2 tests/balance/saved-progression.test.mjs`, test first, before the code | 1 (0 of 5 passed: `--full`/`--saved is no flag of progression`) |
| `npm run build` | 0 (run before the failing run; no game file changed after) |
| `node --test --test-concurrency=2` on `saved-progression`, `cli`, `threads`, `quick-progression` | 0 (60 of 60) |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `node tests/quality/eslint-size-rules.mjs` through the shared queue | 0 ("0 functions and files over a threshold in 962 files") |
| `npx eslint balance tests/balance` | 0 |
| `npx prettier --check balance tests/balance` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |

Between the first and the last run of the four files, three cases of the new test failed on errors in the test itself, then passed after the test was corrected: it expected the keys of the hint file in map order (their order follows completion, which nothing fixes); it expected every record of the shorter measurement to stand after a stopped longer one (the comparison with the opener may still be running when the write fails); it compared a trailing newline of the text under the first table. The second correction weakens what I first wrote: the case now asserts that the command ends with its error and that the repeat takes map runs from the records and prints the text of an unstopped measurement.

Not run: the full gate (forbidden here).

## Own-work check

Requirement: the full measurement gives the same tables, to the character, as the instrument before the change. Check: the base's `cli.mjs` (from `65a2fe3e`, imports re-pointed) and the new command with `--full`, both on `forest,forestDeep`, five programs, `--thing-program forestDeepSettledPatrol`, seeds 1-20, through the queue; the new file without its last three lines compared with the old one byte for byte. Result: the same (`FULL-SAME-AS-BEFORE`, 30 and 33 lines).

## Walk

Way: the command in a terminal, `npm run --silent balance`, Windows 11, in the worktree, through the shared queue; `forest`, three programs, seeds 1-4.

| Case | By what | Verdict |
|---|---|---|
| Help names `--full` and `--saved` | `help` | passed |
| Quick with a relative `--saved` and `--out`: two fingerprint lines, then the numbers line | run | passed (32 runs, 1 attempt counted, 0 unsaved) |
| Repeat takes everything, same file | run, `cmp` | passed (32 and 1 taken, 0 counted) |
| Quick first table has the best row alone, the rest as the full one | the two files read | passed |
| `--full`: every program's row and the fingerprints under it, the same digests as the quick one wrote | `--full --out` | passed |
| `--full --saved`, a `--saved` that is a file, `sweep --full` refused with exit 1 | runs | passed |
| Side observation | | the refusals of `--full --saved` and of a bad `--saved` come after the line "counting on N threads", as every other refusal of the command does; the refusal of a file path carries Node's `EEXIST ... mkdir` text after the sentence |

What I did not check: the walls' and tuning seeds' output through `--saved` by hand (tests of Slice 4 cover the measurement); a full measurement of all maps and the 60 % of processor time (no check of this slice); two processes writing one directory at once.

No requirement is left by this slice's section to a later slice of its own behaviour; the text of the skill is not in this *Change* (below).

## Choices

- Fingerprints are taken and put into words before the counting in both measurements, so a later change in memory cannot part them. Rejected: taking them after the full count.
- The choice given to `gameOf` has maps, programs, seeds and holders resolved to their defaults, tuning seeds only where given, gear as `{}` where none. Rejected: the raw flags, where "all maps" and the same maps named would differ. Cost if wrong: two files of one measurement get different game fingerprints.
- The hint is `last-best.json` beside the records, merged with what it held, so a measurement of some maps keeps the hints of the others. An unreadable or damaged one counts as none. Rejected: overwriting it with the maps of this run.
- The `--saved` directory is made after every other refusal, so a refused command makes none.
- A write that fails leaves its `.tmp` file in the directory (spec 11: the instrument deletes nothing). It is never read. Cost if wrong: litter after a failure.
- `progression` writes during the run, so the sentence of `runCommand`'s comment that it writes nothing itself was narrowed.
- `tests/balance/saved-progression.test.mjs` is listed in `guidelines/testing.md` as an integration test too, beside `quick-progression` which the section names.
- `balance/cli.mjs` is now 907 lines in all; the size rule, which counts lines of code, passes.

## Other places that state what changed

Searched with `rg -U` over `git ls-files` without `.the-way` for "row for every program", its Polish forms, "writes nothing else", "only where `--out`", `measureProgression(`, and `progression` in `.claude/skills/loop2-balance/SKILL.md`.

Changed: the header comment of `balance/cli.mjs`, the comments of `runProgression` and `runCommand`, the header of `balance/progression-text.mjs`, the two lists of `guidelines/testing.md`.

Only named, outside my *Change*:

- `.claude/skills/loop2-balance/SKILL.md` and its copy `.agents/skills/loop2-balance/SKILL.md`: the table row of `progression` (line 34), the commands at lines 183, 360, 433, 446, the full-run requirements at lines 469 and 484, the standard error at line 531, the timings from line 556. The commands there now run the quick measurement.
- `AGENTS.md`, the paragraph "A change of the curves of practice ... needs ... one full `progression` measurement": the word "full" is now the flag `--full`, which that text does not name (it points to the skill).

No code was taken over.

## Working copies

`.runs/slice-5/` (walk script, comparison script, base `cli.mjs`, result files, saved directory) stood in the worktree and was removed. A short edit script stood at `.runs/slice-5-edit.py` (directly under `.runs/`, not in my directory) and was removed. The tests' temporary directories are made and removed by the tests.

## Unread material

`guidelines/testing.md`: read the head, "Levels", "Test inputs and expected values" through "Behaviour, not implementation", "Test files in the gate" and "Recipes"; the other sections not read, though I changed the file. All else named was read.

## Searches not found or unclear

none

## Reaches beyond the dispatch

- `balance/progression.mjs:900-1100`, `balance/lines.mjs`, `balance/progression-text.mjs`: the interfaces the handoff describes and the file I changed.
- `tests/balance/cli.test.mjs`, `tests/balance/threads.test.mjs` (changed), `tests/balance/quick-progression.test.mjs`, `tests/invariants/test_balance_instrument_file_writes.py`: the tests of the touched code and the form of the invariant's scan.
